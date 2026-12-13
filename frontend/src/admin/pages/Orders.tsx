import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../api";
import { btnDanger, btnGhost, btnPrimary, card, inputCls, money } from "../ui";

const STATUSES = ["Pending", "Processing", "Out for Delivery", "Delivered", "Cancelled"] as const;
type Status = (typeof STATUSES)[number];

const BADGE: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-800",
  Processing: "bg-blue-100 text-blue-800",
  "Out for Delivery": "bg-violet-100 text-violet-800",
  Delivered: "bg-emerald-100 text-emerald-800",
  Cancelled: "bg-red-100 text-red-700",
};

type Order = {
  _id: string;
  createdAt: string;
  status: Status;
  total: number;
  address: string;
  note: string;
  paymentMethod: string;
  dispatchNote?: string;
  dispatchedAt?: string;
  deliveredAt?: string;
  customer?: { name: string; mobile: string; email?: string; address?: string } | null;
  items: { name: string; quantity: number; price: number }[];
};

const shortId = (o: Order) => o._id.slice(-6).toUpperCase();
const fmtDateTime = (d: string) =>
  new Date(d).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

// A simple slip the delivery person can carry along with the order
function printSlip(o: Order) {
  const w = window.open("", "_blank", "width=480,height=700");
  if (!w) return;
  const rows = o.items
    .map((i) => `<tr><td>${esc(i.name)} × ${i.quantity}</td><td style="text-align:right">${money(i.price * i.quantity)}</td></tr>`)
    .join("");
  w.document.write(`<!doctype html><html><head><title>Order #${shortId(o)}</title>
<style>body{font-family:Arial,sans-serif;padding:20px;color:#111}h1{font-size:18px;margin:0 0 4px}
table{width:100%;border-collapse:collapse;margin:12px 0}td{padding:6px 0;border-bottom:1px solid #ddd;font-size:14px}
.box{border:2px solid #111;padding:10px;margin:12px 0;font-size:15px;white-space:pre-wrap}.muted{color:#555;font-size:13px}</style></head><body>
<h1>Navjeevan Dairy Farm — Delivery slip</h1>
<p class="muted">Order #${shortId(o)} · ${esc(fmtDateTime(o.createdAt))}</p>
<p><strong>${esc(o.customer?.name ?? "Customer")}</strong><br/>Phone: ${esc(o.customer?.mobile ?? "-")}</p>
<div class="box"><strong>Deliver to:</strong>\n${esc(o.address)}</div>
<table>${rows}<tr><td><strong>Total</strong></td><td style="text-align:right"><strong>${money(o.total)}</strong></td></tr></table>
<p><strong>${esc(o.paymentMethod)}</strong> — collect ${money(o.total)} at delivery</p>
${o.note ? `<p class="muted">Customer note: ${esc(o.note)}</p>` : ""}
${o.dispatchNote ? `<p class="muted">Dispatch note: ${esc(o.dispatchNote)}</p>` : ""}
</body></html>`);
  w.document.close();
  w.focus();
  setTimeout(() => w.print(), 250);
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);

  const [filter, setFilter] = useState<"All" | Status>("All");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [dispatchId, setDispatchId] = useState<string | null>(null); // order whose "send for delivery" form is open
  const [dispatchNote, setDispatchNote] = useState("");

  const load = useCallback(() => {
    api<{ orders: Order[] }>("/api/admin/orders")
      .then((r) => {
        setOrders(r.orders);
        setUpdatedAt(new Date());
        setError("");
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoaded(true));
  }, []);

  // load now, then check for new orders every 30 seconds
  useEffect(() => {
    load();
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
  }, [load]);

  async function changeStatus(id: string, status: Status, note?: string) {
    setError("");
    setBusyId(id);
    try {
      const r = await api<{ order: Order }>(`/api/admin/orders/${id}/status`, {
        method: "PATCH",
        body: { status, dispatchNote: note },
      });
      setOrders((list) => list.map((o) => (o._id === id ? r.order : o)));
      setDispatchId(null);
      setDispatchNote("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setBusyId(null);
    }
  }

  function cancelOrder(o: Order) {
    if (window.confirm(`Cancel order #${shortId(o)}? The items will be returned to stock.`)) {
      void changeStatus(o._id, "Cancelled");
    }
  }

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: orders.length };
    for (const s of STATUSES) c[s] = orders.filter((o) => o.status === s).length;
    return c;
  }, [orders]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (filter !== "All" && o.status !== filter) return false;
      if (!q) return true;
      return [shortId(o), o.customer?.name, o.customer?.mobile, o.address]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [orders, filter, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold text-[var(--color-royal)]">Orders</h1>
        <div className="flex items-center gap-3">
          {updatedAt && (
            <span className="text-xs text-[var(--color-ink-soft)]">
              Updated {updatedAt.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
            </span>
          )}
          <button className={btnGhost} onClick={load}>Refresh</button>
        </div>
      </div>
      <p className="text-sm text-[var(--color-ink-soft)]">
        New orders appear here automatically. Accept an order, then send it to the customer’s address — the customer
        sees every step in their account. Payment is Cash on Delivery.
      </p>

      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-600">{error}</p>}

      <div className="flex flex-wrap items-center gap-2">
        {(["All", ...STATUSES] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            aria-pressed={filter === s}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
              filter === s
                ? "border-[var(--color-royal)] bg-[var(--color-royal)] text-white"
                : "border-black/15 bg-white text-[var(--color-ink-soft)] hover:bg-black/5"
            }`}
          >
            {s} <span className="opacity-70">({counts[s] ?? 0})</span>
          </button>
        ))}
        <input
          className={`${inputCls} ml-auto !w-full sm:!w-64`}
          placeholder="Search name, mobile, address, order #"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search orders"
        />
      </div>

      {!loaded ? (
        <p>Loading…</p>
      ) : visible.length === 0 ? (
        <div className={card}>
          <p className="text-sm text-[var(--color-ink-soft)]">
            {orders.length === 0 ? "No orders yet." : "No orders match this filter."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((o) => {
            const busy = busyId === o._id;
            const open = dispatchId === o._id;
            const finished = o.status === "Delivered" || o.status === "Cancelled";
            return (
              <div key={o._id} className={card}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[var(--color-royal)]">Order #{shortId(o)}</p>
                    <p className="text-xs text-[var(--color-ink-soft)]">{fmtDateTime(o.createdAt)}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${BADGE[o.status] ?? ""}`}>{o.status}</span>
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-ink-soft)]">Customer</p>
                    <p className="mt-1 text-sm font-semibold">{o.customer?.name ?? "—"}</p>
                    {o.customer?.mobile && (
                      <a href={`tel:${o.customer.mobile}`} className="text-sm text-[var(--color-leaf)] underline">
                        {o.customer.mobile}
                      </a>
                    )}
                    <p className="mt-3 text-xs font-bold uppercase tracking-wide text-[var(--color-ink-soft)]">
                      Delivery address
                    </p>
                    <p className="mt-1 whitespace-pre-wrap rounded-lg bg-[var(--color-cream)] px-3 py-2 text-sm">{o.address}</p>
                    {o.note && <p className="mt-2 text-xs italic">Customer note: {o.note}</p>}
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-ink-soft)]">Items</p>
                    <ul className="mt-1 text-sm">
                      {o.items.map((i, idx) => (
                        <li key={idx} className="flex justify-between border-b border-black/5 py-1">
                          <span>{i.name} × {i.quantity}</span>
                          <span>{money(i.price * i.quantity)}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 flex justify-between text-sm font-semibold">
                      <span>Total · {o.paymentMethod}</span>
                      <span>{money(o.total)}</span>
                    </p>
                  </div>
                </div>

                {(o.dispatchedAt || o.deliveredAt) && (
                  <p className="mt-3 text-xs text-[var(--color-ink-soft)]">
                    {o.dispatchedAt && <>Sent for delivery {fmtDateTime(o.dispatchedAt)}. </>}
                    {o.dispatchNote && <>Note: {o.dispatchNote}. </>}
                    {o.deliveredAt && <>Delivered {fmtDateTime(o.deliveredAt)}.</>}
                  </p>
                )}

                {open && (
                  <div className="mt-4 rounded-xl border border-violet-200 bg-violet-50 p-4">
                    <label className="text-sm font-semibold text-violet-900" htmlFor={`dn-${o._id}`}>
                      Send to {o.customer?.name ?? "customer"}’s address
                    </label>
                    <input
                      id={`dn-${o._id}`}
                      className={`${inputCls} mt-2`}
                      maxLength={300}
                      placeholder="Delivery note for the customer (optional) — e.g. Delivery by Ramesh, 98xxxxxxxx, by 5 PM"
                      value={dispatchNote}
                      onChange={(e) => setDispatchNote(e.target.value)}
                    />
                    <div className="mt-3 flex gap-2">
                      <button className={btnPrimary} disabled={busy} onClick={() => changeStatus(o._id, "Out for Delivery", dispatchNote)}>
                        {busy ? "Sending…" : "Confirm & send"}
                      </button>
                      <button className={btnGhost} onClick={() => setDispatchId(null)}>Back</button>
                    </div>
                  </div>
                )}

                {!finished && !open && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-black/5 pt-4">
                    {o.status === "Pending" && (
                      <button className={btnPrimary} disabled={busy} onClick={() => changeStatus(o._id, "Processing")}>
                        Accept order
                      </button>
                    )}
                    {o.status === "Processing" && (
                      <button
                        className={btnPrimary}
                        disabled={busy}
                        onClick={() => {
                          setDispatchId(o._id);
                          setDispatchNote("");
                        }}
                      >
                        Send for delivery
                      </button>
                    )}
                    {o.status === "Out for Delivery" && (
                      <button className={btnPrimary} disabled={busy} onClick={() => changeStatus(o._id, "Delivered")}>
                        Mark as delivered
                      </button>
                    )}
                    <button className={btnGhost} onClick={() => printSlip(o)}>Print delivery slip</button>
                    <button className={`${btnDanger} ml-auto`} disabled={busy} onClick={() => cancelOrder(o)}>
                      Cancel order
                    </button>
                  </div>
                )}
                {o.status === "Delivered" && (
                  <div className="mt-4 border-t border-black/5 pt-4">
                    <button className={btnGhost} onClick={() => printSlip(o)}>Print delivery slip</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
