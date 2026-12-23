import {useEffect, useEffectEvent} from 'react';

export function useKeydown(
  key: string,
  handler: (evt: KeyboardEvent) => void,
  isActive: boolean,
): void {
  const onKey = useEffectEvent((evt: KeyboardEvent) => {
    handler(evt);
  });

  useEffect(() => {
    if (!isActive) {
      return () => undefined;
    }

    const handleKeyDown = (evt: KeyboardEvent) => {
      if (evt.key === key) {
        onKey(evt);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [key, isActive]);
}
