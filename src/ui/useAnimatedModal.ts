import { useEffect, useState } from 'react';

/**
 * Keeps modal content mounted during exit so zoom-out CSS transitions complete.
 */
export function useAnimatedModal<T>(item: T | null, durationMs = 220) {
  const [rendered, setRendered] = useState<T | null>(item);
  const [visible, setVisible] = useState(Boolean(item));

  useEffect(() => {
    if (item) {
      setRendered(item);
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    setVisible(false);
    const timer = window.setTimeout(() => setRendered(null), durationMs);
    return () => window.clearTimeout(timer);
  }, [item, durationMs]);

  return { rendered, visible };
}
