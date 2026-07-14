interface MilkWaveProps {
  className?: string;
}

/**
 * Ambient, low-key "milk pour" strip: a slow drifting wave layered over
 * a few rising bubbles, in the site's cream palette. Meant as a drop-in
 * replacement for a plain spacer div (e.g. under <Hero />).
 */
export default function MilkWave({ className = "" }: MilkWaveProps) {
  return (
    <div
      className={`relative h-14 sm:h-16 overflow-hidden ${className}`}
      style={{ backgroundColor: "var(--color-cream)" }}
      aria-hidden="true"
    >
      <style>{`
        @keyframes milk-wave-drift {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes milk-bubble-rise {
          0% { transform: translateY(0) scale(0.6); opacity: 0; }
          15% { opacity: 0.6; }
          100% { transform: translateY(-60px) scale(1); opacity: 0; }
        }
        .milk-wave-svg {
          width: 200%;
          animation: milk-wave-drift 16s linear infinite;
        }
        .milk-bubble {
          position: absolute;
          bottom: 0;
          border-radius: 9999px;
          background: radial-gradient(circle at 35% 30%, #ffffff, #eae2cf 75%);
          animation: milk-bubble-rise 4.5s ease-in infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .milk-wave-svg,
          .milk-bubble {
            animation: none;
          }
        }
      `}</style>

      <svg
        className="milk-wave-svg absolute bottom-0 left-0"
        viewBox="0 0 2400 60"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,30 C200,60 400,0 600,30 C800,60 1000,0 1200,30 C1400,60 1600,0 1800,30 C2000,60 2200,0 2400,30 L2400,60 L0,60 Z"
          fill="var(--color-cream-deep)"
          opacity="0.55"
        />
      </svg>

      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={i}
          className="milk-bubble"
          style={{
            left: `${8 + i * 15}%`,
            width: 6 + (i % 3) * 4,
            height: 6 + (i % 3) * 4,
            animationDelay: `${i * 0.9}s`,
          }}
        />
      ))}
    </div>
  );
}