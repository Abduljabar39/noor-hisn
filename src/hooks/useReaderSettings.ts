import { useEffect, useState } from 'react';
import type { ArabicFontSize } from '../types/dua';

const STORAGE_KEY = 'noor-hisn-reader-settings';

export interface ReaderSettings {
  arabicFontSize: ArabicFontSize;
  showUrdu: boolean;
  showGujarati: boolean;
}

const DEFAULT_SETTINGS: ReaderSettings = {
  arabicFontSize: 'md',
  showUrdu: true,
  showGujarati: true,
};

export const ARABIC_FONT_SIZE_OPTIONS: {
  id: ArabicFontSize;
  shortLabel: string;
  label: string;
  className: string;
}[] = [
  {
    id: 'sm',
    shortLabel: 'S',
    label: 'Small Arabic text',
    className: 'text-[1.4rem] sm:text-[1.6rem]',
  },
  {
    id: 'md',
    shortLabel: 'M',
    label: 'Medium Arabic text',
    className: 'text-[1.75rem] sm:text-[2.05rem]',
  },
  {
    id: 'lg',
    shortLabel: 'L',
    label: 'Large Arabic text',
    className: 'text-[2.1rem] sm:text-[2.45rem]',
  },
  {
    id: 'xl',
    shortLabel: 'XL',
    label: 'Extra large Arabic text',
    className: 'text-[2.45rem] sm:text-[2.95rem]',
  },
];

export function getArabicSizeClass(size: ArabicFontSize): string {
  return (
    ARABIC_FONT_SIZE_OPTIONS.find((opt) => opt.id === size)?.className ??
    ARABIC_FONT_SIZE_OPTIONS[1].className
  );
}

function loadInitialSettings(): ReaderSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<ReaderSettings>;
    const validSize: ArabicFontSize =
      parsed.arabicFontSize === 'sm' ||
      parsed.arabicFontSize === 'md' ||
      parsed.arabicFontSize === 'lg' ||
      parsed.arabicFontSize === 'xl'
        ? parsed.arabicFontSize
        : DEFAULT_SETTINGS.arabicFontSize;
    return {
      arabicFontSize: validSize,
      showUrdu:
        typeof parsed.showUrdu === 'boolean'
          ? parsed.showUrdu
          : DEFAULT_SETTINGS.showUrdu,
      showGujarati:
        typeof parsed.showGujarati === 'boolean'
          ? parsed.showGujarati
          : DEFAULT_SETTINGS.showGujarati,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function useReaderSettings() {
  const [settings, setSettings] = useState<ReaderSettings>(loadInitialSettings);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage access errors
    }
  }, [settings]);

  const setArabicFontSize = (arabicFontSize: ArabicFontSize) => {
    setSettings((prev) => ({ ...prev, arabicFontSize }));
  };

  const toggleUrdu = () => {
    setSettings((prev) => ({ ...prev, showUrdu: !prev.showUrdu }));
  };

  const toggleGujarati = () => {
    setSettings((prev) => ({ ...prev, showGujarati: !prev.showGujarati }));
  };

  return {
    settings,
    setArabicFontSize,
    toggleUrdu,
    toggleGujarati,
  };
}
