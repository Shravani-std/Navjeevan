import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Check } from "lucide-react";
import { getIcon } from "./icons";
import type { Product } from "../data/content";
import { useCart } from "../user/cart";

export default function ProductCard({ product }: { product: Product }) {
  const Icon = getIcon(product.icon);
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  // Products added from the admin panel have a price and stock and can be ordered.
  // Others (the built-in samples) only offer "Enquire".
  const price = product.price ?? 0;
  const stock = product.stock ?? 0;
  const orderable = price > 0 && product.stock !== undefined;
  const inStock = stock > 0;

  function addToCart() {
    add({ id: product.id, name: product.name, price, image: product.link, stock });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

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
        <h3 className="font-display text-lg font-semibold text-[var(--color-royal)]">{product.name}</h3>
        <p className="text-xs text-ink-soft/70 mt-1">{product.pack}</p>
        <p className="text-sm text-ink-soft mt-3 leading-relaxed flex-1">{product.blurb}</p>

        {orderable && (
          <div className="mt-4 flex items-baseline justify-between">
            <span className="font-display text-xl font-semibold text-[var(--color-royal)]">
              ₹{price.toLocaleString("en-IN")}
            </span>
            <span
              className="text-xs font-semibold"
              style={{ color: !inStock ? "#b91c1c" : stock <= 5 ? "#b45309" : "var(--color-leaf)" }}
            >
              {!inStock ? "Out of stock" : stock <= 5 ? `Only ${stock} left` : "In stock"}
            </span>
          </div>
        )}

        <div className="mt-5 flex gap-2">
          {orderable && (
            <button
              onClick={addToCart}
              disabled={!inStock}
              className="inline-flex flex-1 items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              style={{ backgroundColor: "var(--color-leaf)" }}
            >
              {added ? <Check size={16} /> : <ShoppingCart size={16} />}
              {added ? "Added" : "Add to cart"}
            </button>
          )}
          <Link
            to="/contact"
            className={`inline-flex items-center justify-center px-4 py-2.5 rounded-full text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98] ${
              orderable ? "border border-royal/20 text-[var(--color-royal)]" : "flex-1 text-white"
            }`}
            style={orderable ? undefined : { backgroundColor: "var(--color-royal)" }}
          >
            Enquire
          </Link>
        </div>
      </div>
    </div>
  );
}
