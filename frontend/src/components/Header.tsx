import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Languages, ShoppingCart, User as UserIcon, ShieldCheck } from "lucide-react";
import Logo from "./Logo";
import { useUserAuth } from "../user/UserAuth";
import { useCart } from "../user/cart";
import { getToken as getAdminToken } from "../admin/api";

const NAV_LINKS = [
  { to: "/", label: "Home", labelMr: "मुख्यपृष्ठ" },
  { to: "/about", label: "About Us", labelMr: "आमच्याबद्दल" },
  { to: "/products", label: "Products", labelMr: "उत्पादने" },
  { to: "/quality", label: "Quality", labelMr: "गुणवत्ता" },
  { to: "/gallery", label: "Gallery", labelMr: "गॅलरी" },
  { to: "/contact", label: "Contact", labelMr: "संपर्क" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState<"en" | "mr">("en");
  const location = useLocation();
  const { user } = useUserAuth();
  const { count } = useCart();

  // The Admin button only opens the admin login (or the dashboard if already signed in).
  // Admin accounts are created by an admin; there is no public admin signup.
  const adminTarget = getAdminToken() ? "/admin" : "/admin/login";
  const firstName = user?.name.split(" ")[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const cartBadge =
    count > 0 ? (
      <span
        className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold text-[var(--color-royal-dark)]"
        style={{ backgroundColor: "var(--color-ghee)" }}
      >
        {count}
      </span>
    ) : null;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-md shadow-[0_2px_16px_rgba(26,54,93,0.08)]"
          : "bg-cream/80 backdrop-blur-sm"
      }`}
      style={{ backgroundColor: scrolled ? "rgba(253,248,239,0.97)" : "rgba(253,248,239,0.85)" }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between">
        <Link to="/" aria-label="Navjeevan Dairy Farm home">
          <Logo />
        </Link>

        <nav className="hidden xl:flex items-center gap-6" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `text-[15px] font-medium transition-colors relative py-1 ${
                  isActive ? "text-[var(--color-royal)]" : "text-ink-soft hover:text-[var(--color-royal)]"
                }`
              }
            >
              {({ isActive }) => (
                <span className="relative">
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute -bottom-1.5 left-0 right-0 h-[2.5px] rounded-full"
                      style={{ backgroundColor: "var(--color-ghee)" }}
                    />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden xl:flex items-center gap-3">
          <button
            onClick={() => setLang(lang === "en" ? "mr" : "en")}
            className="flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-[var(--color-royal)] transition-colors px-2 py-1.5 rounded-md"
            aria-label="Toggle language"
          >
            <Languages size={16} />
            <span className="font-mr">{lang === "en" ? "मराठी" : "EN"}</span>
          </button>

          <Link to="/cart" aria-label={`Cart (${count} items)`} className="relative p-2 text-[var(--color-royal)]">
            <ShoppingCart size={20} />
            {cartBadge}
          </Link>

          {user ? (
            <Link
              to="/account"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-royal)] hover:underline"
            >
              <UserIcon size={18} /> {firstName}
            </Link>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-royal)] hover:underline"
            >
              <UserIcon size={18} /> Login
            </Link>
          )}

          <Link
            to={adminTarget}
            className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-royal/5"
            style={{ borderColor: "var(--color-royal)", color: "var(--color-royal)" }}
          >
            <ShieldCheck size={16} /> Admin
          </Link>

          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
            style={{ backgroundColor: "var(--color-royal)" }}
          >
            Enquire Now
          </Link>
        </div>

        <div className="flex items-center gap-1 xl:hidden">
          <Link to="/cart" aria-label={`Cart (${count} items)`} className="relative p-2 text-[var(--color-royal)]">
            <ShoppingCart size={22} />
            {cartBadge}
          </Link>
          <button
            className="p-2 -mr-2 text-[var(--color-royal)]"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden bg-cream border-t border-royal/10 px-5 pb-6 pt-2 animate-fadeIn">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `py-3 px-3 rounded-lg text-base font-medium ${
                    isActive ? "bg-royal/5 text-[var(--color-royal)]" : "text-ink-soft"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-2 grid grid-cols-2 gap-2">
              {user ? (
                <Link to="/account" className="rounded-full border border-royal/20 px-4 py-3 text-center text-sm font-semibold text-[var(--color-royal)]">
                  My Account
                </Link>
              ) : (
                <>
                  <Link to="/login" className="rounded-full border border-royal/20 px-4 py-3 text-center text-sm font-semibold text-[var(--color-royal)]">
                    Login
                  </Link>
                  <Link to="/signup" className="rounded-full border border-royal/20 px-4 py-3 text-center text-sm font-semibold text-[var(--color-royal)]">
                    Sign up
                  </Link>
                </>
              )}
              <Link
                to={adminTarget}
                className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-full border px-4 py-3 text-sm font-semibold"
                style={{ borderColor: "var(--color-royal)", color: "var(--color-royal)" }}
              >
                <ShieldCheck size={16} /> Admin
              </Link>
            </div>

            <Link
              to="/contact"
              className="mt-3 text-center px-5 py-3 rounded-full text-sm font-semibold text-white"
              style={{ backgroundColor: "var(--color-royal)" }}
            >
              Enquire Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
