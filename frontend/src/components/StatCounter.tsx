import { useEffect, useRef, useState } from "react";

interface StatCounterProps {
  value: string; // e.g. "50,000+" or "2,00,000+ L"
  label: string;
  labelMr?: string;
  delay?: number;
}

/**
 * Parses a stat string into numeric + suffix parts so we can
 * animate the count-up while preserving Indian-style grouping
 * and trailing units (e.g. "+ L").
 */
function parseStat(value: string) {
  const match = value.match(/^([\d,]+)(.*)$/);
  if (!match) return { number: 0, suffix: value, hasNumber: false };
  const number = parseInt(match[1].replace(/,/g, ""), 10);
  return { number, suffix: match[2], hasNumber: true };
}

function formatIndian(n: number) {
  return n.toLocaleString("en-IN");
}

export default function StatCounter({ value, label, labelMr, delay = 0 }: StatCounterProps) {
  const { number, suffix, hasNumber } = parseStat(value);
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!hasNumber) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            setTimeout(() => {
              const duration = 1400;
              const start = performance.now();
              const tick = (now: number) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                setDisplay(Math.round(number * eased));
                if (progress < 1) requestAnimationFrame(tick);
              };
              requestAnimationFrame(tick);
            }, delay);
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [number, hasNumber, delay]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center px-4 py-3">
      <span className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: "var(--color-leaf)" }}>
        {hasNumber ? formatIndian(display) : ""}
        {suffix}
      </span>
      <span className="mt-1.5 text-sm text-ink-soft font-medium">{label}</span>
      {labelMr && <span className="font-mr text-xs text-ink-soft/70 mt-0.5">{labelMr}</span>}
    </div>
  );
}
