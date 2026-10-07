import { useMemo } from 'react';

export const useAdaptiveQuality = () => {
  return useMemo(() => {
    if (typeof window === 'undefined') {
      return { dpr: 1, particleCountMultiplier: 1, isLowPower: false };
    }

    const isMobile = window.innerWidth < 768;
    const concurrency = navigator.hardwareConcurrency || 4;
    // @ts-expect-error deviceMemory is non-standard but supported in Chromium
    const memory = navigator.deviceMemory || 4;

    const isLowPower = concurrency <= 2 || memory <= 2;
    const dpr = isMobile ? Math.min(window.devicePixelRatio, 1.5) : Math.min(window.devicePixelRatio, 2);
    const particleCountMultiplier = isLowPower ? 0.35 : isMobile ? 0.5 : 1;

    return {
      dpr,
      particleCountMultiplier,
      isLowPower,
      isMobile
    };
  }, []);
};
