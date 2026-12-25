'use client';

import { useSnapIndex } from '../../hooks/useSnapIndex';
import type { ComicItem } from '../comic/ComicGrid';
import Cover from '../Cover';
import styles from './CardDeck.module.css';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * The phone version of the bento grid: a native scroll-snap row of cards. Every
 * card is as tall as the longest one, so no text is ever clipped.
 */
export default function CardDeck({ items, label }: { items: ComicItem[]; label: string }) {
  const { trackRef, active, onScroll } = useSnapIndex();

  return (
    <div className={styles.deck}>
      <div className={styles.bar}>
        <span className={styles.counter} aria-hidden="true">
          <span className={styles.counterActive}>{pad(active + 1)}</span>
          {' / '}
          {pad(items.length)}
        </span>
        <span className={styles.hint}>swipe →</span>
      </div>

      <div className={styles.track} ref={trackRef} onScroll={onScroll} role="region" aria-label={label} tabIndex={0}>
        {items.map((item, i) => (
          <article key={item.title} className={styles.card} data-card={i}>
            <div className={styles.media}>
              <Cover cover={item.cover} alt={item.title} sizes="(max-width: 768px) 84vw, 420px" />
              {item.badge && <span className={styles.badge}>{item.badge}</span>}
            </div>

            <div className={styles.body}>
              <span className={styles.role}>{item.subtitle}</span>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.desc}>{item.description}</p>

              {item.tags.length > 0 && (
                <div className={styles.tags}>
                  {item.tags.map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
              )}

              {item.actions.length > 0 && (
                <div className={styles.links}>
                  {item.actions.map((a, n) => (
                    <a
                      key={a.key}
                      className={`glassBtn ${n === 0 ? 'accent' : 'ghost'} ${styles.link}`}
                      href={a.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {a.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
