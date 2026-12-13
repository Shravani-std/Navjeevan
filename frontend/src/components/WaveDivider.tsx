interface WaveDividerProps {
  fill?: string;
  flip?: boolean;
  className?: string;
}

/**
 * A soft "milk pour" wave   the page's structural signature.
 * Used between sections in place of hard lines, echoing milk
 * settling into a vessel.
 */
export default function WaveDivider({
  fill = "var(--color-cream)",
  flip = false,
  className = "",
}: WaveDividerProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none ${className}`}
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        className="wave-divider"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "60px", display: "block" }}
      >
        <path
          d="M0,32 C240,80 420,0 720,28 C1020,56 1200,8 1440,40 L1440,90 L0,90 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
