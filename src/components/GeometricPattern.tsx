export function GeometricHeroBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle radial atmosphere */}
      <div className="absolute -top-24 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(6,78,59,0.07)_0%,rgba(197,160,89,0.04)_45%,transparent_75%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.09)_0%,rgba(6,78,59,0.14)_45%,transparent_75%)]" />

      {/* Intricate 8-point Rub el Hizb Islamic Geometric Tessellation */}
      <svg
        className="absolute inset-0 h-full w-full text-[#064E3B]/[0.055] dark:text-[#D4AF37]/[0.065]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="noor-hisn-islamic-lattice"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            {/* Outer diamond frame */}
            <path
              d="M48 0L96 48L48 96L0 48Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
            />
            {/* Interlocking 8-point star (two rotated squares) */}
            <rect
              x="28"
              y="28"
              width="40"
              height="40"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.8"
            />
            <rect
              x="28"
              y="28"
              width="40"
              height="40"
              transform="rotate(45 48 48)"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.8"
            />
            {/* Inner octagon jewel */}
            <circle
              cx="48"
              cy="48"
              r="9"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeOpacity="0.7"
            />
            {/* Corner connecting rosette arcs */}
            <circle
              cx="0"
              cy="0"
              r="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeOpacity="0.65"
            />
            <circle
              cx="96"
              cy="0"
              r="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeOpacity="0.65"
            />
            <circle
              cx="0"
              cy="96"
              r="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeOpacity="0.65"
            />
            <circle
              cx="96"
              cy="96"
              r="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeOpacity="0.65"
            />
          </pattern>

          <radialGradient id="noor-hisn-mask-fade" cx="50%" cy="38%" r="65%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="68%" stopColor="white" stopOpacity="0.55" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <mask id="noor-hisn-pattern-mask">
            <rect width="100%" height="100%" fill="url(#noor-hisn-mask-fade)" />
          </mask>
        </defs>

        <rect
          width="100%"
          height="100%"
          fill="url(#noor-hisn-islamic-lattice)"
          mask="url(#noor-hisn-pattern-mask)"
        />
      </svg>

      {/* Delicate centered architectural arch silhouette behind the hero */}
      <svg
        viewBox="0 0 640 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-0 left-1/2 w-full max-w-3xl -translate-x-1/2 text-[#C5A059]/25 dark:text-[#D4AF37]/18"
      >
        <path
          d="M40 320V210C40 120 185 52 320 14C455 52 600 120 600 210V320"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M64 320V214C64 132 198 68 320 34C442 68 576 132 576 214V320"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="3 5"
        />
      </svg>
    </div>
  );
}

export function OrnamentalDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-[#C5A059] dark:text-[#D4AF37] ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C5A059]/45 to-[#C5A059]/70 dark:via-[#D4AF37]/35 dark:to-[#D4AF37]/60" />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4 shrink-0"
      >
        <path
          d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C5A059]/45 to-[#C5A059]/70 dark:via-[#D4AF37]/35 dark:to-[#D4AF37]/60" />
    </div>
  );
}
