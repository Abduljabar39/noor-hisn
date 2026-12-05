import { useEffect, useState } from 'react';
import { Check, Copy, RotateCcw, Share2 } from 'lucide-react';
import type { Dua } from '../types/dua';

const TASBIH_STORAGE_KEY = 'noor-hisn-tasbih-progress';

function loadTasbihCount(duaId: string): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(TASBIH_STORAGE_KEY);
    if (!raw) return 0;
    const map = JSON.parse(raw) as Record<string, number>;
    const val = map[duaId];
    return typeof val === 'number' && val >= 0 ? val : 0;
  } catch {
    return 0;
  }
}

function saveTasbihCount(duaId: string, count: number): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(TASBIH_STORAGE_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    if (count <= 0) {
      delete map[duaId];
    } else {
      map[duaId] = count;
    }
    window.localStorage.setItem(TASBIH_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage access errors
  }
}

export function formatDuaShareText(dua: Dua): string {
  return [
    dua.titleEn,
    '',
    dua.arabic,
    '',
    `Urdu:\n${dua.urdu}`,
    '',
    `Gujarati:\n${dua.gujaratiScript}`,
    '',
    `Reference: ${dua.reference}`,
    '— Shared via Noor Hisn',
  ].join('\n');
}

async function copyTextReliably(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

interface TasbihCounterProps {
  duaId: string;
  target: number;
}

export function TasbihCounter({ duaId, target }: TasbihCounterProps) {
  const [count, setCount] = useState<number>(() =>
    Math.min(loadTasbihCount(duaId), target)
  );

  useEffect(() => {
    setCount(Math.min(loadTasbihCount(duaId), target));
  }, [duaId, target]);

  const isCompleted = count >= target;
  const progress = target > 0 ? Math.min(count / target, 1) : 0;

  const radius = 23;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const handleTap = () => {
    const next = isCompleted ? target : count + 1;
    setCount(next);
    saveTasbihCount(duaId, next);
  };

  const handleReset = () => {
    setCount(0);
    saveTasbihCount(duaId, 0);
  };

  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={handleTap}
        aria-label={
          isCompleted
            ? `Completed ${target} of ${target} recitations`
            : `Tap to count recitation: ${count} of ${target}`
        }
        className={`group relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition-transform duration-150 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:focus-visible:ring-[#D4AF37] cursor-pointer ${
          isCompleted
            ? 'bg-[#064E3B] text-[#FAF8F5] dark:bg-[#D4AF37] dark:text-[#0B1311]'
            : 'bg-[#FAF8F5] text-[#064E3B] hover:bg-[#F3EFE8] dark:bg-[#0E1815] dark:text-[#F5EFE0] dark:hover:bg-[#172622]'
        }`}
      >
        <svg
          viewBox="0 0 56 56"
          className="pointer-events-none absolute inset-0 h-14 w-14 -rotate-90"
          aria-hidden="true"
        >
          {/* Track ring */}
          <circle
            cx="28"
            cy="28"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className={
              isCompleted
                ? 'opacity-25'
                : 'text-[#E7E0D3] dark:text-[#243832]'
            }
          />
          {/* Progress ring */}
          <circle
            cx="28"
            cy="28"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`transition-[stroke-dashoffset] duration-200 ${
              isCompleted
                ? 'text-[#C5A059] dark:text-[#0B1311]'
                : 'text-[#064E3B] dark:text-[#D4AF37]'
            }`}
          />
        </svg>

        <span className="relative flex flex-col items-center justify-center leading-none">
          {isCompleted ? (
            <Check className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
          ) : (
            <>
              <span className="text-sm font-semibold tabular-nums">
                {count}
              </span>
              <span className="mt-0.5 text-[10px] font-medium tabular-nums opacity-70">
                /{target}
              </span>
            </>
          )}
        </span>
      </button>

      <div className="flex flex-col">
        <span className="text-xs font-semibold text-[#121D18] dark:text-[#F5F2EB]">
          {isCompleted ? 'Completed' : 'Tap Tasbih'}
        </span>
        <span className="text-[11px] tabular-nums text-[#636F69] dark:text-[#96A69F]">
          {count} of {target} recited
        </span>
      </div>

      {count > 0 && (
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset tasbih counter"
          title="Reset counter"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7E0D3] bg-[#FAF8F5] text-[#5C6661] transition-colors duration-150 hover:border-[#C5A059] hover:text-[#064E3B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:border-[#20332E] dark:bg-[#0E1815] dark:text-[#96A69F] dark:hover:border-[#D4AF37]/70 dark:hover:text-[#D4AF37] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

interface DuaCardActionsProps {
  dua: Dua;
  onCopied: (message: string) => void;
}

export function DuaCardActions({ dua, onCopied }: DuaCardActionsProps) {
  const [justCopied, setJustCopied] = useState(false);

  const shareText = formatDuaShareText(dua);
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const supportsNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async () => {
    const ok = await copyTextReliably(shareText);
    if (ok) {
      setJustCopied(true);
      onCopied('Copied!');
      window.setTimeout(() => setJustCopied(false), 1800);
    }
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        title: `${dua.titleEn} — Noor Hisn`,
        text: shareText,
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      // Fallback to copying cleanly if share fails in sandboxed frame
      const ok = await copyTextReliably(shareText);
      if (ok) {
        onCopied('Copied for sharing!');
      }
    }
  };

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFEAE0] pt-5 dark:border-[#1E2F2A]">
      {/* Left: Circular Tap-to-Count Tasbih (only when repeatCount > 1) */}
      <div>
        {dua.repeatCount > 1 && (
          <TasbihCounter duaId={dua.id} target={dua.repeatCount} />
        )}
      </div>

      {/* Right: Copy & Share buttons */}
      <div className="flex items-center gap-2.5 ml-auto">
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${dua.titleEn}`}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:focus-visible:ring-[#D4AF37] whitespace-nowrap cursor-pointer ${
            justCopied
              ? 'border-[#064E3B] bg-[#ECF5F2] text-[#064E3B] dark:border-[#D4AF37] dark:bg-[#172C25] dark:text-[#F6E2A5]'
              : 'border-[#E7E0D3] bg-[#FAF8F5] text-[#27312C] hover:border-[#C5A059] hover:text-[#064E3B] dark:border-[#20332E] dark:bg-[#0E1815] dark:text-[#D9DDD9] dark:hover:border-[#D4AF37]/70 dark:hover:text-[#D4AF37]'
          }`}
        >
          {justCopied ? (
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{justCopied ? 'Copied!' : 'Copy'}</span>
        </button>

        {supportsNativeShare ? (
          <button
            type="button"
            onClick={handleNativeShare}
            aria-label={`Share ${dua.titleEn}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#064E3B] px-4 py-2 text-xs font-medium text-[#FAF8F5] transition-colors duration-150 hover:bg-[#043B2C] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:bg-[#D4AF37] dark:text-[#0B1311] dark:hover:bg-[#E0BE52] whitespace-nowrap cursor-pointer"
          >
            <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Share</span>
          </button>
        ) : (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share ${dua.titleEn} on WhatsApp`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#064E3B] px-4 py-2 text-xs font-medium text-[#FAF8F5] transition-colors duration-150 hover:bg-[#043B2C] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:bg-[#D4AF37] dark:text-[#0B1311] dark:hover:bg-[#E0BE52] whitespace-nowrap"
          >
            <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Share</span>
          </a>
        )}
      </div>
    </div>
  );
}

interface CopyToastProps {
  message: string | null;
}

export function CopyToast({ message }: CopyToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4 md:bottom-6"
    >
      <div className="inline-flex items-center gap-2 rounded-xl border border-[#C5A059]/45 bg-[#064E3B] px-4 py-2.5 text-sm font-medium text-[#FAF8F5] shadow-[0_12px_30px_rgba(6,78,59,0.28)] dark:border-[#D4AF37]/50 dark:bg-[#172C25] dark:text-[#F6E2A5]">
        <Check className="h-4 w-4 text-[#C5A059] dark:text-[#D4AF37]" aria-hidden="true" />
        <span>{message}</span>
      </div>
    </div>
  );
}
