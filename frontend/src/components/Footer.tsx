import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import Logo from "./Logo";
import { site } from "../data/content";
import { useContactInfo } from "../data/useSiteContent";

const QUICK_LINKS = [
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Our Products" },
  { to: "/quality", label: "Quality & Certifications" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" },
  { to: "/login", label: "Customer Login" },
  { to: "/admin/login", label: "Admin" },
];

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.51 17.52 2 12 2S2 6.51 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.86c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const contact = useContactInfo();
  return (
    <footer style={{ backgroundColor: "var(--color-royal-dark)" }} className="text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo variant="light" />
          <p className="mt-4 text-sm text-white/70 leading-relaxed font-mr">
            {site.taglineMr}
          </p>
          <p className="mt-2 text-sm text-white/60 italic">"{site.tagline}"</p>
          <div className="flex gap-3 mt-5">
            <a
              href="#"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <FacebookIcon />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold mb-4 text-[var(--color-ghee-light)]">
            Quick Links
          </h3>
          <ul className="space-y-2.5">
            {QUICK_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-white/75 hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold mb-4 text-[var(--color-ghee-light)]">
            Our Products
          </h3>
          <ul className="space-y-2.5 text-sm text-white/75">
            <li>Milk</li>
            <li>Ghee</li>
            <li>Curd &amp; Shrikhand</li>
            <li>Buttermilk</li>
            <li>Paneer</li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold mb-4 text-[var(--color-ghee-light)]">
            Get in Touch
          </h3>
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex gap-2.5">
              <MapPin size={17} className="shrink-0 mt-0.5 text-[var(--color-ghee-light)]" />
              <span>{contact.address.join(" ")}</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <Phone size={16} className="shrink-0 text-[var(--color-ghee-light)]" />
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {contact.phone}
              </a>
            </li>
            <li className="flex gap-2.5 items-center">
              <Mail size={16} className="shrink-0 text-[var(--color-ghee-light)]" />
              <a href={`mailto:${contact.email}`} className="hover:text-white break-all">
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-5 flex flex-col sm:flex-row gap-2 justify-between items-center text-xs text-white/50">
          <p>© {new Date().getFullYear()} Navjeevan Dairy Farm. All rights reserved.</p>
          <p>Founded {site.founded} by {site.founder}</p>
        </div>
      </div>
    </footer>
  );
}
