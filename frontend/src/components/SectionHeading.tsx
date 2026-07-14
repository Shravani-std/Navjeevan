interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowMr?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  eyebrowMr,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col ${alignCls} max-w-2xl ${align === "center" ? "mx-auto" : ""}`}>
      {(eyebrow || eyebrowMr) && (
        <div className="flex items-center gap-2 mb-3">
          <span
            className="h-[2px] w-6 rounded-full"
            style={{ backgroundColor: "var(--color-ghee)" }}
          />
          <span
            className="text-xs font-semibold uppercase tracking-[0.16em]"
            style={{ color: "var(--color-leaf)" }}
          >
            {eyebrow}
          </span>
          {eyebrowMr && (
            <span className="font-mr text-xs" style={{ color: "var(--color-leaf)" }}>
              · {eyebrowMr}
            </span>
          )}
        </div>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl md:text-[2.65rem] font-semibold leading-[1.12] tracking-tight ${
          light ? "text-white" : "text-[var(--color-royal)]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base sm:text-[17px] leading-relaxed ${light ? "text-white/75" : "text-ink-soft"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
