import { ArrowRight } from 'lucide-react';
import type { DuaCategory } from '../types/dua';

interface CategoryVisualProps {
  categoryId: string;
}

export function CategoryTopicIllustration({ categoryId }: CategoryVisualProps) {
  switch (categoryId) {
    case 'morning-evening':
      return (
        <svg
          viewBox="0 0 120 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Pointed Islamic arch framing rising sun */}
          <path
            d="M16 64V34C16 20 38 11 60 6C82 11 104 20 104 34V64"
            stroke="currentColor"
            strokeWidth="1.25"
            className="text-[#C5A059] dark:text-[#D4AF37]"
          />
          {/* Sun rays */}
          <g stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" className="text-[#C5A059]/75 dark:text-[#D4AF37]/75">
            <line x1="60" y1="22" x2="60" y2="15" />
            <line x1="45" y1="27" x2="40" y2="21" />
            <line x1="75" y1="27" x2="80" y2="21" />
            <line x1="36" y1="39" x2="29" y2="37" />
            <line x1="84" y1="39" x2="91" y2="37" />
          </g>
          {/* Rising sun */}
          <path
            d="M42 52C42 42.06 50.06 34 60 34C69.94 34 78 42.06 78 52"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.4"
            className="text-[#064E3B] dark:text-[#D4AF37]"
          />
          {/* Horizon lines */}
          <line x1="22" y1="52" x2="98" y2="52" stroke="currentColor" strokeWidth="1.2" className="text-[#064E3B]/70 dark:text-[#D4AF37]/70" />
          <line x1="32" y1="58" x2="88" y2="58" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.45" className="text-[#064E3B] dark:text-[#D4AF37]" />
        </svg>
      );

    case 'forgiveness-tawbah':
      return (
        <svg
          viewBox="0 0 120 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Soft lantern glow halo */}
          <circle
            cx="60"
            cy="39"
            r="22"
            fill="currentColor"
            fillOpacity="0.1"
            className="text-[#C5A059] dark:text-[#D4AF37]"
          />
          {/* Chain & suspension */}
          <line x1="60" y1="4" x2="60" y2="14" stroke="currentColor" strokeWidth="1.2" className="text-[#C5A059] dark:text-[#D4AF37]" />
          <circle cx="60" cy="16" r="2.2" stroke="currentColor" strokeWidth="1.2" className="text-[#C5A059] dark:text-[#D4AF37]" />
          {/* Lantern dome & body */}
          <path
            d="M52 24C52 19.8 55.6 18 60 18C64.4 18 68 19.8 68 24H52Z"
            stroke="currentColor"
            strokeWidth="1.3"
            fill="currentColor"
            fillOpacity="0.14"
            className="text-[#064E3B] dark:text-[#D4AF37]"
          />
          <path
            d="M50 24H70L73 48L66 56H54L47 48L50 24Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
            className="text-[#064E3B] dark:text-[#D4AF37]"
          />
          {/* Inner arch window & flame */}
          <path
            d="M55 48V34C55 30.8 57.5 29 60 27.6C62.5 29 65 30.8 65 34V48"
            stroke="currentColor"
            strokeWidth="1"
            className="text-[#C5A059] dark:text-[#F6E2A5]"
          />
          <path
            d="M60 35C61.8 37.5 62.5 39.4 62.5 41C62.5 42.5 61.4 43.7 60 43.7C58.6 43.7 57.5 42.5 57.5 41C57.5 39.4 58.2 37.5 60 35Z"
            fill="currentColor"
            className="text-[#C5A059] dark:text-[#F6E2A5]"
          />
          {/* Delicate stars */}
          <path d="M31 24L32.2 27.3L35.5 28.5L32.2 29.7L31 33L29.8 29.7L26.5 28.5L29.8 27.3L31 24Z" fill="currentColor" className="text-[#C5A059]/75 dark:text-[#D4AF37]/75" />
          <path d="M89 20L89.9 22.4L92.3 23.3L89.9 24.2L89 26.6L88.1 24.2L85.7 23.3L88.1 22.4L89 20Z" fill="currentColor" className="text-[#C5A059]/75 dark:text-[#D4AF37]/75" />
          <line x1="53" y1="60" x2="67" y2="60" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" className="text-[#064E3B]/60 dark:text-[#D4AF37]/60" />
        </svg>
      );

    case 'waking-sleeping':
      return (
        <svg
          viewBox="0 0 120 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Tranquil night arch */}
          <path
            d="M22 62V33C22 20.5 40 12 60 8C80 12 98 20.5 98 33V62"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeDasharray="3 3"
            className="text-[#C5A059]/65 dark:text-[#D4AF37]/55"
          />
          {/* Crescent Moon */}
          <path
            d="M68 48.2C64.4 49.9 60.2 50.4 56 49.4C46.9 47.2 41.3 38.1 43.5 29C44.9 23.1 49.3 18.5 54.8 16.7C51.6 20.1 50.1 24.9 51.2 29.8C52.9 37.8 60.1 43.7 68 48.2Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
            className="text-[#064E3B] dark:text-[#D4AF37]"
          />
          {/* Night stars */}
          <path d="M74 21L75.4 24.8L79.2 26.2L75.4 27.6L74 31.4L72.6 27.6L68.8 26.2L72.6 24.8L74 21Z" fill="currentColor" className="text-[#C5A059] dark:text-[#F6E2A5]" />
          <path d="M84 35L84.9 37.4L87.3 38.3L84.9 39.2L84 41.6L83.1 39.2L80.7 38.3L83.1 37.4L84 35Z" fill="currentColor" className="text-[#C5A059]/80 dark:text-[#D4AF37]/80" />
          <circle cx="36" cy="24" r="1.4" fill="currentColor" className="text-[#C5A059]/70 dark:text-[#D4AF37]/70" />
          {/* Serene cloud line */}
          <path
            d="M28 57H92"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            className="text-[#064E3B]/45 dark:text-[#D4AF37]/45"
          />
        </svg>
      );

    case 'masjid-namaz':
      return (
        <svg
          viewBox="0 0 120 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Central Masjid Dome */}
          <path
            d="M36 42C36 29 47 21 60 14C73 21 84 29 84 42"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.4"
            className="text-[#064E3B] dark:text-[#D4AF37]"
          />
          {/* Finial spire */}
          <line x1="60" y1="8" x2="60" y2="14" stroke="currentColor" strokeWidth="1.3" className="text-[#C5A059] dark:text-[#F6E2A5]" />
          <circle cx="60" cy="7.5" r="1.8" stroke="currentColor" strokeWidth="1.1" className="text-[#C5A059] dark:text-[#F6E2A5]" />
          {/* Left & Right Minarets */}
          <path d="M22 60V28L25 22L28 28V60" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" className="text-[#C5A059] dark:text-[#D4AF37]" />
          <path d="M92 60V28L95 22L98 28V60" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" className="text-[#C5A059] dark:text-[#D4AF37]" />
          {/* Sanctuary Facade & Mihrab Door */}
          <rect x="32" y="42" width="56" height="18" stroke="currentColor" strokeWidth="1.3" className="text-[#064E3B] dark:text-[#D4AF37]" />
          <path
            d="M52 60V50.5C52 47.4 55.8 45.5 60 44C64.2 45.5 68 47.4 68 50.5V60"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.25"
            className="text-[#064E3B] dark:text-[#F6E2A5]"
          />
          {/* Side arched windows */}
          <path d="M39 56V51C39 49.4 40.6 48.2 42 47.6C43.4 48.2 45 49.4 45 51V56" stroke="currentColor" strokeWidth="1" className="text-[#C5A059] dark:text-[#D4AF37]" />
          <path d="M75 56V51C75 49.4 76.6 48.2 78 47.6C79.4 48.2 81 49.4 81 51V56" stroke="currentColor" strokeWidth="1" className="text-[#C5A059] dark:text-[#D4AF37]" />
          <line x1="16" y1="60" x2="104" y2="60" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" className="text-[#064E3B]/60 dark:text-[#D4AF37]/60" />
        </svg>
      );

    case 'protection-peace':
      return (
        <svg
          viewBox="0 0 120 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Outer protective 8-point Rub el Hizb shield */}
          <rect
            x="41"
            y="17"
            width="38"
            height="38"
            rx="2"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="1.3"
            className="text-[#064E3B] dark:text-[#D4AF37]"
          />
          <rect
            x="41"
            y="17"
            width="38"
            height="38"
            rx="2"
            transform="rotate(45 60 36)"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="1.3"
            className="text-[#C5A059] dark:text-[#D4AF37]"
          />
          {/* Inner shield silhouette */}
          <path
            d="M60 21L71 25.5V35.2C71 42.5 66.2 48.4 60 51C53.8 48.4 49 42.5 49 35.2V25.5L60 21Z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
            className="text-[#064E3B] dark:text-[#F6E2A5]"
          />
          {/* Peaceful center jewel */}
          <circle cx="60" cy="35.5" r="4" stroke="currentColor" strokeWidth="1.2" className="text-[#C5A059] dark:text-[#D4AF37]" />
          <circle cx="60" cy="35.5" r="1.4" fill="currentColor" className="text-[#064E3B] dark:text-[#F6E2A5]" />
          {/* Gentle side calm arcs */}
          <path d="M26 30C23 33.5 23 38.5 26 42" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" className="text-[#C5A059]/60 dark:text-[#D4AF37]/55" />
          <path d="M94 30C97 33.5 97 38.5 94 42" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" className="text-[#C5A059]/60 dark:text-[#D4AF37]/55" />
        </svg>
      );

    case 'travel':
      return (
        <svg
          viewBox="0 0 120 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Compass outer ring */}
          <circle
            cx="60"
            cy="34"
            r="22"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.3"
            className="text-[#064E3B] dark:text-[#D4AF37]"
          />
          <circle
            cx="60"
            cy="34"
            r="17"
            stroke="currentColor"
            strokeWidth="0.85"
            strokeDasharray="2 3"
            className="text-[#C5A059] dark:text-[#D4AF37]/75"
          />
          {/* Compass 4-point star needle */}
          <path
            d="M60 16L64 30L78 34L64 38L60 52L56 38L42 34L56 30L60 16Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
            className="text-[#064E3B] dark:text-[#F6E2A5]"
          />
          <circle cx="60" cy="34" r="2.5" fill="currentColor" className="text-[#C5A059] dark:text-[#D4AF37]" />
          {/* Winding horizon journey path */}
          <path
            d="M18 61C34 55 46 63 60 60C74 57 86 64 102 58"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            className="text-[#C5A059] dark:text-[#D4AF37]"
          />
        </svg>
      );

    case 'eating-home':
      return (
        <svg
          viewBox="0 0 120 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Home arch roof & shelter */}
          <path
            d="M24 34L60 10L96 34"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#064E3B] dark:text-[#D4AF37]"
          />
          <path
            d="M32 30V59H88V30"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
            className="text-[#C5A059] dark:text-[#D4AF37]/80"
          />
          {/* Hospitable bowl & warm steam */}
          <path
            d="M44 45H76C76 52.2 68.8 56 60 56C51.2 56 44 52.2 44 45Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
            className="text-[#064E3B] dark:text-[#F6E2A5]"
          />
          <path d="M53 39C53 36.5 55 35.5 55 33" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" className="text-[#C5A059] dark:text-[#D4AF37]" />
          <path d="M60 39C60 36 62 34.8 62 31.8" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" className="text-[#C5A059] dark:text-[#D4AF37]" />
          <path d="M67 39C67 36.5 69 35.5 69 33" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" className="text-[#C5A059] dark:text-[#D4AF37]" />
        </svg>
      );

    case 'parents-rabbana':
    default:
      return (
        <svg
          viewBox="0 0 120 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Open Noble Qur'an / Rehal & flourishing leaves */}
          <path
            d="M60 54V26"
            stroke="currentColor"
            strokeWidth="1.3"
            className="text-[#C5A059] dark:text-[#D4AF37]"
          />
          {/* Left & Right open pages */}
          <path
            d="M60 28C51 23 39 22 30 25V51C39 48 51 49 60 54"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
            className="text-[#064E3B] dark:text-[#D4AF37]"
          />
          <path
            d="M60 28C69 23 81 22 90 25V51C81 48 69 49 60 54"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
            className="text-[#064E3B] dark:text-[#D4AF37]"
          />
          {/* Subtle text lines inside pages */}
          <line x1="36" y1="33" x2="53" y2="35" stroke="currentColor" strokeWidth="1" strokeLinecap="round" className="text-[#C5A059]/80 dark:text-[#F6E2A5]/70" />
          <line x1="36" y1="40" x2="53" y2="42" stroke="currentColor" strokeWidth="1" strokeLinecap="round" className="text-[#C5A059]/60 dark:text-[#F6E2A5]/50" />
          <line x1="84" y1="33" x2="67" y2="35" stroke="currentColor" strokeWidth="1" strokeLinecap="round" className="text-[#C5A059]/80 dark:text-[#F6E2A5]/70" />
          <line x1="84" y1="40" x2="67" y2="42" stroke="currentColor" strokeWidth="1" strokeLinecap="round" className="text-[#C5A059]/60 dark:text-[#F6E2A5]/50" />
          {/* Gentle olive/mercy blossom rising above */}
          <path
            d="M60 11L61.8 16L66.8 17.8L61.8 19.6L60 24.6L58.2 19.6L53.2 17.8L58.2 16L60 11Z"
            fill="currentColor"
            className="text-[#C5A059] dark:text-[#F6E2A5]"
          />
          {/* Book stand base */}
          <path d="M44 61L60 54L76 61" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="text-[#064E3B]/70 dark:text-[#D4AF37]/70" />
        </svg>
      );
  }
}

interface CategoryGridProps {
  categories: DuaCategory[];
  duaCounts?: Record<string, number>;
  onSelectCategory: (categoryId: string) => void;
}

export function CategoryGrid({
  categories,
  duaCounts = {},
  onSelectCategory,
}: CategoryGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category, index) => {
        const count = duaCounts[category.id] ?? 0;
        const countLabel =
          count > 0 ? `${count} ${count === 1 ? 'Dua' : 'Duas'}` : 'Authentic Chapter';

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelectCategory(category.id)}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E7E0D3] bg-[#FFFFFF] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059] hover:shadow-[0_10px_28px_rgba(6,78,59,0.07)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:border-[#20332E] dark:bg-[#121D1A] dark:hover:border-[#D4AF37]/70 dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.34)] cursor-pointer"
          >
            {/* Topic-related custom inline SVG header panel */}
            <div className="relative flex h-28 w-full items-center justify-center border-b border-[#EFEAE0] bg-[#FAF8F5]/85 px-6 py-3 transition-colors duration-200 group-hover:bg-[#F3EFE8]/90 dark:border-[#1E2F2A] dark:bg-[#0E1815] dark:group-hover:bg-[#14221E]">
              <div className="h-[72px] w-[120px] transition-transform duration-200 group-hover:scale-[1.04]">
                <CategoryTopicIllustration categoryId={category.id} />
              </div>
            </div>

            {/* Card body with trilingual chapter titles & unboxed metadata */}
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#8A6728] dark:text-[#D4AF37]">
                <span className="font-mono tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="tabular-nums text-[#5C6661] dark:text-[#96A69F]">
                  {countLabel}
                </span>
              </div>

              <h3 className="mt-2.5 text-[15px] font-semibold leading-snug text-[#121D18] transition-colors group-hover:text-[#064E3B] dark:text-[#F5F2EB] dark:group-hover:text-[#D4AF37]">
                {category.titleEn}
              </h3>

              {/* Urdu Nastaliq Title (generous line-height >= 2.3) */}
              <p
                dir="rtl"
                lang="ur"
                className="font-urdu mt-1 text-right text-sm text-[#39453F] dark:text-[#C5D1CB]"
              >
                {category.titleUr}
              </p>

              {/* Gujarati-Script Title */}
              <p
                dir="ltr"
                lang="gu"
                className="font-gujarati mt-0.5 text-left text-xs text-[#636F69] dark:text-[#8E9E97]"
              >
                {category.titleGu}
              </p>

              {/* Subtle footer action cue */}
              <div className="mt-auto flex items-center justify-between border-t border-[#EFEAE0] pt-3.5 text-xs font-medium text-[#064E3B] dark:border-[#1E2F2A] dark:text-[#D4AF37]">
                <span>Open chapter</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
