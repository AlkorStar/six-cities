import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest';
import {renderHook, act} from '@testing-library/react';
import {useDebouncedValue, useDebouncedCallback} from './use-debounced-value';

describe('useDebouncedValue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('возвращает начальное значение сразу', () => {
    const {result} = renderHook(() => useDebouncedValue('a', 400));
    expect(result.current).toBe('a');
  });

  it('не меняет значение раньше delay', () => {
    const {result, rerender} = renderHook(({value}) => useDebouncedValue(value, 400), {
      initialProps: {value: 'a'},
    });

    rerender({value: 'b'});
    expect(result.current).toBe('a');

    act(() => {
      vi.advanceTimersByTime(399);
    });
    expect(result.current).toBe('a');
  });

  it('меняет значение через delay', () => {
    const {result, rerender} = renderHook(({value}) => useDebouncedValue(value, 400), {
      initialProps: {value: 'a'},
    });

    rerender({value: 'b'});
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(result.current).toBe('b');
  });

  it('перезапускает таймер при частом вводе', () => {
    const {result, rerender} = renderHook(({value}) => useDebouncedValue(value, 400), {
      initialProps: {value: 'a'},
    });

    rerender({value: 'ab'});
    act(() => {
      vi.advanceTimersByTime(200);
    });
    rerender({value: 'abc'});
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current).toBe('a');

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current).toBe('abc');
  });
});

describe('useDebouncedCallback', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('вызывает функцию через delay', () => {
    const fn = vi.fn();
    const {result} = renderHook(() => useDebouncedCallback(fn, 400));

    act(() => {
      result.current('x');
    });
    expect(fn).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(fn).toHaveBeenCalledWith('x');
  });

  it('вызывает последнюю версию fn', () => {
    const fn1 = vi.fn();
    const fn2 = vi.fn();
    const {result, rerender} = renderHook(({fn}) => useDebouncedCallback(fn, 400), {
      initialProps: {fn: fn1},
    });

    act(() => {
      result.current('x');
    });
    rerender({fn: fn2});
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(fn1).not.toHaveBeenCalled();
    expect(fn2).toHaveBeenCalledWith('x');
  });

  it('flush вызывает функцию сразу', () => {
    const fn = vi.fn();
    const {result} = renderHook(() => useDebouncedCallback(fn, 400));

    act(() => {
      result.current('x');
      result.current.flush();
    });
    expect(fn).toHaveBeenCalledWith('x');
  });

  it('cancel отменяет вызов', () => {
    const fn = vi.fn();
    const {result} = renderHook(() => useDebouncedCallback(fn, 400));

    act(() => {
      result.current('x');
      result.current.cancel();
      vi.advanceTimersByTime(400);
    });
    expect(fn).not.toHaveBeenCalled();
  });

  it('не вызывает функцию после размонтирования', () => {
    const fn = vi.fn();
    const {result, unmount} = renderHook(() => useDebouncedCallback(fn, 400));

    act(() => {
      result.current('x');
    });
    unmount();
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(fn).not.toHaveBeenCalled();
  });

  it('cancel без активного таймера не падает', () => {
    const fn = vi.fn();
    const {result} = renderHook(() => useDebouncedCallback(fn, 400));

    act(() => {
      result.current.cancel();
    });
    expect(fn).not.toHaveBeenCalled();
  });

  it('flush без активного таймера не вызывает fn', () => {
    const fn = vi.fn();
    const {result} = renderHook(() => useDebouncedCallback(fn, 400));

    act(() => {
      result.current.flush();
    });
    expect(fn).not.toHaveBeenCalled();
  });

  it('flush после cancel не вызывает fn', () => {
    const fn = vi.fn();
    const {result} = renderHook(() => useDebouncedCallback(fn, 400));

    act(() => {
      result.current('x');
      result.current.cancel();
      result.current.flush();
    });
    expect(fn).not.toHaveBeenCalled();
  });

  it('повторный вызов перезапускает таймер', () => {
    const fn = vi.fn();
    const {result} = renderHook(() => useDebouncedCallback(fn, 400));

    act(() => {
      result.current('first');
      vi.advanceTimersByTime(200);
      result.current('second');
      vi.advanceTimersByTime(200);
    });
    expect(fn).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(fn).toHaveBeenCalledWith('second');
    expect(fn).toHaveBeenCalledTimes(1);
  });
});
