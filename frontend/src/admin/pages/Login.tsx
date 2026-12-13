import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, setToken } from "../api";
import { btnPrimary, card, inputCls } from "../ui";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const r = await api<{ token: string }>("/api/auth/login", {
        method: "POST",
        body: { username, password },
      });
      setToken(r.token);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-cream)] p-4">
      <form onSubmit={submit} className={`${card} w-full max-w-sm space-y-4`}>
        <h1 className="font-display text-2xl font-semibold text-[var(--color-royal)]">Admin Login</h1>
        <p className="text-xs text-[var(--color-ink-soft)]">
          Admin accounts are created by an administrator. Customers should use the{" "}
          <Link to="/login" className="underline">customer login</Link>.
        </p>
        <input
          className={inputCls}
          placeholder="Username"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className={inputCls}
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className={`${btnPrimary} w-full`} disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </button>
        <Link to="/" className="block text-center text-xs text-[var(--color-ink-soft)] underline">
          ← Back to website
        </Link>
      </form>
    </div>
  );
}
