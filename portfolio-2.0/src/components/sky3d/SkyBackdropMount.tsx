'use client';

import dynamic from 'next/dynamic';
import SceneBoundary from '../SceneBoundary';
import styles from './SkyWorld.module.css';

const fallback = <div className={styles.fallbackWarm} aria-hidden="true" />;

/* WebGL is browser-only, so the content-page sky is loaded client-side with a
   gradient sampled from the scene painted in its place until it arrives. */
const SkyBackdrop = dynamic(() => import('./SkyBackdrop'), {
  ssr: false,
  loading: () => fallback,
});

export default function SkyBackdropMount() {
  return (
    <SceneBoundary fallback={fallback}>
      <SkyBackdrop />
    </SceneBoundary>
  );
}
