import {useCallback} from 'react';
import {useSearchParams} from 'react-router';

type Parse<T> = (raw: string | null) => T;

export function useUrlState<T>(
  name: string,
  defaultValue: T,
  parse: Parse<T>,
): [T, (value: T, options?: {replace?: boolean}) => void] {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawValue = searchParams.get(name);
  const value = parse(rawValue);

  const setValue = useCallback(
    (nextValue: T, options?: {replace?: boolean}) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          const stringValue = String(nextValue);
          if (stringValue === String(defaultValue)) {
            next.delete(name);
          } else {
            next.set(name, stringValue);
          }
          return next;
        },
        {replace: options?.replace ?? false},
      );
    },
    [name, defaultValue, setSearchParams],
  );

  return [value, setValue];
}
