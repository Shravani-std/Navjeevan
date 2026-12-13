import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Minus, Plus, Search, ShoppingCart } from "lucide-react";
import { useProducts } from "../../data/useProducts";
import type { Product } from "../../data/content";
import { useCart } from "../cart";
import { btnLeaf, field, money, panel } from "../ui";

// Order items straight from the account dashboard: pick quantities, add to cart, then check out.
export default function NewOrder() {
  const products = useProducts();
  const { items, count, total } = useCart();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  // Only products the admin has priced (and tracks stock for) can be ordered
  const orderable = useMemo(
    () => products.filter((p) => (p.price ?? 0) > 0 && p.stock !== undefined),
    [products]
  );
  const categories = useMemo(() => ["All", ...Array.from(new Set(orderable.map((p) => p.category)))], [orderable]);

  const visible = orderable.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  const inCart = (id: string) => items.find((i) => i.id === id)?.qty ?? 0;

  return (
    <div className="space-y-6 pb-24">
      <div className={`${panel} !p-5 sm:!p-6`}>
        <h2 className="font-display text-xl font-semibold text-[var(--color-royal)]">Order items</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Choose what you need, add it to your cart and place the order. Payment is Cash on Delivery.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
            <input
              className={`${field} !pl-10`}
              placeholder="Search products…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
            />
          </div>
        </div>

        {categories.length > 2 && (
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
                  category === c
                    ? "border-[var(--color-royal)] bg-[var(--color-royal)] text-white"
                    : "border-royal/15 bg-white text-ink-soft hover:bg-royal/5"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      {orderable.length === 0 ? (
        <div className={panel}>
          <p className="text-sm text-ink-soft">
            No items are available to order online right now. Please check back soon or{" "}
            <Link to="/contact" className="font-semibold text-[var(--color-leaf)]">contact us</Link>.
          </p>
        </div>
      ) : visible.length === 0 ? (
        <p className="text-sm text-ink-soft">No products match your search.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((p) => (
            <OrderCard key={p.id} product={p} inCartQty={inCart(p.id)} />
          ))}
        </div>
      )}

      {count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-royal/10 bg-white/95 px-4 py-3 shadow-[0_-8px_30px_rgba(26,54,93,0.1)] backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <p className="text-sm">
              <strong>{count}</strong> item{count > 1 ? "s" : ""} in cart ·{" "}
              <strong className="text-[var(--color-royal)]">{money(total)}</strong>
            </p>
            <Link to="/cart" className={btnLeaf}>
              <ShoppingCart size={16} /> Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function OrderCard({ product, inCartQty }: { product: Product; inCartQty: number }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const price = product.price ?? 0;
  const stock = product.stock ?? 0;
  const inStock = stock > 0;
  const room = Math.max(0, stock - inCartQty); // how many more can still be added

  function addToCart() {
    add({ id: product.id, name: product.name, price, image: product.link, stock }, qty);
    setQty(1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-royal/10 bg-white">
      <div className="flex h-40 items-center justify-center p-2" style={{ backgroundColor: "var(--color-cream-deep)" }}>
        {product.link && (
          <img src={product.link} alt={product.name} className="h-full w-full object-contain mix-blend-multiply" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--color-leaf)" }}>
          {product.category}
        </span>
        <h3 className="font-display mt-1 text-lg font-semibold text-[var(--color-royal)]">{product.name}</h3>
        {product.pack && <p className="text-xs text-ink-soft/70">{product.pack}</p>}

        <div className="mt-3 flex items-baseline justify-between">
          <span className="font-display text-xl font-semibold text-[var(--color-royal)]">{money(price)}</span>
          <span
            className="text-xs font-semibold"
            style={{ color: !inStock ? "#b91c1c" : stock <= 5 ? "#b45309" : "var(--color-leaf)" }}
          >
            {!inStock ? "Out of stock" : stock <= 5 ? `Only ${stock} left` : "In stock"}
          </span>
        </div>
        {inCartQty > 0 && <p className="mt-1 text-xs text-ink-soft">{inCartQty} already in your cart</p>}

        <div className="mt-4 flex items-center gap-3">
          <div className="flex items-center gap-2">
            <button
              aria-label="Decrease quantity"
              className="rounded-full border border-royal/20 p-1.5 disabled:opacity-40"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              disabled={qty <= 1 || room === 0}
            >
              <Minus size={14} />
            </button>
            <span className="w-8 text-center text-sm font-semibold">{Math.min(qty, Math.max(1, room))}</span>
            <button
              aria-label="Increase quantity"
              className="rounded-full border border-royal/20 p-1.5 disabled:opacity-40"
              onClick={() => setQty((q) => Math.min(room, q + 1))}
              disabled={qty >= room}
            >
              <Plus size={14} />
            </button>
          </div>
          <button className={`${btnLeaf} flex-1 !px-4 !py-2.5`} onClick={addToCart} disabled={room === 0}>
            {added ? <Check size={16} /> : <ShoppingCart size={16} />}
            {added ? "Added" : room === 0 && inStock ? "Max in cart" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
