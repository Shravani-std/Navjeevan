import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import StatCounter from "./StatCounter";
import { stats } from "../data/content";
import { useSiteContent } from "../data/useSiteContent";

export default function Hero() {
  const { homepage } = useSiteContent();
  const [poured, setPoured] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setPoured(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--color-royal)" }}
    >
      {/* ambient texture */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 0, transparent 45%), radial-gradient(circle at 85% 70%, white 0, transparent 40%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 pt-16 sm:pt-20 pb-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div>
          <p className="font-mr text-[var(--color-ghee-light)] text-base sm:text-lg mb-4 leading-relaxed max-w-md">
            ताजे, शुद्ध आणि सकस दुग्धजन्य पदार्थ
          </p>
          {homepage?.heroTitle?.trim() ? (
            <h1 className="font-display text-white text-[2.6rem] sm:text-6xl lg:text-[3.6rem] font-semibold leading-[1.06] tracking-tight">
              {homepage.heroTitle.split("\n").map((line, i, arr) =>
                i === arr.length - 1 ? (
                  <span key={i} style={{ color: "var(--color-ghee-light)" }}>{line}</span>
                ) : (
                  <span key={i}>{line}<br /></span>
                )
              )}
            </h1>
          ) : (
            <h1 className="font-display text-white text-[2.6rem] sm:text-6xl lg:text-[3.6rem] font-semibold leading-[1.06] tracking-tight">
            Fresh purity,
            <br />
            straight from
            <br />
            <span style={{ color: "var(--color-ghee-light)" }}>our farmers' doorstep.</span>
          </h1>
          )}
          {homepage?.heroSubtitle?.trim() ? (
            <p className="mt-6 text-white/75 text-base sm:text-lg max-w-md leading-relaxed">{homepage.heroSubtitle}</p>
          ) : (
            <p className="mt-6 text-white/75 text-base sm:text-lg max-w-md leading-relaxed">
            For over two decades, Navjeevan Dairy Farm has carried milk from{" "}
            {stats[0].value.replace("+", "")}+ trusted farmers in the Kolhapur region to
            thousands of family tables across Maharashtra.
          </p>
          )}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[var(--color-royal-dark)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
              style={{ backgroundColor: "var(--color-ghee)" }}
            >
              Explore Products
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/about"
              className="px-7 py-3.5 rounded-full font-semibold text-white border border-white/30 hover:bg-white/10 transition-colors"
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* Signature: milk pour fill vessel */}
        <div className="relative mx-auto w-full max-w-xs sm:max-w-sm aspect-[3/4]" aria-hidden="true">
          <svg viewBox="0 0 280 360" className="w-full h-full">
            <defs>
              <clipPath id="bottleClip">
                <path d="M95 40 H185 V85 C185 95 200 100 200 130 V320 C200 335 188 345 173 345 H107 C92 345 80 335 80 320 V130 C80 100 95 95 95 85 Z" />
              </clipPath>
              <linearGradient id="milkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fffdf6" />
                <stop offset="100%" stopColor="#f3e7c8" />
              </linearGradient>
            </defs>

            {/* bottle outline */}
            <path
              d="M95 40 H185 V85 C185 95 200 100 200 130 V320 C200 335 188 345 173 345 H107 C92 345 80 335 80 320 V130 C80 100 95 95 95 85 Z"
              fill="rgba(255,255,255,0.06)"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="2"
            />
            {/* cap */}
            <rect x="100" y="18" width="80" height="24" rx="6" fill="var(--color-ghee)" />

            {/* milk fill, animated rise */}
            <g clipPath="url(#bottleClip)">
              <rect
                x="70"
                y={poured ? 95 : 345}
                width="220"
                height="280"
                fill="url(#milkGrad)"
                style={{
                  transition: "y 1.6s var(--ease-pour)",
                }}
              />
              {/* surface wobble line */}
              <path
                d="M80 0 Q140 -10 200 0 Q230 5 280 -2"
                stroke="#ffffff"
                strokeWidth="3"
                fill="none"
                opacity="0.5"
                style={{
                  transform: poured ? "translateY(95px)" : "translateY(345px)",
                  transition: "transform 1.6s var(--ease-pour)",
                }}
              />
            </g>

            {/* label band */}
            <rect x="80" y="200" width="120" height="56" rx="4" fill="var(--color-leaf)" opacity="0.92" />
            <text
              x="140"
              y="223"
              textAnchor="middle"
              fill="white"
              fontSize="11"
              fontFamily="Inter, sans-serif"
              fontWeight="700"
              letterSpacing="0.5"
            >
              NAVJEEVAN
            </text>
            <text
              x="140"
              y="240"
              textAnchor="middle"
              fill="white"
              fontSize="9"
              fontFamily="Inter, sans-serif"
              opacity="0.85"
            >
              PURE &amp; FRESH
            </text>
          </svg>
        </div>
      </div>

      {/* Stats ledger band */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 pb-2">
        <div
          className="rounded-2xl sm:rounded-[28px] grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 py-6 px-2 sm:px-6 -mb-12 sm:-mb-14 shadow-[0_20px_50px_rgba(15,36,64,0.25)]"
          style={{ backgroundColor: "var(--color-cream)" }}
        >
          {stats.map((s, i) => (
            <StatCounter key={s.label} value={s.value} label={s.label} labelMr={s.labelMr} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}
