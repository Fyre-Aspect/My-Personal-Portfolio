import { projects, type Project } from '../../data/projects';
import type { ComicItem, ComicAction } from '../comic/ComicGrid';
import ItemGrid from '../ItemGrid';

function toItem(p: Project): ComicItem {
  const actions: ComicAction[] = [];
  if (p.liveUrl) actions.push({ key: 'E', label: p.demoLabel || 'Live Demo', href: p.liveUrl });
  if (p.githubUrl) actions.push({ key: 'Q', label: 'Code', href: p.githubUrl });
  if (p.videoUrl) actions.push({ key: 'X', label: 'Video', href: p.videoUrl });
  return {
    title: p.title,
    subtitle: p.role,
    badge: p.status ?? null,
    cover: p,
    description: p.description,
    tags: p.technologies,
    actions,
    shape: p.size,
  };
}

export default function ProjectGrid() {
  return <ItemGrid items={projects.map(toItem)} label="Projects" />;
}
