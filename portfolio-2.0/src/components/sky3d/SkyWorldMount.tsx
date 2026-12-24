'use client';

import dynamic from 'next/dynamic';
import SceneBoundary from '../SceneBoundary';
import styles from './SkyWorld.module.css';

const fallback = <div className={styles.fallback} aria-hidden="true" />;

/* WebGL is browser-only, so the scene is loaded client-side with a gradient
   sampled from its opening frame painted in its place until it arrives. */
const SkyWorld = dynamic(() => import('./SkyWorld'), {
  ssr: false,
  loading: () => fallback,
});

export default function SkyWorldMount() {
  return (
    <SceneBoundary fallback={fallback}>
      <SkyWorld />
    </SceneBoundary>
  );
}
