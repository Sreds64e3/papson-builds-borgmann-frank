type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
};

export function Logo({ tone = "dark", className = "" }: LogoProps) {
  const color = tone === "light" ? "text-ink" : "text-text";

  return (
    <span className={`inline-flex items-center gap-2.5 ${color} ${className}`}>
      <span
        className={`relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
          tone === "light"
            ? "border-ink/15 bg-ink/[0.03]"
            : "border-line bg-white/[0.02]"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-[22px] w-[22px]"
          fill="none"
          shapeRendering="geometricPrecision"
        >
          {/* P bowl — shares the left stem */}
          <path
            d="M10.75 23.5V8.5h5.1a3.75 3.75 0 0 1 0 7.5h-5.1"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* B lower bowl — shares the same stem */}
          <path
            d="M10.75 16h5.75a3.35 3.35 0 0 1 0 6.7h-5.75"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* champagne detail */}
          <circle cx="22.4" cy="23.1" r="1.05" fill="var(--brass)" />
        </svg>
      </span>

      <span className="text-[13px] font-semibold leading-none tracking-[-0.01em] sm:text-sm">
        Papson Builds
      </span>
    </span>
  );
}