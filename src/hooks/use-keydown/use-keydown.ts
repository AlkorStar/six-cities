import {useEffect, useRef} from 'react';

export function useKeydown(
  key: string,
  handler: (evt: KeyboardEvent) => void,
  isActive: boolean,
): void {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    if (!isActive) {
      return () => undefined;
    }

    const handleKeyDown = (evt: KeyboardEvent) => {
      if (evt.key === key) {
        handlerRef.current(evt);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [key, isActive]);
}
