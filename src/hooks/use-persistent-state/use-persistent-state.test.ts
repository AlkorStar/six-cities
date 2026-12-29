import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest';
import {renderHook, act} from '@testing-library/react';
import {usePersistentState} from './use-persistent-state';

const isString = (value: unknown): value is string => typeof value === 'string';

describe('usePersistentState', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('возвращает initialValue, если в localStorage ничего нет', () => {
    const {result} = renderHook(() => usePersistentState('test', 'initial', isString));
    expect(result.current[0]).toBe('initial');
  });

  it('восстанавливает значение из localStorage', () => {
    window.localStorage.setItem('six-cities-test', JSON.stringify('saved'));
    const {result} = renderHook(() => usePersistentState('test', 'initial', isString));
    expect(result.current[0]).toBe('saved');
  });

  it('записывает значение в localStorage', () => {
    const {result} = renderHook(() => usePersistentState('test', 'initial', isString));
    act(() => {
      result.current[1]('new');
    });
    expect(result.current[0]).toBe('new');
    expect(window.localStorage.getItem('six-cities-test')).toBe(JSON.stringify('new'));
  });

  it('возвращает initialValue при битом JSON', () => {
    window.localStorage.setItem('six-cities-test', '{invalid');
    const {result} = renderHook(() => usePersistentState('test', 'initial', isString));
    expect(result.current[0]).toBe('initial');
  });

  it('возвращает initialValue при данных не той формы', () => {
    window.localStorage.setItem('six-cities-test', JSON.stringify(42));
    const {result} = renderHook(() => usePersistentState('test', 'initial', isString));
    expect(result.current[0]).toBe('initial');
  });

  it('не падает при ошибке setItem', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    const {result} = renderHook(() => usePersistentState('test', 'initial', isString));
    expect(() => {
      act(() => {
        result.current[1]('new');
      });
    }).not.toThrow();
    expect(result.current[0]).toBe('new');
  });

  it('подхватывает изменения из другой вкладки (событие storage)', () => {
    const {result} = renderHook(() => usePersistentState('test', 'initial', isString));
    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: 'six-cities-test',
          newValue: JSON.stringify('from-other-tab'),
        }),
      );
    });
    expect(result.current[0]).toBe('from-other-tab');
  });

  it('не реагирует на событие storage с другим ключом', () => {
    const {result} = renderHook(() => usePersistentState('test', 'initial', isString));
    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: 'six-cities-other',
          newValue: JSON.stringify('other'),
        }),
      );
    });
    expect(result.current[0]).toBe('initial');
  });

  it('при смене key не утаскивает чужой черновик', () => {
    window.localStorage.setItem('six-cities-first', JSON.stringify('first-value'));
    window.localStorage.setItem('six-cities-second', JSON.stringify('second-value'));
    const {result, rerender} = renderHook(
      ({key}) => usePersistentState(key, 'initial', isString),
      {initialProps: {key: 'first'}},
    );
    expect(result.current[0]).toBe('first-value');

    rerender({key: 'second'});
    expect(result.current[0]).toBe('second-value');
  });

  it('событие storage с newValue = null сбрасывает к initialValue', () => {
    const {result} = renderHook(() => usePersistentState('test', 'initial', isString));
    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: 'six-cities-test',
          newValue: null,
        }),
      );
    });
    expect(result.current[0]).toBe('initial');
  });

  it('событие storage с битым JSON игнорируется', () => {
    const {result} = renderHook(() => usePersistentState('test', 'initial', isString));
    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: 'six-cities-test',
          newValue: '{invalid',
        }),
      );
    });
    expect(result.current[0]).toBe('initial');
  });

  it('событие storage с данными не той формы игнорируется', () => {
    const {result} = renderHook(() => usePersistentState('test', 'initial', isString));
    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: 'six-cities-test',
          newValue: JSON.stringify(42),
        }),
      );
    });
    expect(result.current[0]).toBe('initial');
  });
});
