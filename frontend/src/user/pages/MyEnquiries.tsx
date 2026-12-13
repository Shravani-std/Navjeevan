import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { userApi } from "../api";
import type { MyEnquiry } from "../types";
import { btnOutline, fmtDate, panel, statusStyle } from "../ui";

export default function MyEnquiries() {
  const [items, setItems] = useState<MyEnquiry[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    userApi<{ enquiries: MyEnquiry[] }>("/api/user/enquiries")
      .then((r) => setItems(r.enquiries))
      .catch((e: Error) => setError(e.message));
  }, []);

  if (error) return <p className="text-red-600">{error}</p>;
  if (!items) return <p className="text-sm text-ink-soft">Loading…</p>;

  return (
    <div className="space-y-5">
      {items.length === 0 && (
        <div className={panel}>
          <p className="text-sm text-ink-soft">
            Enquiries you send while logged in appear here, together with our replies.
          </p>
          <Link to="/contact" className={`${btnOutline} mt-4`}>Send an enquiry</Link>
        </div>
      )}

      {items.map((e) => (
        <div key={e._id} className={panel}>
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm text-ink-soft">{fmtDate(e.createdAt)}</p>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[e.status] ?? ""}`}>{e.status}</span>
          </div>
          <p className="mt-3 whitespace-pre-wrap text-sm">{e.message}</p>
          {e.reply ? (
            <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm">
              <p className="mb-1 text-xs font-bold uppercase tracking-wide text-emerald-800">Reply from Navjeevan Dairy</p>
              <p className="whitespace-pre-wrap">{e.reply}</p>
            </div>
          ) : (
            <p className="mt-4 text-xs text-ink-soft">We’ll reply here soon.</p>
          )}
        </div>
      ))}
    </div>
  );
}
