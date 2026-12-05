import { useCallback, useEffect, useRef, useState } from 'react';
import { Bookmark, Eye, EyeOff, Type } from 'lucide-react';
import {
  ARABIC_FONT_SIZE_OPTIONS,
  getArabicSizeClass,
  type ReaderSettings,
} from '../hooks/useReaderSettings';
import type { ArabicFontSize, Dua } from '../types/dua';
import { CopyToast, DuaCardActions } from './DuaActions';
import { OrnamentalDivider } from './GeometricPattern';

interface ReaderControlsBarProps {
  settings: ReaderSettings;
  onChangeArabicSize: (size: ArabicFontSize) => void;
  onToggleUrdu: () => void;
  onToggleGujarati: () => void;
}

export function ReaderControlsBar({
  settings,
  onChangeArabicSize,
  onToggleUrdu,
  onToggleGujarati,
}: ReaderControlsBarProps) {
  return (
    <div
      role="region"
      aria-label="Reading display controls"
      className="flex flex-col gap-3 rounded-2xl border border-[#E7E0D3] bg-[#FFFFFF] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#20332E] dark:bg-[#121D1A]"
    >
      {/* Arabic Font Size Segmented Control (S / M / L / XL) */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525D57] whitespace-nowrap dark:text-[#A3B0AA]">
          <Type className="h-3.5 w-3.5 text-[#8A6728] dark:text-[#D4AF37]" aria-hidden="true" />
          <span>Arabic Size</span>
        </span>
        <div
          role="group"
          aria-label="Arabic font size"
          className="inline-flex items-center gap-1 rounded-xl border border-[#EFEAE0] bg-[#FAF8F5] p-1 dark:border-[#1E2F2A] dark:bg-[#0E1815]"
        >
          {ARABIC_FONT_SIZE_OPTIONS.map((opt) => {
            const isActive = settings.arabicFontSize === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeArabicSize(opt.id)}
                aria-pressed={isActive}
                aria-label={opt.label}
                className={`min-h-[44px] min-w-[44px] rounded-lg px-2.5 text-xs font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:focus-visible:ring-[#D4AF37] whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#064E3B] text-[#FAF8F5] dark:bg-[#D4AF37] dark:text-[#0B1311]'
                    : 'text-[#4F5A54] hover:text-[#064E3B] dark:text-[#9AA9A2] dark:hover:text-[#F2EFE9]'
                }`}
              >
                {opt.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Translation Visibility Toggles */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onToggleUrdu}
          aria-pressed={settings.showUrdu}
          className={`inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:focus-visible:ring-[#D4AF37] whitespace-nowrap cursor-pointer ${
            settings.showUrdu
              ? 'border-[#064E3B]/35 bg-[#ECF5F2] text-[#064E3B] dark:border-[#D4AF37]/45 dark:bg-[#172C25] dark:text-[#F6E2A5]'
              : 'border-[#E7E0D3] bg-[#FAF8F5] text-[#636F69] hover:border-[#C5A059] dark:border-[#20332E] dark:bg-[#0E1815] dark:text-[#8E9E97]'
          }`}
        >
          {settings.showUrdu ? (
            <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>Urdu: {settings.showUrdu ? 'On' : 'Off'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleGujarati}
          aria-pressed={settings.showGujarati}
          className={`inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:focus-visible:ring-[#D4AF37] whitespace-nowrap cursor-pointer ${
            settings.showGujarati
              ? 'border-[#064E3B]/35 bg-[#ECF5F2] text-[#064E3B] dark:border-[#D4AF37]/45 dark:bg-[#172C25] dark:text-[#F6E2A5]'
              : 'border-[#E7E0D3] bg-[#FAF8F5] text-[#636F69] hover:border-[#C5A059] dark:border-[#20332E] dark:bg-[#0E1815] dark:text-[#8E9E97]'
          }`}
        >
          {settings.showGujarati ? (
            <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>Gujarati: {settings.showGujarati ? 'On' : 'Off'}</span>
        </button>
      </div>
    </div>
  );
}

interface DuaCardProps {
  dua: Dua;
  index: number;
  settings: ReaderSettings;
  categoryLabel?: string;
  isBookmarked?: boolean;
  onToggleBookmark?: (duaId: string) => void;
  onCopied: (message: string) => void;
}

export function DuaCard({
  dua,
  index,
  settings,
  categoryLabel,
  isBookmarked = false,
  onToggleBookmark,
  onCopied,
}: DuaCardProps) {
  const arabicSizeClass = getArabicSizeClass(settings.arabicFontSize);

  return (
    <article className="relative rounded-2xl border border-[#E7E0D3] bg-[#FFFFFF] p-5 sm:p-8 md:p-10 transition-colors duration-150 dark:border-[#20332E] dark:bg-[#121D1A]">
      {/* Unboxed top metadata line + Bookmark toggle */}
      <div className="flex items-center justify-between gap-3 text-xs font-medium text-[#8A6728] dark:text-[#D4AF37]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-mono tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
          {categoryLabel && (
            <>
              <span aria-hidden="true" className="text-[#C5A059]/70">
                ·
              </span>
              <span className="text-[#5C6661] dark:text-[#96A69F]">
                {categoryLabel}
              </span>
            </>
          )}
          <span aria-hidden="true" className="text-[#C5A059]/70">
            ·
          </span>
          <span className="tabular-nums text-[#5C6661] dark:text-[#96A69F]">
            {dua.repeatCount > 1
              ? `Sunnah repeat: ${dua.repeatCount}×`
              : 'Recite once'}
          </span>
        </div>

        {onToggleBookmark && (
          <button
            type="button"
            onClick={() => onToggleBookmark(dua.id)}
            aria-pressed={isBookmarked}
            aria-label={
              isBookmarked
                ? `Remove ${dua.titleEn} from bookmarks`
                : `Save ${dua.titleEn} to bookmarks`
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
        )}
      </div>

      {/* Trilingual Title Header */}
      <div className="mt-2.5">
        <h2 className="text-lg font-semibold leading-snug text-[#121D18] sm:text-xl dark:text-[#F5F2EB]">
          {dua.titleEn}
        </h2>
        <div className="mt-1 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          {settings.showGujarati && (
            <p
              dir="ltr"
              lang="gu"
              className="font-gujarati text-left text-xs text-[#636F69] dark:text-[#8E9E97]"
            >
              {dua.titleGu}
            </p>
          )}
          {settings.showUrdu && (
            <p
              dir="rtl"
              lang="ur"
              className="font-urdu text-right text-sm text-[#4A5650] sm:ml-auto dark:text-[#A9B6B0]"
            >
              {dua.titleUr}
            </p>
          )}
        </div>
      </div>

      <OrnamentalDivider className="my-5 sm:my-6" />

      {/* 1. Arabic Script with Full Harakat (Dynamic S/M/L/XL Sizing) */}
      <p
        dir="rtl"
        lang="ar"
        className={`font-arabic text-right ${arabicSizeClass} text-[#064E3B] dark:text-[#F5EFE0]`}
      >
        {dua.arabic}
      </p>

      {/* 2. Nastaliq Urdu Translation (Generous line-height >= 2.3) */}
      {settings.showUrdu && (
        <>
          <div
            className="my-6 h-px bg-[#EFEAE0] dark:bg-[#1E2F2A]"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#6C7670] dark:text-[#8E9E97]">
              Urdu Translation
            </p>
            <p
              dir="rtl"
              lang="ur"
              className="font-urdu text-right text-lg sm:text-[1.2rem] text-[#1E2622] dark:text-[#E5E2D9]"
            >
              {dua.urdu}
            </p>
          </div>
        </>
      )}

      {/* 3. Gujarati-Script Urdu/Hindustani Translation */}
      {settings.showGujarati && (
        <>
          <div
            className="my-6 h-px bg-[#EFEAE0] dark:bg-[#1E2F2A]"
            aria-hidden="true"
          />
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#6C7670] dark:text-[#8E9E97]">
              Gujarati Script
            </p>
            <p
              dir="ltr"
              lang="gu"
              className="font-gujarati text-left text-[15px] sm:text-base text-[#27312C] dark:text-[#D9DDD9]"
            >
              {dua.gujaratiScript}
            </p>
          </div>
        </>
      )}

      {/* Reference & Authentic Virtue Note */}
      <div className="mt-6 border-t border-[#EFEAE0] pt-4 text-xs text-[#5B6660] dark:border-[#1E2F2A] dark:text-[#96A69F]">
        <p className="font-semibold text-[#064E3B] dark:text-[#D4AF37]">
          {dua.reference}
        </p>
        {dua.virtue && (
          <p className="mt-1.5 leading-relaxed">{dua.virtue}</p>
        )}
      </div>

      {/* Interactive Tasbih Counter, Copy & Share Engine */}
      <DuaCardActions dua={dua} onCopied={onCopied} />
    </article>
  );
}

interface DuaReaderProps {
  duas: Dua[];
  settings: ReaderSettings;
  onChangeArabicSize: (size: ArabicFontSize) => void;
  onToggleUrdu: () => void;
  onToggleGujarati: () => void;
  getCategoryLabel?: (categoryId: string) => string | undefined;
  isBookmarked?: (duaId: string) => boolean;
  onToggleBookmark?: (duaId: string) => void;
}

export function DuaReader({
  duas,
  settings,
  onChangeArabicSize,
  onToggleUrdu,
  onToggleGujarati,
  getCategoryLabel,
  isBookmarked,
  onToggleBookmark,
}: DuaReaderProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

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
    <div className="space-y-6">
      <ReaderControlsBar
        settings={settings}
        onChangeArabicSize={onChangeArabicSize}
        onToggleUrdu={onToggleUrdu}
        onToggleGujarati={onToggleGujarati}
      />

      <div className="space-y-6">
        {duas.map((dua, idx) => (
          <DuaCard
            key={dua.id}
            dua={dua}
            index={idx}
            settings={settings}
            categoryLabel={getCategoryLabel?.(dua.categoryId)}
            isBookmarked={isBookmarked?.(dua.id)}
            onToggleBookmark={onToggleBookmark}
            onCopied={showToast}
          />
        ))}
      </div>

      <CopyToast message={toastMessage} />
    </div>
  );
}
