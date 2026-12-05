import { Bookmark, Compass, Home } from 'lucide-react';
import type { NavTab } from '../types/dua';

interface MobileNavProps {
  activeTab: NavTab;
  onNavigateTab: (tab: NavTab) => void;
}

const MOBILE_ITEMS: { id: NavTab; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'categories', label: 'Categories', Icon: Compass },
  { id: 'bookmarks', label: 'Bookmarks', Icon: Bookmark },
];

export function MobileNav({ activeTab, onNavigateTab }: MobileNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E7E0D3] bg-[#FAF8F5]/95 backdrop-blur-md md:hidden dark:border-[#20332E] dark:bg-[#0B1311]/95"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="mx-auto grid h-14 max-w-md grid-cols-3 items-center px-2">
        {MOBILE_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigateTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:focus-visible:ring-[#D4AF37] cursor-pointer ${
                isActive
                  ? 'text-[#064E3B] dark:text-[#D4AF37]'
                  : 'text-[#5C6661] hover:text-[#064E3B] dark:text-[#8E9E97] dark:hover:text-[#F2EFE9]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-0 h-[2px] w-8 rounded-full transition-opacity duration-150 ${
                  isActive
                    ? 'bg-[#064E3B] opacity-100 dark:bg-[#D4AF37]'
                    : 'opacity-0'
                }`}
              />
              <Icon
                className="h-5 w-5"
                strokeWidth={isActive ? 2.15 : 1.75}
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium leading-none tracking-tight whitespace-nowrap">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
