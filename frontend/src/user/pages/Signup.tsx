import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userApi } from "../api";
import { useUserAuth, type User } from "../UserAuth";
import { btnLeaf, field, label, panel } from "../ui";

export default function Signup() {
  const { user, login } = useUserAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", mobile: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) navigate("/account", { replace: true });
  }, [user, navigate]);

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [key]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const r = await userApi<{ token: string; user: User }>("/api/user/register", {
        method: "POST",
        body: { name: form.name, email: form.email, mobile: form.mobile, password: form.password },
      });
      login(r.token, r.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create your account");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-[linear-gradient(135deg,rgba(26,54,93,0.04),rgba(212,160,23,0.08))]">
      <div className="mx-auto max-w-md px-6 py-16 sm:py-20">
        <div className={panel}>
          <p className="font-mr text-sm font-semibold" style={{ color: "var(--color-leaf)" }}>
            नवीन खाते
          </p>
          <h1 className="font-display mt-1 text-3xl font-semibold text-[var(--color-royal)]">Create your account</h1>
          <p className="mt-2 text-sm text-ink-soft">Order fresh dairy and track every delivery in one place.</p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="name" className={label}>Full name</label>
              <input id="name" required autoComplete="name" className={field} value={form.name} onChange={set("name")} disabled={loading} />
            </div>
            <div>
              <label htmlFor="email" className={label}>Email</label>
              <input id="email" type="email" required autoComplete="email" className={field} value={form.email} onChange={set("email")} disabled={loading} />
            </div>
            <div>
              <label htmlFor="mobile" className={label}>Mobile number</label>
              <input id="mobile" type="tel" required pattern="[0-9]{10}" placeholder="10-digit mobile number"
                autoComplete="tel" className={field} value={form.mobile} onChange={set("mobile")} disabled={loading} />
            </div>
            <div>
              <label htmlFor="password" className={label}>Password</label>
              <input id="password" type="password" required minLength={8} autoComplete="new-password"
                placeholder="At least 8 characters" className={field} value={form.password} onChange={set("password")} disabled={loading} />
            </div>
            <div>
              <label htmlFor="confirm" className={label}>Confirm password</label>
              <input id="confirm" type="password" required autoComplete="new-password" className={field}
                value={form.confirm} onChange={set("confirm")} disabled={loading} />
            </div>
            {error && (
              <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
            )}
            <button className={`${btnLeaf} w-full`} disabled={loading}>
              {loading ? "Creating account…" : "Sign up"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-soft">
            Already registered?{" "}
            <Link to="/login" className="font-semibold" style={{ color: "var(--color-royal)" }}>
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
