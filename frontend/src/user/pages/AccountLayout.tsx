import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { ShieldCheck, ShoppingCart } from "lucide-react";
import { useUserAuth } from "../UserAuth";
import { useCart } from "../cart";
import { btnOutline } from "../ui";

const tabs = [
  { to: "/account", label: "Overview", end: true },
  { to: "/account/new-order", label: "Order Items" },
  { to: "/account/orders", label: "My Orders" },
  { to: "/account/enquiries", label: "My Enquiries" },
  { to: "/account/profile", label: "Profile" },
];

export default function AccountLayout() {
  const { user, logout } = useUserAuth();
  const navigate = useNavigate();
  const { count } = useCart();

  return (
    <>
      <section style={{ backgroundColor: "var(--color-royal)" }} className="py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mr text-[var(--color-ghee-light)] text-sm mb-2">माझे खाते</p>
            <h1 className="font-display text-white text-3xl sm:text-4xl font-semibold tracking-tight">
              Hello, {user?.name.split(" ")[0]}
            </h1>
          </div>
          <div className="flex gap-3">
            <Link to="/admin/login" className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">
              <ShieldCheck size={16} /> Admin login
            </Link>
            <button
              className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white hover:bg-white/25"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              Log out
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-10">
        <nav className="mb-8 flex flex-wrap gap-2" aria-label="Account">
          {tabs.map((t) => (
            <NavLink
              key={t.to}
              to={t.to}
              end={t.end}
              className={({ isActive }) =>
                `rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-[var(--color-royal)] bg-[var(--color-royal)] text-white"
                    : "border-royal/15 bg-white text-ink-soft hover:bg-royal/5"
                }`
              }
            >
              {t.label}
            </NavLink>
          ))}
          <Link to="/cart" className={`${btnOutline} ml-auto`}>
            <ShoppingCart size={16} /> Cart{count > 0 ? ` (${count})` : ""}
          </Link>
        </nav>
        <Outlet />
      </section>
    </>
  );
}
