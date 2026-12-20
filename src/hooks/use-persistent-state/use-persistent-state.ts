import {useCallback, useEffect, useState} from 'react';
import {PREFIX} from '../../constants';

type Validator<T> = (value: unknown) => value is T;
type SetState<T> = (value: T | ((prev: T) => T)) => void;
const isUpdater = <T>(value: T | ((prev: T) => T)): value is (prev: T) => T =>
  typeof value === 'function';

function getStorageKey(key: string): string {
  return `${PREFIX}-${key}`;
}

export function usePersistentState<T>(
  key: string,
  initialValue: T,
  validate: Validator<T>,
): [T, SetState<T>] {
  const storageKey = getStorageKey(key);

  const readValue = useCallback((): T => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw === null) {
        return initialValue;
      }
      const parsed: unknown = JSON.parse(raw);
      if (validate(parsed)) {
        return parsed;
      }
      return initialValue;
    } catch {
      return initialValue;
    }
  }, [storageKey, initialValue, validate]);

  const [state, setState] = useState<T>(() => readValue());
  const [prevKey, setPrevKey] = useState<string>(key);

  if (key !== prevKey) {
    setPrevKey(key);
    setState(readValue());
  }

  const setPersistentState = useCallback(
    (value: T | ((prev: T) => T)) => {
      setState((prev) => {
        const next: T = isUpdater(value) ? value(prev) : value;
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // Ошибка записи — не роняем приложение
        }
        return next;
      });
    },
    [storageKey],
  );

  useEffect(() => {
    const handleStorage = (evt: StorageEvent) => {
      if (evt.key !== storageKey) {
        return;
      }
      if (evt.newValue === null) {
        setState(initialValue);
        return;
      }
      try {
        const parsed: unknown = JSON.parse(evt.newValue);
        if (validate(parsed)) {
          setState(parsed);
        }
      } catch {
        // Битый JSON — игнорируем
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
    };
  }, [storageKey, initialValue, validate]);

  return [state, setPersistentState];
}
