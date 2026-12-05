import { useCallback, useEffect, useState } from 'react';
import type { NavTab } from '../types/dua';

export interface RouteState {
  tab: NavTab;
  categoryId: string | null;
}

function parseHash(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned || cleaned === 'home') {
    return { tab: 'home', categoryId: null };
  }
  if (cleaned === 'categories') {
    return { tab: 'categories', categoryId: null };
  }
  if (cleaned === 'bookmarks') {
    return { tab: 'bookmarks', categoryId: null };
  }
  if (cleaned.startsWith('category/')) {
    const categoryId = decodeURIComponent(cleaned.slice('category/'.length));
    return { tab: 'categories', categoryId: categoryId || null };
  }
  return { tab: 'home', categoryId: null };
}

export function useHashRoute() {
  const [route, setRoute] = useState<RouteState>(() =>
    typeof window !== 'undefined' ? parseHash(window.location.hash) : { tab: 'home', categoryId: null }
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTab = useCallback((tab: NavTab) => {
    const nextHash = tab === 'home' ? '#/' : `#/${tab}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ tab, categoryId: null });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateCategory = useCallback((categoryId: string) => {
    const nextHash = `#/category/${encodeURIComponent(categoryId)}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ tab: 'categories', categoryId });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return {
    tab: route.tab,
    categoryId: route.categoryId,
    navigateTab,
    navigateCategory,
  };
}
