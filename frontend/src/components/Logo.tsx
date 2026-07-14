interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Navjeevan Dairy Farm mark: a stylised droplet-in-leaf motif
 * representing milk + the farmer/nature heritage of the brand.
 */
export default function Logo({ variant = "dark", className = "" }: LogoProps) {
  const ringColor = variant === "light" ? "#ffffff" : "var(--color-royal)";
  const dropColor = "var(--color-ghee)";
  const textColor = variant === "light" ? "#ffffff" : "var(--color-royal)";

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="18.5" fill="none" stroke={ringColor} strokeWidth="1.5" />
        <path
          d="M20 9c4 5.5 7 9.6 7 13.4A7 7 0 0 1 13 22.4C13 18.6 16 14.5 20 9z"
          fill={dropColor}
        />
      </svg>
      <span
        className="font-display text-lg sm:text-xl font-semibold tracking-tight"
        style={{ color: textColor }}
      >
        Navjeevan <span style={{ color: "var(--color-leaf)" }}>Dairy</span>
      </span>
    </div>
  );
}
