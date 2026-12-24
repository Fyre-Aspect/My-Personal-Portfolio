import Image from 'next/image';
import type { CoverSource } from '../data/cover';
import styles from './Cover.module.css';

interface CoverProps {
  cover: CoverSource;
  alt: string;
  /** Rendered width hint, so phones never download a desktop-size photo. */
  sizes: string;
}

/** Fills its (positioned) parent with either a photo or a typographic mark. */
export default function Cover({ cover, alt, sizes }: CoverProps) {
  if (cover.image) {
    return <Image className={styles.photo} src={cover.image} alt={alt} fill sizes={sizes} draggable={false} />;
  }
  return (
    <div className={styles.mark} aria-hidden="true">
      <span>{cover.mark}</span>
    </div>
  );
}
