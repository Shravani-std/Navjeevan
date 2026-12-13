import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { card, fmtDate, money, td, th } from "../ui";

type Data = {
  totals: {
    totalOrders: number;
    pendingOrders: number;
    totalProducts: number;
    totalCustomers: number;
    totalEnquiries: number;
    newEnquiries: number;
  };
  recentOrders: {
    _id: string;
    createdAt: string;
    total: number;
    status: string;
    customer?: { name: string; mobile: string } | null;
  }[];
  lowStock: { _id: string; name: string; stock: number }[];
  monthly: { label: string; revenue: number; orders: number }[];
};

export default function Dashboard() {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Data>("/api/admin/dashboard")
      .then(setData)
      .catch((e: Error) => setError(e.message));
  }, []);

  if (error) return <p className="text-red-600">{error}</p>;
  if (!data) return <p>Loading…</p>;

  const t = data.totals;
  const stats = [
    { label: "Total Orders", value: t.totalOrders, sub: `${t.pendingOrders} pending`, to: "/admin/orders" },
    { label: "Total Products", value: t.totalProducts, sub: `${data.lowStock.length} low on stock`, to: "/admin/products" },
    { label: "Total Customers", value: t.totalCustomers, sub: "registered users", to: "/admin/customers" },
    { label: "Total Enquiries", value: t.totalEnquiries, sub: `${t.newEnquiries} new`, to: "/admin/enquiries" },
  ];
  const maxRevenue = Math.max(1, ...data.monthly.map((m) => m.revenue));

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-semibold text-[var(--color-royal)]">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className={`${card} block hover:shadow-md transition-shadow`}>
            <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-ink-soft)]">{s.label}</p>
            <p className="mt-1 text-3xl font-semibold text-[var(--color-royal)]">{s.value}</p>
            <p className="text-xs text-[var(--color-ink-soft)]">{s.sub}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className={card}>
          <h2 className="font-semibold mb-3">Sales Analytics (last 6 months, excl. cancelled)</h2>
          {data.monthly.length === 0 ? (
            <p className="text-sm text-[var(--color-ink-soft)]">No orders yet.</p>
          ) : (
            <div className="space-y-2">
              {data.monthly.map((m) => (
                <div key={m.label} className="flex items-center gap-3 text-sm">
                  <span className="w-20 shrink-0">{m.label}</span>
                  <div className="flex-1 h-5 rounded bg-black/5">
                    <div
                      className="h-5 rounded bg-[var(--color-leaf)]"
                      style={{ width: `${(m.revenue / maxRevenue) * 100}%` }}
                    />
                  </div>
                  <span className="w-28 text-right">
                    {money(m.revenue)} · {m.orders}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={card}>
          <h2 className="font-semibold mb-3">Low stock (5 or fewer)</h2>
          {data.lowStock.length === 0 ? (
            <p className="text-sm text-[var(--color-ink-soft)]">All products are well stocked.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {data.lowStock.map((p) => (
                <li key={p._id} className="flex justify-between border-b border-black/5 pb-1">
                  <span>{p.name}</span>
                  <span className={p.stock === 0 ? "font-semibold text-red-600" : "font-semibold text-amber-700"}>
                    {p.stock === 0 ? "Out of stock" : `${p.stock} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className={`${card} overflow-x-auto`}>
        <h2 className="font-semibold mb-3">Recent Orders</h2>
        <table className="w-full">
          <thead>
            <tr>
              <th className={th}>Date</th>
              <th className={th}>Customer</th>
              <th className={th}>Amount</th>
              <th className={th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.recentOrders.map((o) => (
              <tr key={o._id} className="border-t border-black/5">
                <td className={td}>{fmtDate(o.createdAt)}</td>
                <td className={td}>{o.customer ? `${o.customer.name} (${o.customer.mobile})` : "—"}</td>
                <td className={td}>{money(o.total)}</td>
                <td className={td}>{o.status}</td>
              </tr>
            ))}
            {data.recentOrders.length === 0 && (
              <tr>
                <td className={td} colSpan={4}>No orders yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
