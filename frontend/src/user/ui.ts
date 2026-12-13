export const field =
  "w-full rounded-2xl border border-royal/15 bg-[var(--color-cream)] px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[var(--color-ghee)] disabled:opacity-60";

export const btn =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100";

export const btnRoyal = `${btn} bg-[var(--color-royal)]`;
export const btnLeaf = `${btn} bg-[var(--color-leaf)]`;

export const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-full border border-royal/20 bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-royal)] transition-colors hover:bg-royal/5 disabled:opacity-60";

export const panel =
  "rounded-[2rem] border border-royal/10 bg-white/95 p-6 sm:p-8 shadow-[0_20px_60px_rgba(26,54,93,0.08)]";

export const label = "mb-1.5 block text-sm font-semibold text-[var(--color-royal)]";

export const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export const statusStyle: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-800",
  Processing: "bg-blue-100 text-blue-800",
  "Out for Delivery": "bg-violet-100 text-violet-800",
  Delivered: "bg-emerald-100 text-emerald-800",
  Cancelled: "bg-red-100 text-red-700",
  New: "bg-amber-100 text-amber-800",
  "In Progress": "bg-blue-100 text-blue-800",
  Replied: "bg-emerald-100 text-emerald-800",
  Closed: "bg-gray-200 text-gray-700",
};
