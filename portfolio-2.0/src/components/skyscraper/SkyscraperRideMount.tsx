'use client';

import dynamic from 'next/dynamic';
import SceneBoundary from '../SceneBoundary';
import styles from './SkyscraperRide.module.css';

const fallback = <div className={styles.fallback} aria-hidden="true" />;

// Client-only: the climb is a WebGL canvas that reads window scroll, so it must
// never render on the server. The gradient fills the viewport until the chunk +
// GLB arrive (and on devices without WebGL).
const SkyscraperRide = dynamic(() => import('./SkyscraperRide'), {
  ssr: false,
  loading: () => fallback,
});

export default function SkyscraperRideMount() {
  return (
    <SceneBoundary fallback={fallback}>
      <SkyscraperRide />
    </SceneBoundary>
  );
}
