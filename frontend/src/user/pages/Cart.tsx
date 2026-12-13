import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../cart";
import { useUserAuth } from "../UserAuth";
import { userApi } from "../api";
import { btnLeaf, btnRoyal, field, label, money, panel } from "../ui";

export default function Cart() {
  const { items, total, setQty, remove, clear } = useCart();
  const { user, loading: authLoading } = useUserAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState<string | null>(null); // null = not edited yet
  const [note, setNote] = useState("");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  const addressValue = address ?? user?.address ?? "";

  async function placeOrder(e: FormEvent) {
    e.preventDefault();
    setPlacing(true);
    setError("");
    try {
      await userApi("/api/user/orders", {
        method: "POST",
        body: {
          items: items.map((i) => ({ productId: i.id, quantity: i.qty })),
          address: addressValue,
          note,
        },
      });
      clear();
      navigate("/account/orders", { state: { placed: true } });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not place your order");
    } finally {
      setPlacing(false);
    }
  }

  return (
    <>
      <section style={{ backgroundColor: "var(--color-royal)" }} className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <p className="font-mr text-[var(--color-ghee-light)] text-sm mb-2">तुमची टोपली</p>
          <h1 className="font-display text-white text-4xl font-semibold tracking-tight">Your Cart</h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-12">
        {items.length === 0 ? (
          <div className={`${panel} mx-auto max-w-xl text-center`}>
            <ShoppingBag size={40} className="mx-auto" style={{ color: "var(--color-royal)" }} />
            <p className="mt-4 text-ink-soft">Your cart is empty.</p>
            <Link to="/products" className={`${btnRoyal} mt-5`}>Browse products</Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-4">
              {items.map((i) => (
                <div key={i.id} className="flex items-center gap-4 rounded-2xl border border-royal/10 bg-white p-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl" style={{ backgroundColor: "var(--color-cream-deep)" }}>
                    {i.image && <img src={i.image} alt={i.name} className="h-full w-full object-contain mix-blend-multiply" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-semibold text-[var(--color-royal)]">{i.name}</p>
                    <p className="text-sm text-ink-soft">{money(i.price)} each</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button aria-label="Decrease quantity" className="rounded-full border border-royal/20 p-1.5"
                        onClick={() => setQty(i.id, i.qty - 1)} disabled={i.qty <= 1}>
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{i.qty}</span>
                      <button aria-label="Increase quantity" className="rounded-full border border-royal/20 p-1.5"
                        onClick={() => setQty(i.id, i.qty + 1)} disabled={i.qty >= i.stock}>
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-[var(--color-royal)]">{money(i.price * i.qty)}</p>
                    <button aria-label={`Remove ${i.name}`} className="mt-2 text-red-500" onClick={() => remove(i.id)}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className={panel}>
              <h2 className="font-display text-xl font-semibold text-[var(--color-royal)]">Order summary</h2>
              <div className="mt-4 flex justify-between border-b border-royal/10 pb-4 text-sm">
                <span className="text-ink-soft">Total</span>
                <span className="text-lg font-semibold text-[var(--color-royal)]">{money(total)}</span>
              </div>
              <p className="mt-3 text-xs text-ink-soft">Payment: Cash on Delivery</p>

              {authLoading ? (
                <p className="mt-6 text-sm text-ink-soft">Checking your account…</p>
              ) : !user ? (
                <div className="mt-6 space-y-3">
                  <p className="text-sm text-ink-soft">Please log in or sign up to place your order.</p>
                  <Link to="/login?next=%2Fcart" className={`${btnRoyal} w-full`}>Log in</Link>
                  <Link to="/signup" className="block text-center text-sm font-semibold" style={{ color: "var(--color-leaf)" }}>
                    Create an account
                  </Link>
                </div>
              ) : (
                <form onSubmit={placeOrder} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="address" className={label}>Delivery address</label>
                    <textarea id="address" required rows={3} className={field} value={addressValue}
                      onChange={(e) => setAddress(e.target.value)} placeholder="House / street / village, city, pincode" />
                  </div>
                  <div>
                    <label htmlFor="note" className={label}>Note (optional)</label>
                    <textarea id="note" rows={2} className={field} value={note} onChange={(e) => setNote(e.target.value)}
                      placeholder="Preferred delivery time, etc." />
                  </div>
                  {error && (
                    <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
                  )}
                  <button className={`${btnLeaf} w-full`} disabled={placing}>
                    {placing ? "Placing order…" : `Place order · ${money(total)}`}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
