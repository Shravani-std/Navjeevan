import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Languages } from "lucide-react";
import Logo from "./Logo";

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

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

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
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

        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={() => setLang(lang === "en" ? "mr" : "en")}
            className="flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-[var(--color-royal)] transition-colors px-2 py-1.5 rounded-md"
            aria-label="Toggle language"
          >
            <Languages size={16} />
            <span className="font-mr">{lang === "en" ? "मराठी" : "EN"}</span>
          </button>
          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
            style={{ backgroundColor: "var(--color-royal)" }}
          >
            Enquire Now
          </Link>
        </div>

        <button
          className="lg:hidden p-2 -mr-2 text-[var(--color-royal)]"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-cream border-t border-royal/10 px-5 pb-6 pt-2 animate-fadeIn">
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
