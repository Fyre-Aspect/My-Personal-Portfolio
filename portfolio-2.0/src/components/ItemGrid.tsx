'use client';

import { useIsMobile } from '../hooks/useIsMobile';
import ComicGrid, { type ComicItem } from './comic/ComicGrid';
import CardDeck from './deck/CardDeck';

/**
 * Projects and achievements share one layout: the bento grid with hover panels
 * where there is a cursor, and a swipeable deck with everything spelled out on
 * phones, where hover doesn't exist.
 */
export default function ItemGrid({ items, label }: { items: ComicItem[]; label: string }) {
  const isMobile = useIsMobile();
  return isMobile ? <CardDeck items={items} label={label} /> : <ComicGrid items={items} label={label} />;
}
