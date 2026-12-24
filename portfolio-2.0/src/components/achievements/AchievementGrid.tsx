import type { AchievementCategory, AchievementItem } from '../../data/achievements';
import type { ComicItem } from '../comic/ComicGrid';
import ItemGrid from '../ItemGrid';

function toItem(a: AchievementItem): ComicItem {
  return {
    title: a.title,
    subtitle: a.date,
    badge: a.growthAspect,
    cover: a,
    description: a.description,
    tags: [],
    actions: a.link ? [{ key: 'E', label: a.linkLabel || 'View', href: a.link }] : [],
    shape: a.shape,
  };
}

export default function AchievementGrid({ category }: { category: AchievementCategory }) {
  return <ItemGrid items={category.items.map(toItem)} label={category.category} />;
}
