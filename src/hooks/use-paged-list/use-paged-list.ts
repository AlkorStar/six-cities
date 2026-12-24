import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {PAGE_SIZE} from '../../constants';

interface UsePagedListResult<T> {
  visibleItems: T[];
  hasMore: boolean;
  loadMore: () => void;
  sentinelRef: React.RefObject<HTMLDivElement | null>;
}

export function usePagedList<T>(
  items: T[],
  pageSize: number = PAGE_SIZE,
  resetKey = '',
): UsePagedListResult<T> {
  const [pages, setPages] = useState(1);
  const [prevResetKey, setPrevResetKey] = useState(resetKey);

  if (resetKey !== prevResetKey) {
    setPrevResetKey(resetKey);
    setPages(1);
  }

  const visibleItems = useMemo(
    () => items.slice(0, pages * pageSize),
    [items, pages, pageSize],
  );

  const hasMore = visibleItems.length < items.length;

  const loadMore = useCallback(() => {
    setPages((prev) => prev + 1);
  }, []);

  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore) {
      return () => undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMore();
        }
      },
      {rootMargin: '200px'},
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  }, [hasMore, loadMore]);

  return {visibleItems, hasMore, loadMore, sentinelRef};
}
