import { useEffect, useState } from "react";
import { api } from "../api";
import { btnPrimary, card, fmtDate, inputCls } from "../ui";

const STATUSES = ["New", "In Progress", "Replied", "Closed"];

type Enquiry = {
  _id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: string;
  notes: string;
  reply: string;
  user?: string;
};

export default function Enquiries() {
  const [items, setItems] = useState<Enquiry[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ enquiries: Enquiry[] }>("/api/admin/enquiries")
      .then((r) => setItems(r.enquiries))
      .catch((e: Error) => setError(e.message));
  }, []);

  function patchLocal(id: string, change: Partial<Enquiry>) {
    setItems((list) => list.map((e) => (e._id === id ? { ...e, ...change } : e)));
  }

  async function save(e: Enquiry, change: Partial<Pick<Enquiry, "status" | "notes" | "reply">>) {
    setError("");
    try {
      await api(`/api/admin/enquiries/${e._id}`, { method: "PATCH", body: change });
      patchLocal(e._id, change);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-semibold text-[var(--color-royal)]">Enquiries</h1>
      {error && <p className="text-sm text-red-600">{error}</p>}

      {items.map((e) => (
        <div key={e._id} className={`${card} space-y-3`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-semibold">
                {e.name}
                {e.user && (
                  <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                    Registered customer
                  </span>
                )}
              </p>
              <p className="text-sm text-[var(--color-ink-soft)]">
                {e.email}
                {e.phone ? ` · ${e.phone}` : ""} · {fmtDate(e.createdAt)}
              </p>
            </div>
            <select
              className={`${inputCls} !w-auto`}
              value={e.status}
              onChange={(ev) => save(e, { status: ev.target.value })}
            >
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>

          <p className="text-sm whitespace-pre-wrap">{e.message}</p>

          <label className="block text-xs font-bold uppercase tracking-wide text-[var(--color-ink-soft)]">
            Reply to customer {e.user ? "(shown in their account)" : "(they didn't log in, so reply by email)"}
            <textarea
              className={`${inputCls} mt-1 font-normal normal-case tracking-normal`}
              rows={2}
              value={e.reply}
              onChange={(ev) => patchLocal(e._id, { reply: ev.target.value })}
            />
          </label>

          <label className="block text-xs font-bold uppercase tracking-wide text-[var(--color-ink-soft)]">
            Internal notes (only admins see this)
            <textarea
              className={`${inputCls} mt-1 font-normal normal-case tracking-normal`}
              rows={2}
              value={e.notes}
              onChange={(ev) => patchLocal(e._id, { notes: ev.target.value })}
            />
          </label>

          <div className="flex flex-wrap gap-3">
            <button
              className={btnPrimary}
              onClick={() =>
                save(e, {
                  reply: e.reply,
                  notes: e.notes,
                  ...(e.reply.trim() && e.status === "New" ? { status: "Replied" } : {}),
                })
              }
            >
              Save
            </button>
            <a
              className="rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-semibold hover:bg-black/5"
              href={`mailto:${e.email}?subject=${encodeURIComponent("Re: your enquiry to Navjeevan Dairy")}&body=${encodeURIComponent(e.reply)}`}
            >
              Reply by email
            </a>
          </div>
        </div>
      ))}
      {items.length === 0 && <p className="text-sm">No enquiries yet.</p>}
    </div>
  );
}
