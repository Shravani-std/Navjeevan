import { useEffect, useState, type FormEvent } from "react";
import { api } from "../api";
import { btnDanger, btnGhost, btnPrimary, card, fmtDate, inputCls, td, th } from "../ui";

type AdminRow = { _id: string; username: string; createdAt: string };

export default function Admins() {
  const [admins, setAdmins] = useState<AdminRow[]>([]);
  const [currentId, setCurrentId] = useState("");
  const [form, setForm] = useState({ username: "", password: "" });
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function load() {
    const r = await api<{ admins: AdminRow[]; currentId: string }>("/api/admin/admins");
    setAdmins(r.admins);
    setCurrentId(r.currentId);
  }

  useEffect(() => {
    api<{ admins: AdminRow[]; currentId: string }>("/api/admin/admins")
      .then((r) => {
        setAdmins(r.admins);
        setCurrentId(r.currentId);
      })
      .catch((e: Error) => setMsg({ ok: false, text: e.message }));
  }, []);

  async function create(e: FormEvent) {
    e.preventDefault();
    setMsg(null);
    try {
      await api("/api/admin/admins", { method: "POST", body: form });
      setForm({ username: "", password: "" });
      setMsg({ ok: true, text: "Admin account created" });
      await load();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Could not create admin" });
    }
  }

  async function resetPassword(a: AdminRow) {
    const password = window.prompt(`New password for "${a.username}" (min 8 characters):`);
    if (!password) return;
    try {
      await api(`/api/admin/admins/${a._id}/password`, { method: "PATCH", body: { password } });
      setMsg({ ok: true, text: `Password updated for ${a.username}` });
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Could not update password" });
    }
  }

  async function remove(a: AdminRow) {
    if (!window.confirm(`Delete admin "${a.username}"?`)) return;
    try {
      await api(`/api/admin/admins/${a._id}`, { method: "DELETE" });
      await load();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Could not delete admin" });
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-semibold text-[var(--color-royal)]">Admins</h1>
      <p className="text-sm text-[var(--color-ink-soft)]">
        Only admins can create other admin accounts. There is no public admin signup.
      </p>
      {msg && <p className={`text-sm ${msg.ok ? "text-emerald-700" : "text-red-600"}`}>{msg.text}</p>}

      <form onSubmit={create} className={`${card} grid gap-4 sm:grid-cols-3 items-end`}>
        <label className="text-sm">Username
          <input className={inputCls} required value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })} />
        </label>
        <label className="text-sm">Password (min 8)
          <input className={inputCls} type="password" required minLength={8} value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        <button className={btnPrimary}>+ Create admin</button>
      </form>

      <div className={`${card} overflow-x-auto`}>
        <table className="w-full">
          <thead>
            <tr>
              <th className={th}>Username</th>
              <th className={th}>Created</th>
              <th className={th}></th>
            </tr>
          </thead>
          <tbody>
            {admins.map((a) => (
              <tr key={a._id} className="border-t border-black/5">
                <td className={td}>
                  {a.username}
                  {a._id === currentId && <span className="ml-2 text-xs text-[var(--color-ink-soft)]">(you)</span>}
                </td>
                <td className={td}>{fmtDate(a.createdAt)}</td>
                <td className={`${td} whitespace-nowrap space-x-2`}>
                  <button className={btnGhost} onClick={() => resetPassword(a)}>Reset password</button>
                  {a._id !== currentId && <button className={btnDanger} onClick={() => remove(a)}>Delete</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
