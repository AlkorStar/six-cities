import {describe, it, expect, vi, afterEach, beforeEach} from 'vitest';
import {renderHook, act, render, screen} from '@testing-library/react';
import {usePagedList} from './use-paged-list';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('usePagedList', () => {
  it('возвращает первую порцию (pageSize)', () => {
    const items = Array.from({length: 20}, (_, i) => i);
    const {result} = renderHook(() => usePagedList(items, 6, 'key'));
    expect(result.current.visibleItems).toHaveLength(6);
    expect(result.current.hasMore).toBe(true);
  });

  it('loadMore добавляет следующую порцию', () => {
    const items = Array.from({length: 20}, (_, i) => i);
    const {result} = renderHook(() => usePagedList(items, 6, 'key'));

    act(() => {
      result.current.loadMore();
    });

    expect(result.current.visibleItems).toHaveLength(12);
  });

  it('сброс при смене resetKey', () => {
    const items = Array.from({length: 20}, (_, i) => i);
    const {result, rerender} = renderHook(
      ({resetKey}) => usePagedList(items, 6, resetKey),
      {initialProps: {resetKey: 'a'}},
    );

    act(() => {
      result.current.loadMore();
    });
    expect(result.current.visibleItems).toHaveLength(12);

    rerender({resetKey: 'b'});
    expect(result.current.visibleItems).toHaveLength(6);
  });

  it('изменение items без смены resetKey не сбрасывает порции', () => {
    const items = Array.from({length: 20}, (_, i) => i);
    const {result, rerender} = renderHook(
      ({items: nextItems}) => usePagedList(nextItems, 6, 'key'),
      {initialProps: {items}},
    );

    act(() => {
      result.current.loadMore();
    });
    expect(result.current.visibleItems).toHaveLength(12);

    rerender({items: [...items]});
    expect(result.current.visibleItems).toHaveLength(12);
  });

  it('hasMore = false, когда все порции показаны', () => {
    const items = [1, 2, 3];
    const {result} = renderHook(() => usePagedList(items, 6, 'key'));
    expect(result.current.visibleItems).toHaveLength(3);
    expect(result.current.hasMore).toBe(false);
  });

  it('loadMore при hasMore = false не добавляет порцию', () => {
    const items = [1, 2, 3];
    const {result} = renderHook(() => usePagedList(items, 6, 'key'));

    act(() => {
      result.current.loadMore();
    });

    expect(result.current.visibleItems).toHaveLength(3);
  });

  it('sentinelRef не подписывается, если hasMore = false', () => {
    const items = [1, 2, 3];
    renderHook(() => usePagedList(items, 6, 'key'));
  });
});

describe('usePagedList — IntersectionObserver', () => {
  let observerCallback: ((entries: IntersectionObserverEntry[]) => void) | null = null;

  beforeEach(() => {
    observerCallback = null;
    vi.stubGlobal(
      'IntersectionObserver',
      vi.fn(function (callback: (entries: IntersectionObserverEntry[]) => void) {
        observerCallback = callback;
        return {
          observe: vi.fn(),
          disconnect: vi.fn(),
          unobserve: vi.fn(),
        };
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('loadMore вызывается при isIntersecting = true', () => {
    const items = Array.from({length: 20}, (_, i) => i);

    function TestComponent() {
      const {visibleItems, sentinelRef} = usePagedList(items, 6, 'key');
      return (
        <div>
          <div data-testid="count">{visibleItems.length}</div>
          <div ref={sentinelRef} />
        </div>
      );
    }

    render(<TestComponent />);
    expect(screen.getByTestId('count').textContent).toBe('6');

    act(() => {
      observerCallback?.([{isIntersecting: true} as IntersectionObserverEntry]);
    });

    expect(screen.getByTestId('count').textContent).toBe('12');
  });

  it('loadMore не вызывается при isIntersecting = false', () => {
    const items = Array.from({length: 20}, (_, i) => i);
    const {result} = renderHook(() => usePagedList(items, 6, 'key'));

    act(() => {
      observerCallback?.([{isIntersecting: false} as IntersectionObserverEntry]);
    });

    expect(result.current.visibleItems).toHaveLength(6);
  });
});
