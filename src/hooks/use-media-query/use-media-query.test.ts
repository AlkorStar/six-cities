import {describe, it, expect, vi, afterEach} from 'vitest';
import {renderHook, act} from '@testing-library/react';
import {useMediaQuery} from './use-media-query';

type Listener = () => void;

function mockMatchMedia(initialMatches: boolean) {
  const listeners = new Set<Listener>();
  const mql = {
    matches: initialMatches,
    media: '',
    onchange: null,
    addEventListener: vi.fn((_event: string, listener: Listener) => {
      listeners.add(listener);
    }),
    removeEventListener: vi.fn((_event: string, listener: Listener) => {
      listeners.delete(listener);
    }),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  };

  const matchMediaMock = vi.fn(() => mql);
  vi.stubGlobal('matchMedia', matchMediaMock);

  return {
    mql,
    setMatches(next: boolean) {
      mql.matches = next;
      listeners.forEach((listener) => {
        listener();
      });
    },
    listeners,
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useMediaQuery', () => {
  it('возвращает начальное значение из matchMedia', () => {
    mockMatchMedia(true);
    const {result} = renderHook(() => useMediaQuery('(max-width: 767px)'));
    expect(result.current).toBe(true);
  });

  it('возвращает false, если matchMedia не совпадает', () => {
    mockMatchMedia(false);
    const {result} = renderHook(() => useMediaQuery('(max-width: 767px)'));
    expect(result.current).toBe(false);
  });

  it('обновляется при событии change', () => {
    const mock = mockMatchMedia(false);
    const {result} = renderHook(() => useMediaQuery('(max-width: 767px)'));
    expect(result.current).toBe(false);

    act(() => {
      mock.setMatches(true);
    });
    expect(result.current).toBe(true);
  });

  it('отписывается при размонтировании', () => {
    const {listeners} = mockMatchMedia(true);
    const {unmount} = renderHook(() => useMediaQuery('(max-width: 767px)'));
    expect(listeners.size).toBe(1);

    unmount();
    expect(listeners.size).toBe(0);
  });

  it('переподписывается при смене query', () => {
    const calls: string[] = [];
    const matchMediaMock = vi.fn((query: string) => {
      calls.push(query);
      return {
        matches: true,
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      };
    });
    vi.stubGlobal('matchMedia', matchMediaMock);

    const {rerender} = renderHook(({query}) => useMediaQuery(query), {
      initialProps: {query: '(max-width: 767px)'},
    });

    rerender({query: '(min-width: 768px)'});
    expect(calls).toContain('(min-width: 768px)');
  });
});
