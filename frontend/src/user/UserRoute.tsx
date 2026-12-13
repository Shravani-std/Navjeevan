import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useUserAuth } from "./UserAuth";

// Pages that need a logged-in user (the account dashboard)
export default function UserRoute() {
  const { user, loading } = useUserAuth();
  const location = useLocation();

  if (loading) return <p className="p-12 text-center text-sm text-ink-soft">Loading your account…</p>;
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(location.pathname)}`} replace />;
  return <Outlet />;
}
