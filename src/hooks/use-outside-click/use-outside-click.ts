import {useEffect, useEffectEvent} from 'react';

export function useOutsideClick(
  ref: React.RefObject<HTMLElement | null>,
  handler: () => void,
  isActive: boolean,
): void {
  const onOutsideClick = useEffectEvent(() => {
    handler();
  });

  useEffect(() => {
    if (!isActive) {
      return () => undefined;
    }

    const handleMouseDown = (evt: MouseEvent) => {
      const element = ref.current;
      if (element && evt.target instanceof Node && !element.contains(evt.target)) {
        onOutsideClick();
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [ref, isActive]);
}
