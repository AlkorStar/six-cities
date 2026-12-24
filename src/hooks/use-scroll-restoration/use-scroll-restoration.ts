import {useEffect, useLayoutEffect} from 'react';

const STORAGE_PREFIX = 'six-cities-scroll-';

export function useScrollRestoration(key: string): void {
  useLayoutEffect(() => {
    const saved = Number(sessionStorage.getItem(`${STORAGE_PREFIX}${key}`) ?? 0);
    if (saved > 0) {
      window.scrollTo(0, saved);
    }
  }, [key]);

  useEffect(() => {
    const handleScroll = () => {
      sessionStorage.setItem(`${STORAGE_PREFIX}${key}`, String(window.scrollY));
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [key]);
}
