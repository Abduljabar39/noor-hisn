import type { Dua } from '../types/dua';
import { DUAS_PART_1 } from './duasPart1';
import { DUAS_PART_2 } from './duasPart2';
import { DUAS_PART_3 } from './duasPart3';

export const ALL_DUAS: Dua[] = [
  ...DUAS_PART_1,
  ...DUAS_PART_2,
  ...DUAS_PART_3,
];

export function getDuaCountsByCategory(duas: Dua[] = ALL_DUAS): Record<string, number> {
  return duas.reduce<Record<string, number>>((acc, dua) => {
    acc[dua.categoryId] = (acc[dua.categoryId] ?? 0) + 1;
    return acc;
  }, {});
}

export function getDuasByCategory(categoryId: string, duas: Dua[] = ALL_DUAS): Dua[] {
  return duas.filter((dua) => dua.categoryId === categoryId);
}

/**
 * Deterministically selects one authentic Dua per calendar day
 * using the user's local date so the Homepage card rotates daily.
 */
export function getDuaOfTheDay(duas: Dua[] = ALL_DUAS, date: Date = new Date()): Dua {
  const utcDayNumber = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000
  );
  const index = ((utcDayNumber % duas.length) + duas.length) % duas.length;
  return duas[index];
}
