import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Bookmark, BookOpen } from 'lucide-react';
import type { Dua } from '../types/dua';
import { CopyToast, DuaCardActions } from './DuaActions';
import { GeometricHeroBackdrop, OrnamentalDivider } from './GeometricPattern';

interface HeroSectionProps {
  duaOfTheDay: Dua;
  categoryLabel?: string;
  isBookmarked: boolean;
  onToggleBookmark: (duaId: string) => void;
  onExploreCategories: () => void;
  onOpenCategory: (categoryId: string) => void;
}

function formatTodayLabel(): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    }).format(new Date());
  } catch {
    return 'Daily Selection';
  }
}

export function HeroSection({
  duaOfTheDay,
  categoryLabel,
  isBookmarked,
  onToggleBookmark,
  onExploreCategories,
  onOpenCategory,
}: HeroSectionProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const todayLabel = formatTodayLabel();

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      timerRef.current = null;
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-[#E7E0D3] dark:border-[#20332E]">
      <GeometricHeroBackdrop />

      <div className="relative mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Top Editorial Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-xl sm:text-2xl text-[#064E3B] dark:text-[#D4AF37] tracking-normal"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>

          <h1 className="headline-balance mt-3.5 text-[1.75rem] leading-[1.2] font-semibold tracking-tight text-[#121D18] sm:mt-4 sm:text-4xl lg:text-[2.85rem] lg:leading-[1.16] dark:text-[#F5F2EB]">
            A Tranquil Sanctuary of Authentic Masnoon Duas
          </h1>

          <p className="mx-auto mt-3.5 max-w-2xl text-[15px] leading-relaxed text-[#4F5A54] sm:mt-4 sm:text-base dark:text-[#A9B6B0] dark:tracking-[0.01em]">
            Verified supplications from the Noble Qur&apos;an and Hisnul Muslim — thoughtfully set in full Arabic diacritics, generous Nastaliq Urdu, and heartfelt Gujarati script for serene daily remembrance.
          </p>

          {/* Unboxed Editorial Metadata Line */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#7A6336] sm:mt-5 dark:text-[#C9B37E]">
            <span>Noble Qur&apos;an &amp; Sahih Sunnah</span>
            <span aria-hidden="true">·</span>
            <span>Arabic, Urdu &amp; Gujarati Script</span>
            <span aria-hidden="true">·</span>
            <span>100% Offline Ready</span>
          </div>

          {/* Primary Action */}
          <div className="mt-6 flex items-center justify-center sm:mt-7">
            <button
              type="button"
              onClick={onExploreCategories}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-6 py-2.5 text-sm font-medium text-[#FAF8F5] transition-all duration-150 hover:bg-[#043B2C] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] dark:bg-[#D4AF37] dark:text-[#0B1311] dark:hover:bg-[#E0BE52] dark:focus-visible:ring-offset-[#0B1311] whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Browse Dua Categories</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Daily Auto-Rotating Dua of the Day Container */}
        <div className="mx-auto mt-9 max-w-3xl sm:mt-12">
          <article
            aria-labelledby="dua-of-the-day-heading"
            className="relative rounded-2xl border border-[#E7E0D3] bg-[#FFFFFF] p-5 shadow-[0_8px_30px_rgba(6,78,59,0.04)] sm:p-8 md:p-10 dark:border-[#20332E] dark:bg-[#121D1A] dark:shadow-[0_12px_36px_rgba(0,0,0,0.28)]"
          >
            {/* Subtle corner arch accent SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 64 64"
              fill="none"
              className="pointer-events-none absolute top-3 left-3 h-6 w-6 sm:h-7 sm:w-7 text-[#C5A059]/40 dark:text-[#D4AF37]/30"
            >
              <path d="M2 24V2H24" stroke="currentColor" strokeWidth="1.25" />
              <path d="M8 18V8H18" stroke="currentColor" strokeWidth="0.75" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 64 64"
              fill="none"
              className="pointer-events-none absolute top-3 right-3 h-6 w-6 sm:h-7 sm:w-7 text-[#C5A059]/40 dark:text-[#D4AF37]/30"
            >
              <path d="M62 24V2H40" stroke="currentColor" strokeWidth="1.25" />
              <path d="M56 18V8H46" stroke="currentColor" strokeWidth="0.75" />
            </svg>

            {/* Unboxed header strip + Bookmark toggle */}
            <div className="flex items-center justify-between gap-3 text-xs font-medium text-[#8A6728] dark:text-[#D4AF37]">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span id="dua-of-the-day-heading">Dua of the Day</span>
                <span aria-hidden="true" className="text-[#C5A059]/70">
                  ·
                </span>
                <span className="text-[#5C6661] dark:text-[#96A69F]">
                  {todayLabel}
                </span>
                {categoryLabel && (
                  <>
                    <span aria-hidden="true" className="text-[#C5A059]/70">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenCategory(duaOfTheDay.categoryId)}
                      className="text-[#064E3B] underline-offset-4 hover:underline dark:text-[#D4AF37] cursor-pointer"
                    >
                      {categoryLabel}
                    </button>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => onToggleBookmark(duaOfTheDay.id)}
                aria-pressed={isBookmarked}
                aria-label={
                  isBookmarked
                    ? `Remove ${duaOfTheDay.titleEn} from bookmarks`
                    : `Save ${duaOfTheDay.titleEn} to bookmarks`
                }
                title={isBookmarked ? 'Saved in Bookmarks' : 'Save to Bookmarks'}
                className={`-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:focus-visible:ring-[#D4AF37] cursor-pointer ${
                  isBookmarked
                    ? 'border-[#064E3B]/30 bg-[#ECF5F2] text-[#064E3B] dark:border-[#D4AF37]/45 dark:bg-[#172C25] dark:text-[#D4AF37]'
                    : 'border-transparent text-[#636F69] hover:border-[#E7E0D3] hover:bg-[#FAF8F5] hover:text-[#064E3B] dark:text-[#8E9E97] dark:hover:border-[#20332E] dark:hover:bg-[#0E1815] dark:hover:text-[#D4AF37]'
                }`}
              >
                <Bookmark
                  className="h-[18px] w-[18px]"
                  fill={isBookmarked ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
            </div>

            <h2 className="mt-1.5 text-lg font-semibold leading-snug text-[#121D18] sm:text-xl dark:text-[#F5F2EB]">
              {duaOfTheDay.titleEn}
            </h2>

            <OrnamentalDivider className="my-5 sm:my-6" />

            {/* 1. Arabic Script with Full Harakat */}
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-right text-[1.6rem] sm:text-[2.05rem] text-[#064E3B] dark:text-[#F5EFE0]"
            >
              {duaOfTheDay.arabic}
            </p>

            {/* Hairline Separator */}
            <div
              className="my-5 h-px bg-[#EFEAE0] dark:bg-[#1E2F2A]"
              aria-hidden="true"
            />

            {/* 2. Urdu Nastaliq Translation (Generous line-height >= 2.6, zero clipping) */}
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#6C7670] dark:text-[#8E9E97]">
                Urdu Translation
              </p>
              <p
                dir="rtl"
                lang="ur"
                className="font-urdu text-right text-[1.0625rem] sm:text-[1.2rem] text-[#1E2622] dark:text-[#E5E2D9]"
              >
                {duaOfTheDay.urdu}
              </p>
            </div>

            {/* Hairline Separator */}
            <div
              className="my-5 h-px bg-[#EFEAE0] dark:bg-[#1E2F2A]"
              aria-hidden="true"
            />

            {/* 3. Gujarati-Script Urdu/Hindustani Translation */}
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#6C7670] dark:text-[#8E9E97]">
                Gujarati Script
              </p>
              <p
                dir="ltr"
                lang="gu"
                className="font-gujarati text-left text-[15px] sm:text-base text-[#27312C] dark:text-[#D9DDD9]"
              >
                {duaOfTheDay.gujaratiScript}
              </p>
            </div>

            {/* Reference & Authentic Note */}
            <div className="mt-6 border-t border-[#EFEAE0] pt-4 text-xs text-[#5B6660] dark:border-[#1E2F2A] dark:text-[#96A69F]">
              <p className="font-semibold text-[#064E3B] dark:text-[#D4AF37]">
                {duaOfTheDay.reference}
              </p>
              {duaOfTheDay.virtue && (
                <p className="mt-1.5 leading-relaxed">{duaOfTheDay.virtue}</p>
              )}
            </div>

            {/* Tasbih (if repeatCount > 1), Copy & Share Actions */}
            <DuaCardActions dua={duaOfTheDay} onCopied={showToast} />
          </article>
        </div>
      </div>

      <CopyToast message={toastMessage} />
    </section>
  );
}
