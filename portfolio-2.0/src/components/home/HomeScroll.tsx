'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import type { CoverSource } from '../../data/cover';
import Cover from '../Cover';
import styles from './HomeScroll.module.css';
import CityFinale from './CityFinale';

type Feature = CoverSource & {
  index: string;
  title: string;
  line: string;
  href: string;
  external?: boolean;
};

const FEATURED_PROJECTS: Feature[] = [
  {
    index: 'Project 01',
    title: 'Saliency-Aware Codec',
    line: 'A video codec that shrinks surveillance footage by 81% without touching the parts that matter. 2nd in Computer Science at STEAM ICAC 2026, University of Toronto.',
    image: '/Medal.png',
    href: 'https://github.com/SaiAmartya/steam-icac-2026',
    external: true,
  },
  {
    index: 'Project 02',
    title: 'Salvo',
    line: 'A drone that spots someone in distress in the water, drops a flotation device and alerts the nearest lifeguard. Backed by a $1,000 grant, prototype in progress.',
    image: '/Salvo Drone.jpg',
    href: 'https://github.com/Fyre-Aspect/SALVO',
    external: true,
  },
  {
    index: 'Project 03',
    title: 'MechMania Controller',
    line: 'Wrote the wireless ESP32 firmware and led the handheld controller build. Our robot went undefeated through a 12-team tournament.',
    image: '/Mechmania.jpg',
    href: '/projects',
  },
];

const FEATURED_EXPERIENCES: Feature[] = [
  {
    index: 'Experience 01',
    title: 'FIRST Tech Challenge',
    line: 'Our rookie team won the Innovate Award at the Waterloo Qualifier. I worked on turret ideas in CAD and the bearings that let it rotate.',
    image: '/FTC Robot.jpg',
    href: '/activities',
  },
  {
    index: 'Experience 02',
    title: 'Device Intern, GAE',
    line: 'Designing a Raspberry Pi data acquisition device from end to end: sensors, wiring, enclosure and software, with every version checked in MATLAB.',
    image: '/Raspberry Pi.jpg',
    href: '/activities',
  },
  {
    index: 'Experience 03',
    title: 'UWaterloo Geotechnical Lab',
    line: 'Spent 120 hours prepping and testing soil samples for a study on clay barriers, running heat conduction and stress-strain tests.',
    image: '/UW Pic 1.jpg',
    href: '/activities',
  },
];

/* Drives a scroll-linked 3D entrance: the element flies up out of depth and
   settles flat as it reaches the middle of the viewport, the same "coming
   toward you" language as the cloud dive, so the page reads as one descent. */
function useDepthEntrance(amount = 1) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.5 });
  const opacity = useTransform(p, [0, 0.6], [0, 1]);
  const y = useTransform(p, [0, 1], [110 * amount, 0]);
  const z = useTransform(p, [0, 1], [-260 * amount, 0]);
  const rotateX = useTransform(p, [0, 1], [14 * amount, 0]);
  const scale = useTransform(p, [0, 1], [0.9, 1]);
  return { ref, style: { opacity, y, z, rotateX, scale } as const };
}

function Suspense({ children }: { children: React.ReactNode }) {
  const { ref, style } = useDepthEntrance(1.1);
  return (
    <div ref={ref} className={styles.suspenseStage}>
      <motion.h2 className={styles.suspense} style={style}>
        {children}
      </motion.h2>
    </div>
  );
}

function FeatureRow({ f, i }: { f: Feature; i: number }) {
  const flip = i % 2 === 1;
  const { ref, style } = useDepthEntrance(1);
  return (
    <div ref={ref} className={styles.featureStage}>
      <motion.div className={`${styles.feature} ${flip ? styles.flip : ''}`} style={style}>
        <div className={styles.featureMedia}>
          <Cover cover={f} alt={f.title} sizes="(max-width: 760px) 92vw, 480px" />
        </div>
        <div className={styles.featureText}>
          <span className={styles.kicker}>{f.index}</span>
          <h3 className={styles.featureTitle}>{f.title}</h3>
          <p className={styles.featureLine}>{f.line}</p>
          <Link
            href={f.href}
            className={`glassBtn accent ${styles.openLink}`}
            target={f.external ? '_blank' : undefined}
            rel={f.external ? 'noopener noreferrer' : undefined}
          >
            {f.external ? 'See the code' : 'Read more'}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default function HomeScroll() {
  const wrapRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <Suspense>Stuff I&apos;ve actually <em>shipped</em>.</Suspense>

      {FEATURED_PROJECTS.map((f, i) => (
        <FeatureRow key={f.title} f={f} i={i} />
      ))}

      <Suspense>Where I&apos;ve put in the <em>work</em>.</Suspense>

      {FEATURED_EXPERIENCES.map((f, i) => (
        <FeatureRow key={f.title} f={f} i={i} />
      ))}

      <CityFinale />
    </div>
  );
}
