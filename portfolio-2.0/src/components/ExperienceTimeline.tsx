'use client';
import { useSnapIndex } from '../hooks/useSnapIndex';
import styles from './ExperienceTimeline.module.css';
import { TimelineCard } from './TimelineCard';
import { experiences, type ExperienceEntry } from '../data/experiences';

export interface TimelineEntry extends ExperienceEntry {
  side: 'left' | 'right';
}

// Compute left/right side derived from index
const timelineData: TimelineEntry[] = experiences.map((item, index) => ({
  ...item,
  side: index % 2 === 0 ? 'left' : 'right'
}));

const pad = (n: number) => String(n).padStart(2, '0');

export default function ExperienceTimeline() {
  // Phones scroll the track sideways, so they get an "n / total" readout.
  const { trackRef, active, onScroll } = useSnapIndex();

  return (
    <section className={styles.timelineWrapper}>
      <div className={styles.mobileBar}>
        <span className={styles.mobileCounter} aria-hidden="true">
          <span className={styles.mobileCounterActive}>{pad(active + 1)}</span>
          {' / '}
          {pad(timelineData.length)}
        </span>
        <span className={styles.mobileHint}>swipe →</span>
      </div>

      <div className={styles.track} ref={trackRef} onScroll={onScroll}>
        <div className={styles.spine}></div>
        {timelineData.map((entry, index) => (
          <TimelineCard key={index} entry={entry} index={index} />
        ))}
      </div>
    </section>
  );
}
