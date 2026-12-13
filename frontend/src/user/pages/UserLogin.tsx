import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { userApi } from "../api";
import { useUserAuth, type User } from "../UserAuth";
import { btnRoyal, field, label, panel } from "../ui";

export default function UserLogin() {
  const { user, login } = useUserAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const rawNext = params.get("next") || "/account";
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/account";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) navigate(next, { replace: true });
  }, [user, next, navigate]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const r = await userApi<{ token: string; user: User }>("/api/user/login", {
        method: "POST",
        body: { email, password },
      });
      login(r.token, r.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-[linear-gradient(135deg,rgba(26,54,93,0.04),rgba(212,160,23,0.08))]">
      <div className="mx-auto max-w-md px-6 py-16 sm:py-20">
        <div className={panel}>
          <p className="font-mr text-sm font-semibold" style={{ color: "var(--color-leaf)" }}>
            लॉगिन
          </p>
          <h1 className="font-display mt-1 text-3xl font-semibold text-[var(--color-royal)]">Welcome back</h1>
          <p className="mt-2 text-sm text-ink-soft">Log in to order, track deliveries and manage your account.</p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className={label}>Email</label>
              <input id="email" type="email" required autoComplete="email" className={field}
                value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
            </div>
            <div>
              <label htmlFor="password" className={label}>Password</label>
              <input id="password" type="password" required autoComplete="current-password" className={field}
                value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} />
            </div>
            {error && (
              <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
            )}
            <button className={`${btnRoyal} w-full`} disabled={loading}>
              {loading ? "Signing in…" : "Log in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-soft">
            New here?{" "}
            <Link to="/signup" className="font-semibold" style={{ color: "var(--color-leaf)" }}>
              Create an account
            </Link>
          </p>
          <p className="mt-3 text-center text-xs text-ink-soft/70">
            Are you an administrator? <Link to="/admin/login" className="underline">Admin login</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
