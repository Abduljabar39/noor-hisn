import { useCallback, useEffect, useState } from 'react';
import type { Dua, DuaCategory } from '../types/dua';

const BOOKMARKS_STORAGE_KEY = 'noor-hisn-bookmarks';

function loadInitialBookmarks(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string');
    }
    return [];
  } catch {
    return [];
  }
}

export function useBookmarks() {
  const [bookmarkIds, setBookmarkIds] = useState<string[]>(loadInitialBookmarks);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        BOOKMARKS_STORAGE_KEY,
        JSON.stringify(bookmarkIds)
      );
    } catch {
      // Ignore storage access errors
    }
  }, [bookmarkIds]);

  const isBookmarked = useCallback(
    (duaId: string) => bookmarkIds.includes(duaId),
    [bookmarkIds]
  );

  const toggleBookmark = useCallback((duaId: string) => {
    setBookmarkIds((prev) =>
      prev.includes(duaId)
        ? prev.filter((id) => id !== duaId)
        : [duaId, ...prev]
    );
  }, []);

  return {
    bookmarkIds,
    isBookmarked,
    toggleBookmark,
  };
}

/**
 * Strips Arabic diacritics (Harakat/Tashkeel) and normalizes letter forms
 * so searching Arabic without vowel marks matches fully vocalized Duas.
 */
export function normalizeArabic(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ـ/g, '')
    .toLowerCase();
}

export function searchDuas(
  rawQuery: string,
  duas: Dua[],
  categories: DuaCategory[]
): Dua[] {
  const trimmed = rawQuery.trim();
  if (!trimmed) return [];

  const lowerQuery = trimmed.toLowerCase();
  const normalizedArabicQuery = normalizeArabic(trimmed);

  const categoryMap = new Map<string, DuaCategory>();
  for (const cat of categories) {
    categoryMap.set(cat.id, cat);
  }

  return duas.filter((dua) => {
    const category = categoryMap.get(dua.categoryId);

    // Match English title, reference, virtue
    if (
      dua.titleEn.toLowerCase().includes(lowerQuery) ||
      dua.reference.toLowerCase().includes(lowerQuery) ||
      (dua.virtue && dua.virtue.toLowerCase().includes(lowerQuery))
    ) {
      return true;
    }

    // Match Arabic (with or without Harakat)
    if (
      dua.arabic.includes(trimmed) ||
      normalizeArabic(dua.arabic).includes(normalizedArabicQuery)
    ) {
      return true;
    }

    // Match Urdu title & translation
    if (
      dua.titleUr.includes(trimmed) ||
      dua.urdu.includes(trimmed)
    ) {
      return true;
    }

    // Match Gujarati-script title & translation
    if (
      dua.titleGu.includes(trimmed) ||
      dua.gujaratiScript.includes(trimmed)
    ) {
      return true;
    }

    // Match Category metadata (English, Urdu, Gujarati)
    if (category) {
      if (
        category.titleEn.toLowerCase().includes(lowerQuery) ||
        category.description.toLowerCase().includes(lowerQuery) ||
        category.titleUr.includes(trimmed) ||
        category.titleGu.includes(trimmed)
      ) {
        return true;
      }
    }

    return false;
  });
}
