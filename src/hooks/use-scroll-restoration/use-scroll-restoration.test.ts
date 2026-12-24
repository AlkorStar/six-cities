import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest';
import {renderHook} from '@testing-library/react';
import {useScrollRestoration} from './use-scroll-restoration';

const scrollToMock = vi.fn();

beforeEach(() => {
  sessionStorage.clear();
  scrollToMock.mockClear();
  window.scrollTo = scrollToMock;
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useScrollRestoration', () => {
  it('восстанавливает прокрутку из sessionStorage', () => {
    sessionStorage.setItem('six-cities-scroll-key', '100');
    renderHook(() => {
      useScrollRestoration('key');
    });
    expect(scrollToMock).toHaveBeenCalledWith(0, 100);
  });

  it('сохраняет прокрутку при скролле', () => {
    renderHook(() => {
      useScrollRestoration('key');
    });
    Object.defineProperty(window, 'scrollY', {value: 200, configurable: true});
    window.dispatchEvent(new Event('scroll'));
    expect(sessionStorage.getItem('six-cities-scroll-key')).toBe('200');
  });
});
