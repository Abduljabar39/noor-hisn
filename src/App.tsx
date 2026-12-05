import { useMemo, useState } from 'react';
import { ArrowLeft, Bookmark, Search, X } from 'lucide-react';
import {
  CategoryGrid,
  CategoryTopicIllustration,
} from './components/CategoryGrid';
import { DuaReader } from './components/DuaReader';
import { Footer } from './components/Footer';
import { OrnamentalDivider } from './components/GeometricPattern';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileNav } from './components/MobileNav';
import { DUA_CATEGORIES } from './data/categories';
import {
  ALL_DUAS,
  getDuaCountsByCategory,
  getDuaOfTheDay,
  getDuasByCategory,
} from './data/duas';
import { searchDuas, useBookmarks } from './hooks/useBookmarksAndSearch';
import { useHashRoute } from './hooks/useHashRoute';
import { useReaderSettings } from './hooks/useReaderSettings';
import { useTheme } from './hooks/useTheme';

const DESIGN_PILLARS = [
  {
    index: '01',
    title: 'Noble Qur’an & Sahih Sunnah',
    description:
      'Every supplication is sourced strictly from verified Qur’anic verses and authenticated Hadith collections with exact citations.',
  },
  {
    index: '02',
    title: 'Arabic, Nastaliq Urdu & Gujarati Script',
    description:
      'Full Arabic Harakat paired with generous-leading Nastaliq Urdu and heartfelt Gujarati-script Urdu for effortless daily reading.',
  },
  {
    index: '03',
    title: 'Distraction-Free & Offline Ready',
    description:
      'Built 100% client-side with persistent Light and Dark night-reading themes, saved locally on your device without logins.',
  },
];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { tab, categoryId, navigateTab, navigateCategory } = useHashRoute();
  const {
    settings: readerSettings,
    setArabicFontSize,
    toggleUrdu,
    toggleGujarati,
  } = useReaderSettings();
  const { bookmarkIds, isBookmarked, toggleBookmark } = useBookmarks();
  const [searchQuery, setSearchQuery] = useState('');

  const trimmedQuery = searchQuery.trim();
  const duaCounts = useMemo(() => getDuaCountsByCategory(ALL_DUAS), []);
  const duaOfTheDay = useMemo(() => getDuaOfTheDay(ALL_DUAS), []);
  const categoryTitleMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const cat of DUA_CATEGORIES) {
      map.set(cat.id, cat.titleEn);
    }
    return map;
  }, []);

  const getCategoryLabel = (catId: string) => categoryTitleMap.get(catId);

  const activeCategory = categoryId
    ? DUA_CATEGORIES.find((c) => c.id === categoryId) ?? null
    : null;
  const activeCategoryDuas = useMemo(
    () => (activeCategory ? getDuasByCategory(activeCategory.id, ALL_DUAS) : []),
    [activeCategory]
  );

  const searchResults = useMemo(
    () =>
      trimmedQuery ? searchDuas(trimmedQuery, ALL_DUAS, DUA_CATEGORIES) : [],
    [trimmedQuery]
  );

  const bookmarkedDuas = useMemo(() => {
    const duaById = new Map(ALL_DUAS.map((d) => [d.id, d]));
    return bookmarkIds
      .map((id) => duaById.get(id))
      .filter((d): d is NonNullable<typeof d> => Boolean(d));
  }, [bookmarkIds]);

  const handleNavigateTab = (nextTab: Parameters<typeof navigateTab>[0]) => {
    if (searchQuery) setSearchQuery('');
    navigateTab(nextTab);
  };

  const handleNavigateCategory = (nextCategoryId: string) => {
    if (searchQuery) setSearchQuery('');
    navigateCategory(nextCategoryId);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#1C211E] transition-colors duration-200 dark:bg-[#0B1311] dark:text-[#F2EFE9]">
      <Header
        activeTab={tab}
        onNavigateTab={handleNavigateTab}
        theme={theme}
        onToggleTheme={toggleTheme}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        {/* Instant Live Multi-Script Search Results */}
        {trimmedQuery.length > 0 ? (
          <section
            aria-live="polite"
            className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#8A6728] dark:text-[#D4AF37]">
                  Live Search ·{' '}
                  <span className="tabular-nums">
                    {searchResults.length}{' '}
                    {searchResults.length === 1 ? 'result' : 'results'}
                  </span>
                </p>
                <h1 className="mt-1 text-xl font-semibold tracking-tight text-[#121D18] sm:text-2xl dark:text-[#F5F2EB]">
                  Matches for &ldquo;{trimmedQuery}&rdquo;
                </h1>
              </div>

              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-[#E7E0D3] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#37423D] transition-colors hover:border-[#064E3B] hover:text-[#064E3B] dark:border-[#20332E] dark:bg-[#121D1A] dark:text-[#D2DBD6] dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37] cursor-pointer whitespace-nowrap"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Clear search</span>
              </button>
            </div>

            {searchResults.length > 0 ? (
              <div className="mt-6">
                <DuaReader
                  duas={searchResults}
                  settings={readerSettings}
                  onChangeArabicSize={setArabicFontSize}
                  onToggleUrdu={toggleUrdu}
                  onToggleGujarati={toggleGujarati}
                  getCategoryLabel={getCategoryLabel}
                  isBookmarked={isBookmarked}
                  onToggleBookmark={toggleBookmark}
                />
              </div>
            ) : (
              <div className="mt-8 rounded-2xl border border-[#E7E0D3] bg-[#FFFFFF] p-8 text-center sm:p-12 dark:border-[#20332E] dark:bg-[#121D1A]">
                <div
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECF5F2] text-[#064E3B] dark:bg-[#172C25] dark:text-[#D4AF37]"
                  aria-hidden="true"
                >
                  <Search className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-semibold text-[#121D18] dark:text-[#F5F2EB]">
                  No matching duas found
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#525D57] dark:text-[#A3B0AA]">
                  Try searching by English title (e.g. &ldquo;Safar&rdquo;, &ldquo;Forgiveness&rdquo;), Arabic words (e.g. &ldquo;ربنا&rdquo;), Urdu, or Gujarati script (e.g. &ldquo;રહમત&rdquo;).
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#064E3B] px-5 py-2.5 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#043B2C] dark:bg-[#D4AF37] dark:text-[#0B1311] dark:hover:bg-[#E0BE52] cursor-pointer whitespace-nowrap"
                  >
                    Reset search
                  </button>
                </div>
              </div>
            )}
          </section>
        ) : (
          <>

        {tab === 'home' && (
          <>
            <HeroSection
              duaOfTheDay={duaOfTheDay}
              categoryLabel={getCategoryLabel(duaOfTheDay.categoryId)}
              isBookmarked={isBookmarked(duaOfTheDay.id)}
              onToggleBookmark={toggleBookmark}
              onExploreCategories={() => handleNavigateTab('categories')}
              onOpenCategory={handleNavigateCategory}
            />

            {/* Featured Category Directory on Home */}
            <section
              aria-labelledby="home-categories-heading"
              className="mx-auto max-w-6xl px-4 pt-12 pb-6 sm:px-6 sm:pt-16"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-medium text-[#8A6728] dark:text-[#D4AF37]">
                    Hisnul Muslim Chapters
                  </p>
                  <h2
                    id="home-categories-heading"
                    className="mt-1 text-2xl font-semibold tracking-tight text-[#121D18] dark:text-[#F5F2EB]"
                  >
                    Explore Dua Categories
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTab('categories')}
                  className="self-start text-sm font-medium text-[#064E3B] underline-offset-4 hover:underline sm:self-auto dark:text-[#D4AF37] cursor-pointer whitespace-nowrap"
                >
                  Open full directory
                </button>
              </div>

              <div className="mt-7">
                <CategoryGrid
                  categories={DUA_CATEGORIES}
                  duaCounts={duaCounts}
                  onSelectCategory={handleNavigateCategory}
                />
              </div>
            </section>

            {/* Serene Editorial Architecture Strip */}
            <section
              aria-labelledby="sanctuary-principles-heading"
              className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
            >
              <OrnamentalDivider className="mb-10" />
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-medium text-[#8A6728] dark:text-[#D4AF37]">
                    Crafted for Daily Remembrance
                  </p>
                  <h2
                    id="sanctuary-principles-heading"
                    className="mt-1 text-2xl font-semibold tracking-tight text-[#121D18] dark:text-[#F5F2EB]"
                  >
                    Built Around Clarity &amp; Authenticity
                  </h2>
                </div>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {DESIGN_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="rounded-2xl border border-[#E7E0D3] bg-[#FFFFFF] p-6 transition-colors duration-150 dark:border-[#20332E] dark:bg-[#121D1A]"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#8A6728] dark:text-[#D4AF37]">
                      {pillar.index}
                    </span>
                    <h3 className="mt-3 text-base font-semibold text-[#121D18] dark:text-[#F5F2EB]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#525D57] dark:text-[#A3B0AA]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {tab === 'categories' && !activeCategory && (
          <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#8A6728] dark:text-[#D4AF37]">
                  Hisnul Muslim Index · {ALL_DUAS.length} Authentic Duas
                </p>
                <h1 className="headline-balance mt-1.5 text-2xl font-semibold tracking-tight text-[#121D18] sm:text-3xl dark:text-[#F5F2EB]">
                  Authentic Dua Categories
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525D57] sm:text-base dark:text-[#A3B0AA]">
                  Eight curated chapters of daily Masnoon Duas and Qur&apos;anic supplications in Arabic, Nastaliq Urdu, and Gujarati script.
                </p>
              </div>
            </div>

            <OrnamentalDivider className="my-8" />

            <CategoryGrid
              categories={DUA_CATEGORIES}
              duaCounts={duaCounts}
              onSelectCategory={handleNavigateCategory}
            />
          </section>
        )}

        {tab === 'categories' && activeCategory && (
          <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => navigateTab('categories')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E7E0D3] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#064E3B] transition-colors hover:border-[#C5A059] dark:border-[#20332E] dark:bg-[#121D1A] dark:text-[#D4AF37] dark:hover:border-[#D4AF37]/70 cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Categories</span>
              </button>
              <span className="text-xs font-medium tabular-nums text-[#636F69] dark:text-[#96A69F]">
                {activeCategoryDuas.length}{' '}
                {activeCategoryDuas.length === 1 ? 'Authentic Dua' : 'Authentic Duas'}
              </span>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-[#E7E0D3] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#20332E] dark:bg-[#121D1A]">
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <div className="flex h-24 w-36 shrink-0 items-center justify-center rounded-xl border border-[#EFEAE0] bg-[#FAF8F5] p-3 dark:border-[#1E2F2A] dark:bg-[#0E1815]">
                  <CategoryTopicIllustration categoryId={activeCategory.id} />
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl font-semibold tracking-tight text-[#121D18] dark:text-[#F5F2EB]">
                    {activeCategory.titleEn}
                  </h1>
                  <p
                    dir="rtl"
                    lang="ur"
                    className="font-urdu mt-1 text-right text-base text-[#064E3B] dark:text-[#D4AF37]"
                  >
                    {activeCategory.titleUr}
                  </p>
                  <p
                    dir="ltr"
                    lang="gu"
                    className="font-gujarati text-left text-sm text-[#5C6661] dark:text-[#96A69F]"
                  >
                    {activeCategory.titleGu}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#525D57] dark:text-[#A3B0AA]">
                    {activeCategory.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Distraction-Free Dua Reader */}
            <div className="mt-8">
              <DuaReader
                duas={activeCategoryDuas}
                settings={readerSettings}
                onChangeArabicSize={setArabicFontSize}
                onToggleUrdu={toggleUrdu}
                onToggleGujarati={toggleGujarati}
                isBookmarked={isBookmarked}
                onToggleBookmark={toggleBookmark}
              />
            </div>
          </section>
        )}

        {tab === 'bookmarks' && (
          <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
            {bookmarkedDuas.length > 0 ? (
              <>
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-medium text-[#8A6728] dark:text-[#D4AF37]">
                      Saved Offline ·{' '}
                      <span className="tabular-nums">
                        {bookmarkedDuas.length}{' '}
                        {bookmarkedDuas.length === 1 ? 'Dua' : 'Duas'}
                      </span>
                    </p>
                    <h1 className="headline-balance mt-1.5 text-2xl font-semibold tracking-tight text-[#121D18] sm:text-3xl dark:text-[#F5F2EB]">
                      Your Bookmarked Duas
                    </h1>
                  </div>
                </div>

                <OrnamentalDivider className="my-7" />

                <DuaReader
                  duas={bookmarkedDuas}
                  settings={readerSettings}
                  onChangeArabicSize={setArabicFontSize}
                  onToggleUrdu={toggleUrdu}
                  onToggleGujarati={toggleGujarati}
                  getCategoryLabel={getCategoryLabel}
                  isBookmarked={isBookmarked}
                  onToggleBookmark={toggleBookmark}
                />
              </>
            ) : (
              <div className="mx-auto max-w-2xl rounded-2xl border border-[#E7E0D3] bg-[#FFFFFF] p-8 text-center sm:p-12 dark:border-[#20332E] dark:bg-[#121D1A]">
                <div
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECF5F2] text-[#064E3B] dark:bg-[#172C25] dark:text-[#D4AF37]"
                  aria-hidden="true"
                >
                  <Bookmark className="h-5 w-5" />
                </div>
                <h1 className="mt-4 text-xl font-semibold text-[#121D18] sm:text-2xl dark:text-[#F5F2EB]">
                  Your Saved Duas
                </h1>
                <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#525D57] dark:text-[#A3B0AA]">
                  No duas have been bookmarked yet. Tap the bookmark icon on any supplication to keep it saved permanently offline on this device.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => handleNavigateTab('categories')}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#064E3B] px-5 py-2.5 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#043B2C] dark:bg-[#D4AF37] dark:text-[#0B1311] dark:hover:bg-[#E0BE52] cursor-pointer whitespace-nowrap"
                  >
                    Browse Categories
                  </button>
                </div>
              </div>
            )}
          </section>
        )}
          </>
        )}
      </main>

      <Footer />
      <MobileNav activeTab={tab} onNavigateTab={handleNavigateTab} />
    </div>
  );
}
