import { useState, useEffect } from 'react';

export const useReducedMotion = () => {
  const [systemReducedMotion, setSystemReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [inAppReducedMotion, setInAppReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem('varion_reduce_motion') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setSystemReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const toggleInAppReducedMotion = () => {
    setInAppReducedMotion(prev => {
      const next = !prev;
      try {
        sessionStorage.setItem('varion_reduce_motion', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const isReducedMotion = systemReducedMotion || inAppReducedMotion;

  return { isReducedMotion, inAppReducedMotion, toggleInAppReducedMotion };
};
