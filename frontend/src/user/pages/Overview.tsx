import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { userApi } from "../api";
import type { MyEnquiry, MyOrder } from "../types";
import { btnRoyal, fmtDate, money, panel, statusStyle } from "../ui";

export default function Overview() {
  const [orders, setOrders] = useState<MyOrder[] | null>(null);
  const [enquiries, setEnquiries] = useState<MyEnquiry[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      userApi<{ orders: MyOrder[] }>("/api/user/orders"),
      userApi<{ enquiries: MyEnquiry[] }>("/api/user/enquiries"),
    ])
      .then(([o, e]) => {
        setOrders(o.orders);
        setEnquiries(e.enquiries);
      })
      .catch((err: Error) => setError(err.message));
  }, []);

  if (error) return <p className="text-red-600">{error}</p>;
  if (!orders) return <p className="text-sm text-ink-soft">Loading…</p>;

  const active = orders.filter((o) => ["Pending", "Processing", "Out for Delivery"].includes(o.status)).length;
  const delivered = orders.filter((o) => o.status === "Delivered").length;
  const replies = enquiries.filter((e) => e.reply).length;

  const stats = [
    ["Total orders", orders.length],
    ["In progress", active],
    ["Delivered", delivered],
    ["Enquiry replies", replies],
  ] as const;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([name, value]) => (
          <div key={name} className="rounded-2xl border border-royal/10 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">{name}</p>
            <p className="font-display mt-1 text-3xl font-semibold text-[var(--color-royal)]">{value}</p>
          </div>
        ))}
      </div>

      <div className={panel}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-[var(--color-royal)]">Recent orders</h2>
          <Link to="/account/orders" className="text-sm font-semibold" style={{ color: "var(--color-leaf)" }}>
            View all
          </Link>
        </div>
        {orders.length === 0 ? (
          <div className="text-sm text-ink-soft">
            You haven’t ordered yet.
            <div className="mt-4"><Link to="/products" className={btnRoyal}>Start shopping</Link></div>
          </div>
        ) : (
          <ul className="space-y-3">
            {orders.slice(0, 3).map((o) => (
              <li key={o._id} className="flex flex-wrap items-center justify-between gap-2 border-t border-royal/10 pt-3 text-sm">
                <span>
                  {fmtDate(o.createdAt)} · {o.items.map((i) => `${i.name} × ${i.quantity}`).join(", ")}
                </span>
                <span className="flex items-center gap-3">
                  <strong>{money(o.total)}</strong>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[o.status] ?? ""}`}>{o.status}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
