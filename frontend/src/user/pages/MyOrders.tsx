import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { userApi } from "../api";
import type { MyOrder } from "../types";
import { btnOutline, fmtDate, money, panel, statusStyle } from "../ui";

const STEPS = [
  { status: "Pending", label: "Placed" },
  { status: "Processing", label: "Preparing" },
  { status: "Out for Delivery", label: "On the way" },
  { status: "Delivered", label: "Delivered" },
];

function Tracker({ status }: { status: string }) {
  const current = STEPS.findIndex((s) => s.status === status);
  if (current < 0) return null; // cancelled orders have no tracker
  return (
    <ol className="mt-4 flex items-start" aria-label="Order progress">
      {STEPS.map((s, i) => {
        const done = i <= current;
        return (
          <li key={s.status} className="relative flex flex-1 flex-col items-center text-center">
            {i > 0 && (
              <span
                className="absolute right-1/2 top-3 h-0.5 w-full"
                style={{ backgroundColor: done ? "var(--color-leaf)" : "rgba(26,54,93,0.15)" }}
              />
            )}
            <span
              className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-white"
              style={{ backgroundColor: done ? "var(--color-leaf)" : "rgba(26,54,93,0.25)" }}
            >
              {done ? "✓" : i + 1}
            </span>
            <span className={`mt-1.5 text-[11px] font-semibold ${i === current ? "text-[var(--color-royal)]" : "text-ink-soft"}`}>
              {s.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default function MyOrders() {
  const location = useLocation();
  const justPlaced = (location.state as { placed?: boolean } | null)?.placed === true;

  const [orders, setOrders] = useState<MyOrder[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    userApi<{ orders: MyOrder[] }>("/api/user/orders")
      .then((r) => setOrders(r.orders))
      .catch((e: Error) => setError(e.message));
  }, []);

  async function cancel(id: string) {
    if (!window.confirm("Cancel this order?")) return;
    try {
      await userApi(`/api/user/orders/${id}/cancel`, { method: "POST" });
      setOrders((list) => list?.map((o) => (o._id === id ? { ...o, status: "Cancelled" } : o)) ?? null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not cancel the order");
    }
  }

  if (!orders && !error) return <p className="text-sm text-ink-soft">Loading…</p>;

  return (
    <div className="space-y-5">
      {justPlaced && (
        <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Thank you! Your order has been placed. We’ll confirm it shortly.
        </p>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {orders?.length === 0 && (
        <div className={panel}>
          <p className="text-sm text-ink-soft">No orders yet.</p>
          <Link to="/products" className={`${btnOutline} mt-4`}>Browse products</Link>
        </div>
      )}

      {orders?.map((o) => (
        <div key={o._id} className={panel}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm text-ink-soft">
                {fmtDate(o.createdAt)} · Order #{o._id.slice(-6).toUpperCase()}
              </p>
              <p className="font-display mt-1 text-xl font-semibold text-[var(--color-royal)]">{money(o.total)}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[o.status] ?? ""}`}>{o.status}</span>
          </div>

          <Tracker status={o.status} />

          {(o.status === "Out for Delivery" || o.status === "Delivered") && (o.dispatchedAt || o.dispatchNote) && (
            <p className="mt-4 rounded-2xl bg-violet-50 px-4 py-3 text-sm text-violet-900">
              {o.dispatchedAt ? `Sent to your address on ${fmtDate(o.dispatchedAt)}.` : "Sent to your address."}
              {o.dispatchNote ? ` ${o.dispatchNote}` : ""}
            </p>
          )}

          <ul className="mt-4 space-y-1 text-sm">
            {o.items.map((i, idx) => (
              <li key={idx} className="flex justify-between border-t border-royal/10 pt-1">
                <span>{i.name} × {i.quantity}</span>
                <span>{money(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-xs text-ink-soft">
            Deliver to: {o.address} · {o.paymentMethod}
            {o.note ? ` · Note: ${o.note}` : ""}
          </p>

          {o.status === "Pending" && (
            <button className={`${btnOutline} mt-4`} onClick={() => cancel(o._id)}>Cancel order</button>
          )}
        </div>
      ))}
    </div>
  );
}
