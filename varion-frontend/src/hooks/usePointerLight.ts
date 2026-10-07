import { useRef, useCallback } from 'react';

export const usePointerLight = () => {
  const elementRef = useRef<HTMLDivElement | null>(null);
  const rafId = useRef<number | null>(null);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = elementRef.current;
    if (!el) return;

    if (rafId.current) cancelAnimationFrame(rafId.current);

    rafId.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);
      el.style.setProperty('--pointer-opacity', '1');
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    const el = elementRef.current;
    if (!el) return;
    el.style.setProperty('--pointer-opacity', '0');
  }, []);

  return { elementRef, handlePointerMove, handlePointerLeave };
};
