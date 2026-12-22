import {useEffect, useRef} from 'react';

export function useOutsideClick(
  ref: React.RefObject<HTMLElement | null>,
  handler: () => void,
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

    const handleMouseDown = (evt: MouseEvent) => {
      const element = ref.current;
      if (element && evt.target instanceof Node && !element.contains(evt.target)) {
        handlerRef.current();
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [ref, isActive]);
}
