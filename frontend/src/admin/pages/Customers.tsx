import { useEffect, useState } from "react";
import { api } from "../api";
import { btnGhost, card, fmtDate, money, td, th } from "../ui";

type Customer = {
  _id: string;
  name: string;
  mobile: string;
  email: string;
  address: string;
  createdAt: string;
  orderCount: number;
  totalSpent: number;
};
type HistoryOrder = {
  _id: string;
  createdAt: string;
  status: string;
  total: number;
  items: { name: string; quantity: number }[];
};

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selected, setSelected] = useState<{ customer: Customer; orders: HistoryOrder[] } | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ customers: Customer[] }>("/api/admin/customers")
      .then((r) => setCustomers(r.customers))
      .catch((e: Error) => setError(e.message));
  }, []);

  async function showHistory(id: string) {
    try {
      setSelected(await api<{ customer: Customer; orders: HistoryOrder[] }>(`/api/admin/customers/${id}`));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load history");
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-semibold text-[var(--color-royal)]">Customers</h1>
      <p className="text-sm text-[var(--color-ink-soft)]">Everyone who signed up on the website.</p>
      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className={`${card} overflow-x-auto`}>
        <table className="w-full">
          <thead>
            <tr>
              <th className={th}>Name</th>
              <th className={th}>Mobile</th>
              <th className={th}>Email</th>
              <th className={th}>Address</th>
              <th className={th}>Joined</th>
              <th className={th}>Orders</th>
              <th className={th}>Spent</th>
              <th className={th}></th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c._id} className="border-t border-black/5">
                <td className={td}>{c.name}</td>
                <td className={td}>{c.mobile}</td>
                <td className={td}>{c.email || "—"}</td>
                <td className={td}>{c.address || "—"}</td>
                <td className={td}>{fmtDate(c.createdAt)}</td>
                <td className={td}>{c.orderCount}</td>
                <td className={td}>{money(c.totalSpent)}</td>
                <td className={td}>
                  <button className={btnGhost} onClick={() => showHistory(c._id)}>Order history</button>
                </td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr><td className={td} colSpan={8}>No customers yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className={card}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Order history: {selected.customer.name}</h2>
            <button className={btnGhost} onClick={() => setSelected(null)}>Close</button>
          </div>
          {selected.orders.length === 0 ? (
            <p className="text-sm">No orders yet.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {selected.orders.map((o) => (
                <li key={o._id} className="border-t border-black/5 pt-2">
                  {fmtDate(o.createdAt)} · {o.status} · {money(o.total)}
                  <div className="text-[var(--color-ink-soft)]">
                    {o.items.map((i) => `${i.name} × ${i.quantity}`).join(", ")}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
