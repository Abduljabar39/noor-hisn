interface BrandLogoProps {
  onClick?: () => void;
}

export function BrandLogo({ onClick }: BrandLogoProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:focus-visible:ring-[#D4AF37] rounded-lg py-1 pr-1 transition-opacity duration-150 hover:opacity-90 cursor-pointer"
      aria-label="Noor Hisn — Return to Home"
    >
      <span
        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#064E3B] text-[#FAF8F5] dark:bg-[#142922] dark:text-[#D4AF37] ring-1 ring-[#C5A059]/45 dark:ring-[#D4AF37]/40 transition-transform duration-200 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
        >
          {/* Pointed Islamic Mihrab Arch */}
          <path
            d="M7.5 30V17.2C7.5 11.4 13.1 7.6 18 4.8C22.9 7.6 28.5 11.4 28.5 17.2V30"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#C5A059] dark:text-[#D4AF37]"
          />
          {/* Inner Arch Hairline */}
          <path
            d="M10.5 30V18C10.5 13.7 14.4 10.9 18 8.7C21.6 10.9 25.5 13.7 25.5 18V30"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
          {/* Subtle Crescent Moon */}
          <path
            d="M20.9 22.8C19.9 23.3 18.8 23.5 17.6 23.3C15.1 22.9 13.3 20.6 13.7 18.1C14 16.2 15.4 14.8 17.2 14.4C16.2 15.4 15.8 16.8 16 18.3C16.4 20.6 18.5 22.3 20.9 22.8Z"
            fill="currentColor"
            className="text-[#FAF8F5] dark:text-[#F6E2A5]"
          />
          {/* Tiny 4-point Star */}
          <path
            d="M21.4 14.4L21.9 15.7L23.2 16.2L21.9 16.7L21.4 18L20.9 16.7L19.6 16.2L20.9 15.7L21.4 14.4Z"
            fill="currentColor"
            className="text-[#C5A059] dark:text-[#D4AF37]"
          />
        </svg>
      </span>
      <span className="text-[1.125rem] font-semibold tracking-tight text-[#064E3B] dark:text-[#F2EFE9]">
        Noor <span className="text-[#8A6728] dark:text-[#D4AF37]">Hisn</span>
      </span>
    </button>
  );
}
