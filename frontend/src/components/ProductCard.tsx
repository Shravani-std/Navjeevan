import { Link } from "react-router-dom";
import { getIcon } from "./icons";
import type { Product } from "../data/content";

export default function ProductCard({ product }: { product: Product }) {
  const Icon = getIcon(product.icon);
  return (
    <div className="group flex flex-col rounded-2xl bg-white border border-royal/10 overflow-hidden hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(26,54,93,0.12)] transition-all">
      
      <div
  className="h-56 flex items-center justify-center overflow-hidden p-2"
  style={{ backgroundColor: "var(--color-cream-deep)" }}
>
  {product.link ? (
    <img
      src={product.link}
      alt={product.name}
      className="w-full h-full object-contain mix-blend-multiply"
    />
  ) : (
    <Icon size={48} strokeWidth={1.4} style={{ color: "var(--color-royal)" }} />
  )}
</div>



      <div className="p-6 flex flex-col flex-1">
        <span
          className="text-[11px] font-bold uppercase tracking-wider mb-1.5"
          style={{ color: "var(--color-leaf)" }}
        >
          {product.category}
        </span>
        <h3 className="font-display text-lg font-semibold text-[var(--color-royal)]">
          {product.name}
        </h3>
        <p className="text-xs text-ink-soft/70 mt-1">{product.pack}</p>
        <p className="text-sm text-ink-soft mt-3 leading-relaxed flex-1">{product.blurb}</p>
        <Link
          to="/contact"
          className="mt-5 inline-flex items-center justify-center px-4 py-2.5 rounded-full text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
          style={{ backgroundColor: "var(--color-royal)" }}
        >
          Enquire
        </Link>
      </div>
    </div>
  );
}