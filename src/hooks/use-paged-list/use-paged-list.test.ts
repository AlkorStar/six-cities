import {describe, it, expect, vi, afterEach} from 'vitest';
import {renderHook, act} from '@testing-library/react';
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
});
