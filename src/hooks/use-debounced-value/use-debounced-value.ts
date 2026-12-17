/* eslint-disable react-hooks/refs --
   В useDebouncedCallback refs (fnRef, delayRef, timerIdRef, argsRef, debouncedRef)
   читаются и пишутся только внутри функций call/cancel/flush и эффектов,
   которые вызываются из обработчиков событий и эффектов, а не при рендере.
   Возвращаемая функция создаётся один раз и не влияет на разметку. */

import {useEffect, useLayoutEffect, useRef, useState} from 'react';

export function useDebouncedValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timerId);
    };
  }, [value, delay]);

  return debouncedValue;
}

export interface DebouncedFunction<Args extends unknown[]> {
  (...args: Args): void;
  cancel: () => void;
  flush: () => void;
}

export function useDebouncedCallback<Args extends unknown[]>(
  fn: (...args: Args) => void,
  delay: number,
): DebouncedFunction<Args> {
  const fnRef = useRef(fn);
  const delayRef = useRef(delay);
  const timerIdRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const argsRef = useRef<Args | null>(null);
  const debouncedRef = useRef<DebouncedFunction<Args> | null>(null);

  useLayoutEffect(() => {
    fnRef.current = fn;
    delayRef.current = delay;
  }, [fn, delay]);

  if (debouncedRef.current === null) {
    const call = (...args: Args): void => {
      argsRef.current = args;
      if (timerIdRef.current !== null) {
        clearTimeout(timerIdRef.current);
      }
      timerIdRef.current = setTimeout(() => {
        timerIdRef.current = null;
        const currentArgs = argsRef.current;
        argsRef.current = null;
        if (currentArgs !== null) {
          fnRef.current(...currentArgs);
        }
      }, delayRef.current);
    };

    const cancel = (): void => {
      if (timerIdRef.current !== null) {
        clearTimeout(timerIdRef.current);
        timerIdRef.current = null;
      }
      argsRef.current = null;
    };

    const flush = (): void => {
      if (timerIdRef.current !== null) {
        clearTimeout(timerIdRef.current);
        timerIdRef.current = null;
        const currentArgs = argsRef.current;
        argsRef.current = null;
        if (currentArgs !== null) {
          fnRef.current(...currentArgs);
        }
      }
    };

    // Безопасно: функция создаётся один раз при первом рендере и не влияет на разметку.
    // eslint-disable-next-line @eslint-react/purity
    debouncedRef.current = Object.assign(call, {cancel, flush});
  }

  useEffect(() => () => {
    debouncedRef.current?.cancel();
  }, []);

  return debouncedRef.current;
}
