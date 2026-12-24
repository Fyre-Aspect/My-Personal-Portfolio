'use client';

import { useCallback, useRef, useState } from 'react';

/**
 * Tracks which card of a horizontal scroll-snap track sits nearest the centre.
 * Cards are the track's children marked with a `data-card` index; anything else
 * in the track is ignored.
 */
export function useSnapIndex() {
  const trackRef = useRef<HTMLDivElement>(null);
  const ticking = useRef(false);
  const [active, setActive] = useState(0);

  const onScroll = useCallback(() => {
    if (ticking.current) return;
    ticking.current = true;
    requestAnimationFrame(() => {
      ticking.current = false;
      const track = trackRef.current;
      if (!track) return;
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      for (const child of Array.from(track.children)) {
        const el = child as HTMLElement;
        if (el.dataset.card === undefined) continue;
        const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = Number(el.dataset.card);
        }
      }
      setActive(best);
    });
  }, []);

  return { trackRef, active, onScroll };
}
