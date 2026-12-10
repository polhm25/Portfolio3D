import { useEffect, useState } from 'react';

/**
 * Keeps modal content mounted during exit so fade/scale CSS transitions complete.
 */
export function useAnimatedModal<T>(item: T | null, durationMs = 320) {
  const [rendered, setRendered] = useState<T | null>(item);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (item) {
      setRendered(item);
      let frame2 = 0;
      const frame1 = requestAnimationFrame(() => {
        frame2 = requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        cancelAnimationFrame(frame1);
        cancelAnimationFrame(frame2);
      };
    }
    setVisible(false);
    const timer = window.setTimeout(() => setRendered(null), durationMs);
    return () => window.clearTimeout(timer);
  }, [item, durationMs]);

  return { rendered, visible };
}
