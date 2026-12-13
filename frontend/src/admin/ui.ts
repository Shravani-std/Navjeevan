export const inputCls =
  "w-full rounded-lg border border-black/15 bg-white px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-royal)]";
export const btnPrimary =
  "rounded-full bg-[var(--color-royal)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50";
export const btnGhost =
  "rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-black/5";
export const btnDanger =
  "rounded-full border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50";
export const card = "rounded-2xl border border-black/10 bg-white p-5";
export const th =
  "px-3 py-2 text-left text-xs font-bold uppercase tracking-wide text-[var(--color-ink-soft)]";
export const td = "px-3 py-2 text-sm align-top";

export const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
