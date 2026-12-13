import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { api, clearToken, getToken } from "./api";

export default function ProtectedRoute() {
  const [state, setState] = useState<"checking" | "ok" | "denied">(
    getToken() ? "checking" : "denied"
  );

  useEffect(() => {
    if (!getToken()) return;
    api("/api/auth/me")
      .then(() => setState("ok"))
      .catch(() => {
        clearToken();
        setState("denied");
      });
  }, []);

  if (state === "checking") return <p className="p-8 text-sm">Checking session…</p>;
  if (state === "denied") return <Navigate to="/admin/login" replace />;
  return <Outlet />;
}
