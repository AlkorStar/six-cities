import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest';
import {renderHook, act} from '@testing-library/react';
import {useReviewForm} from './use-review-form';

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useReviewForm', () => {
  it('начальное состояние — editing, rating 0, comment пустой', () => {
    const {result} = renderHook(() => useReviewForm('1'));
    expect(result.current.state.status).toBe('editing');
    expect(result.current.state.rating).toBe(0);
    expect(result.current.state.comment).toBe('');
  });

  it('submit вызывает onSubmit и сбрасывает форму при успехе', async () => {
    const {result} = renderHook(() => useReviewForm('1'));
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    act(() => {
      result.current.setRating(5);
      result.current.setComment('a'.repeat(60));
    });

    await act(async () => {
      await result.current.submit(onSubmit);
    });

    expect(onSubmit).toHaveBeenCalledWith({rating: 5, comment: 'a'.repeat(60)});
    expect(result.current.state.status).toBe('success');
    expect(result.current.state.rating).toBe(0);
  });

  it('submit при ошибке ставит error и сохраняет данные', async () => {
    const {result} = renderHook(() => useReviewForm('1'));
    const onSubmit = vi.fn().mockRejectedValue(new Error('fail'));

    act(() => {
      result.current.setRating(5);
      result.current.setComment('a'.repeat(60));
    });

    await act(async () => {
      await result.current.submit(onSubmit);
    });

    expect(result.current.state.status).toBe('error');
    expect(result.current.state.error).toBeTruthy();
    expect(result.current.state.rating).toBe(5);
    expect(result.current.state.comment).toBe('a'.repeat(60));
  });

  it('повторный submit во время submitting ничего не делает', async () => {
    const {result} = renderHook(() => useReviewForm('1'));
    const noop = () => undefined;
    const onSubmit = vi.fn().mockImplementation(() => new Promise(noop));

    act(() => {
      result.current.setRating(5);
      result.current.setComment('a'.repeat(60));
    });

    act(() => {
      void result.current.submit(onSubmit);
    });

    act(() => {
      void result.current.submit(onSubmit);
    });

    expect(onSubmit).toHaveBeenCalledTimes(1);

    // Даём промису «зависнуть» — тест не ждёт его завершения
    await Promise.resolve();
  });

  it('черновик сохраняется в localStorage и восстанавливается', () => {
    const {result, unmount} = renderHook(() => useReviewForm('1'));

    act(() => {
      result.current.setRating(4);
      result.current.setComment('draft text');
    });

    unmount();

    const {result: result2} = renderHook(() => useReviewForm('1'));
    expect(result2.current.state.rating).toBe(4);
    expect(result2.current.state.comment).toBe('draft text');
  });
});
