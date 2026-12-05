import { useRef, useState } from 'react';
import { Moon, Search, Sun, X } from 'lucide-react';
import type { NavTab, ThemeMode } from '../types/dua';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  activeTab: NavTab;
  onNavigateTab: (tab: NavTab) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'categories', label: 'Categories' },
  { id: 'bookmarks', label: 'Bookmarks' },
];

export function Header({
  activeTab,
  onNavigateTab,
  theme,
  onToggleTheme,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  const handleToggleMobileSearch = () => {
    setMobileSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => mobileInputRef.current?.focus(), 60);
      } else if (searchQuery) {
        onSearchChange('');
      }
      return next;
    });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E0D3] bg-[#FAF8F5]/92 backdrop-blur-md transition-colors duration-200 dark:border-[#20332E] dark:bg-[#0B1311]/92">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:h-16 md:gap-8">
        {/* Zone 1: Brand wordmark + crescent/arch emblem */}
        <BrandLogo onClick={() => onNavigateTab('home')} />

        {/* Zone 2: Desktop primary navigation (clean typography, no pills) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:focus-visible:ring-[#D4AF37] rounded cursor-pointer ${
                  isActive
                    ? 'text-[#064E3B] dark:text-[#D4AF37]'
                    : 'text-[#525B56] hover:text-[#064E3B] dark:text-[#A3B0AA] dark:hover:text-[#F2EFE9]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[13px] h-[2px] rounded-full transition-opacity duration-200 ${
                    isActive
                      ? 'bg-[#064E3B] opacity-100 dark:bg-[#D4AF37]'
                      : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Global search bar + Light/Dark toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Desktop global search input */}
          <div className="relative hidden md:block w-56 lg:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7570] dark:text-[#8A9A93]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search duas, Urdu, Gujarati..."
              aria-label="Search duas across English, Arabic, Urdu, and Gujarati"
              className="h-10 w-full rounded-xl border border-[#E7E0D3] bg-[#FFFFFF] pl-9 pr-8 text-sm text-[#1C211E] placeholder:text-[#7A847E] transition-colors duration-150 focus:border-[#064E3B] focus:outline-none focus:ring-2 focus:ring-[#064E3B]/15 dark:border-[#20332E] dark:bg-[#121D1A] dark:text-[#F2EFE9] dark:placeholder:text-[#7D8E87] dark:focus:border-[#D4AF37] dark:focus:ring-[#D4AF37]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[#6B7570] hover:text-[#1C211E] dark:text-[#8A9A93] dark:hover:text-[#F2EFE9] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Mobile search trigger */}
          <button
            type="button"
            onClick={handleToggleMobileSearch}
            aria-label={mobileSearchOpen ? 'Close search bar' : 'Open search bar'}
            aria-expanded={mobileSearchOpen}
            className="flex md:hidden h-11 w-11 items-center justify-center rounded-xl border border-transparent text-[#37423D] transition-colors duration-150 hover:border-[#E7E0D3] hover:bg-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:text-[#CBD5D0] dark:hover:border-[#20332E] dark:hover:bg-[#121D1A] cursor-pointer"
          >
            {mobileSearchOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Search className="h-5 w-5" />
            )}
          </button>

          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'
            }
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7E0D3] bg-[#FFFFFF] text-[#064E3B] transition-colors duration-150 hover:border-[#C5A059] hover:text-[#8A6728] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:border-[#20332E] dark:bg-[#121D1A] dark:text-[#D4AF37] dark:hover:border-[#D4AF37]/60 dark:hover:text-[#F6E2A5] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Mobile Global Search Bar */}
      {mobileSearchOpen && (
        <div className="border-t border-[#E7E0D3] bg-[#FAF8F5] px-4 py-2.5 md:hidden dark:border-[#20332E] dark:bg-[#0B1311]">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7570] dark:text-[#8A9A93]"
              aria-hidden="true"
            />
            <input
              ref={mobileInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search duas, Urdu, Gujarati..."
              aria-label="Search duas"
              className="h-11 w-full rounded-xl border border-[#E7E0D3] bg-[#FFFFFF] pl-10 pr-10 text-sm text-[#1C211E] placeholder:text-[#7A847E] focus:border-[#064E3B] focus:outline-none focus:ring-2 focus:ring-[#064E3B]/15 dark:border-[#20332E] dark:bg-[#121D1A] dark:text-[#F2EFE9] dark:placeholder:text-[#7D8E87] dark:focus:border-[#D4AF37] dark:focus:ring-[#D4AF37]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#6B7570] hover:text-[#1C211E] dark:text-[#8A9A93] dark:hover:text-[#F2EFE9] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
