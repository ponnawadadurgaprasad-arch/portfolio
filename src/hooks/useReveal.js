import { useEffect, useRef, useState } from 'react';

/**
 * Reveals an element once when it scrolls into view.
 * Falls back immediately to visible when reduced motion is enabled.
 */
export function useReveal(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (isVisible) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      {
        threshold: options.threshold ?? 0.05,
        rootMargin: options.rootMargin ?? '0px 0px -32px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, options.rootMargin, options.threshold]);

  return { ref, isVisible };
}
