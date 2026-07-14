import { Link } from "react-router-dom";
import { ArrowUpRight, Milk, Droplet, Square, GlassWater } from "lucide-react";

const CATEGORY_ICON: Record<string, typeof Milk> = {
  Milk: Milk,
  Ghee: Droplet,
  "Paneer / Curd": Square,
  Buttermilk: GlassWater,
};

interface CategoryCardProps {
  name: string;
  desc: string;
  filterTo?: string;
}

export default function CategoryCard({ name, desc, filterTo }: CategoryCardProps) {
  const Icon = CATEGORY_ICON[name] ?? Milk;
  return (
    <Link
      to={filterTo ? `/products?category=${encodeURIComponent(filterTo)}` : "/products"}
      className="group relative flex flex-col gap-4 p-7 rounded-2xl border border-royal/10 bg-white hover:border-transparent transition-all hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(26,54,93,0.12)]"
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors"
        style={{ backgroundColor: "var(--color-cream-deep)" }}
      >
        <Icon size={22} style={{ color: "var(--color-leaf)" }} />
      </div>
      <div>
        <h3 className="font-display text-xl font-semibold text-[var(--color-royal)]">{name}</h3>
        <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">{desc}</p>
      </div>
      <span
        className="inline-flex items-center gap-1 text-sm font-semibold mt-1"
        style={{ color: "var(--color-leaf)" }}
      >
        View products
        <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
