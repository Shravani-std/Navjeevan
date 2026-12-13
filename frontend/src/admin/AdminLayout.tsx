import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearToken } from "./api";

const links = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/products", label: "Products" },
  { to: "/admin/orders", label: "Orders" },
  { to: "/admin/customers", label: "Customers" },
  { to: "/admin/enquiries", label: "Enquiries" },
  { to: "/admin/content", label: "Website Content" },
  { to: "/admin/admins", label: "Admins" },
];

export default function AdminLayout() {
  const navigate = useNavigate();

  function logout() {
    clearToken();
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[var(--color-cream)]">
      <aside className="md:w-56 shrink-0 bg-[var(--color-royal)] text-white p-4 md:min-h-screen">
        <p className="font-display text-lg font-semibold mb-4">Navjeevan Admin</p>
        <nav className="flex md:flex-col gap-1 overflow-x-auto">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive ? "bg-white/20" : "hover:bg-white/10"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-4 space-y-2">
          <NavLink
            to="/"
            className="block w-full rounded-lg border border-white/30 px-3 py-2 text-center text-sm hover:bg-white/10"
          >
            View website
          </NavLink>
          <button
            onClick={logout}
            className="w-full rounded-lg border border-white/30 px-3 py-2 text-sm hover:bg-white/10"
          >
            Log out
          </button>
        </div>
      </aside>
      <main className="flex-1 p-4 sm:p-8 min-w-0">
        <Outlet />
      </main>
    </div>
  );
}
