import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="max-w-xl mx-auto px-6 py-28 text-center">
      <p className="font-display text-7xl font-bold" style={{ color: "var(--color-ghee)" }}>
        404
      </p>
      <h1 className="font-display text-2xl font-semibold text-[var(--color-royal)] mt-4">
        This page has gone off the collection route.
      </h1>
      <p className="text-ink-soft mt-3">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-full font-semibold text-white"
        style={{ backgroundColor: "var(--color-royal)" }}
      >
        <ArrowLeft size={16} />
        Back to Home
      </Link>
    </section>
  );
}
