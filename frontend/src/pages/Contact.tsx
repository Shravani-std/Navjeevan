import { useEffect, useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle2, Loader2 } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { site } from "../data/content";
import { useContactInfo } from "../data/useSiteContent";
import { useUserAuth } from "../user/UserAuth";
import { getUserToken } from "../user/api";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export default function Contact() {
  const contact = useContactInfo();
  const { user } = useUserAuth();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // logged-in users get their details pre-filled
  useEffect(() => {
    if (!user) return;
    setForm((f) => ({
      name: f.name || user.name,
      email: f.email || user.email,
      phone: f.phone || user.mobile,
      message: f.message,
    }));
  }, [user]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(getUserToken() ? { Authorization: `Bearer ${getUserToken()}` } : {}),
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      const isSuccess = data?.success === true || data?.status === "sent";

      if (!res.ok || !isSuccess) {
        const msg = data?.errors?.[0]?.msg || data?.message || data?.error || "Something went wrong. Please try again.";
        throw new Error(msg);
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,rgba(26,54,93,0.04),rgba(212,160,23,0.08))]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,160,23,0.16),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(47,133,90,0.15),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mb-10 max-w-3xl">
          <p className="mr-tag mb-3 text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--color-leaf)" }}>
            संपर्क करा
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--color-royal)] sm:text-5xl">
            We’d love to hear from you
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Reach out for orders, distributorship enquiries, farm visits, or simply to say namaskar.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-royal/10 bg-white/90 p-7 shadow-[0_20px_60px_rgba(26,54,93,0.08)] backdrop-blur">
              <SectionHeading align="left" eyebrow="संपर्क माहिती" title="Reach us directly" />

              <div className="mt-8 space-y-4">
                <div className="flex gap-4 rounded-2xl border border-royal/10 bg-[var(--color-cream)] p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: "var(--color-cream-deep)" }}>
                    <MapPin size={19} style={{ color: "var(--color-leaf)" }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-royal)]">Address</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {contact.address.map((line, index) => (
                        <span key={index}>
                          {line}
                          <br />
                        </span>
                      ))}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 rounded-2xl border border-royal/10 bg-[var(--color-cream)] p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: "var(--color-cream-deep)" }}>
                    <Phone size={19} style={{ color: "var(--color-leaf)" }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-royal)]">Phone</p>
                    <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm text-ink-soft transition-colors hover:text-[var(--color-royal)]">
                      {contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 rounded-2xl border border-royal/10 bg-[var(--color-cream)] p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: "var(--color-cream-deep)" }}>
                    <Mail size={19} style={{ color: "var(--color-leaf)" }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-royal)]">Email</p>
                    <a href={`mailto:${contact.email}`} className="mt-1 block break-all text-sm text-ink-soft transition-colors hover:text-[var(--color-royal)]">
                      {contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-royal/10 bg-white/90 p-5 shadow-[0_20px_60px_rgba(26,54,93,0.08)] backdrop-blur">
              <div className="overflow-hidden rounded-[1.25rem] border border-royal/10">
                <iframe
                  title="Navjeevan Dairy Farm location"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address.join(" "))}&output=embed`}
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--color-leaf)" }}>
                Open in Google Maps
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-royal/10 bg-white/95 p-7 shadow-[0_20px_60px_rgba(26,54,93,0.08)] backdrop-blur sm:p-10">
            <SectionHeading align="left" eyebrow="डिजिटल चौकशी फॉर्म" title="Send us an enquiry" subtitle="A quick note is all it takes to start a conversation about deliveries, partnerships, or farm visits." />

            {submitted ? (
              <div className="mt-8 flex flex-col items-center gap-3 rounded-[1.5rem] border border-emerald-200 bg-emerald-50 px-6 py-10 text-center">
                <CheckCircle2 size={40} style={{ color: "var(--color-leaf)" }} />
                <h3 className="font-display text-xl font-semibold text-[var(--color-royal)]">
                  Thank you, {form.name.split(" ")[0] || "there"}!
                </h3>
                <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
                  We’ve received your enquiry and will get back to you shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", phone: "", message: "" });
                  }}
                  className="mt-2 text-sm font-semibold"
                  style={{ color: "var(--color-leaf)" }}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-[var(--color-royal)]">
                      Full Name
                    </label>
                    <input
                      id="name"
                      required
                      disabled={loading}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full rounded-2xl border border-royal/15 bg-[var(--color-cream)] px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[var(--color-ghee)] disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-[var(--color-royal)]">
                      Email Address
                    </label>
                    <input
                      id="email"
                      required
                      type="email"
                      autoComplete="email"
                      disabled={loading}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full rounded-2xl border border-royal/15 bg-[var(--color-cream)] px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[var(--color-ghee)] disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-[var(--color-royal)]">
                      Mobile Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      pattern="[0-9]{10}"
                      disabled={loading}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-2xl border border-royal/15 bg-[var(--color-cream)] px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[var(--color-ghee)] disabled:opacity-60"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-[var(--color-royal)]">
                    Your Message / Enquiry
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    disabled={loading}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us what you're looking for..."
                    className="w-full resize-none rounded-2xl border border-royal/15 bg-[var(--color-cream)] px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[var(--color-ghee)] disabled:opacity-60"
                  />
                </div>

                {error && (
                  <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
                  style={{ backgroundColor: "var(--color-leaf)" }}
                >
                  {loading ? (
                    <>
                      Sending...
                      <Loader2 size={16} className="animate-spin" />
                    </>
                  ) : (
                    <>
                      Submit Form
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}