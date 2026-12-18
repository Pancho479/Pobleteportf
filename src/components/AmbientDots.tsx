import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface DotConfig {
  id: number;
  size: number;
  initialTop: number;
  initialLeft: number;
  peakOpacity: number;
  initialDelay: number;
}

// Balanced initial scatter of 28 translucent dots across the viewport
const INITIAL_DOTS: DotConfig[] = [
  { id: 0, size: 12, initialTop: 10, initialLeft: 8, peakOpacity: 0.24, initialDelay: 0.1 },
  { id: 1, size: 16, initialTop: 18, initialLeft: 76, peakOpacity: 0.2, initialDelay: 0.7 },
  { id: 2, size: 10, initialTop: 32, initialLeft: 28, peakOpacity: 0.26, initialDelay: 1.3 },
  { id: 3, size: 18, initialTop: 44, initialLeft: 88, peakOpacity: 0.17, initialDelay: 0.4 },
  { id: 4, size: 14, initialTop: 60, initialLeft: 14, peakOpacity: 0.22, initialDelay: 1.1 },
  { id: 5, size: 12, initialTop: 72, initialLeft: 62, peakOpacity: 0.24, initialDelay: 1.9 },
  { id: 6, size: 16, initialTop: 84, initialLeft: 24, peakOpacity: 0.19, initialDelay: 0.6 },
  { id: 7, size: 11, initialTop: 14, initialLeft: 52, peakOpacity: 0.22, initialDelay: 1.6 },
  { id: 8, size: 15, initialTop: 40, initialLeft: 6, peakOpacity: 0.21, initialDelay: 0.9 },
  { id: 9, size: 13, initialTop: 56, initialLeft: 44, peakOpacity: 0.25, initialDelay: 0.2 },
  { id: 10, size: 17, initialTop: 88, initialLeft: 82, peakOpacity: 0.18, initialDelay: 2.1 },
  { id: 11, size: 10, initialTop: 28, initialLeft: 92, peakOpacity: 0.23, initialDelay: 1.2 },
  { id: 12, size: 14, initialTop: 66, initialLeft: 74, peakOpacity: 0.2, initialDelay: 2.4 },
  { id: 13, size: 12, initialTop: 6, initialLeft: 36, peakOpacity: 0.22, initialDelay: 0.8 },
  { id: 14, size: 9, initialTop: 22, initialLeft: 18, peakOpacity: 0.25, initialDelay: 1.4 },
  { id: 15, size: 15, initialTop: 36, initialLeft: 64, peakOpacity: 0.19, initialDelay: 0.3 },
  { id: 16, size: 11, initialTop: 50, initialLeft: 34, peakOpacity: 0.24, initialDelay: 2.2 },
  { id: 17, size: 19, initialTop: 76, initialLeft: 48, peakOpacity: 0.16, initialDelay: 1.0 },
  { id: 18, size: 13, initialTop: 92, initialLeft: 12, peakOpacity: 0.22, initialDelay: 1.7 },
  { id: 19, size: 10, initialTop: 12, initialLeft: 90, peakOpacity: 0.25, initialDelay: 0.5 },
  { id: 20, size: 14, initialTop: 46, initialLeft: 58, peakOpacity: 0.21, initialDelay: 2.0 },
  { id: 21, size: 12, initialTop: 64, initialLeft: 94, peakOpacity: 0.23, initialDelay: 1.5 },
  { id: 22, size: 16, initialTop: 80, initialLeft: 6, peakOpacity: 0.18, initialDelay: 0.2 },
  { id: 23, size: 9, initialTop: 26, initialLeft: 46, peakOpacity: 0.27, initialDelay: 2.6 },
  { id: 24, size: 15, initialTop: 54, initialLeft: 78, peakOpacity: 0.2, initialDelay: 0.9 },
  { id: 25, size: 11, initialTop: 70, initialLeft: 36, peakOpacity: 0.24, initialDelay: 1.8 },
  { id: 26, size: 13, initialTop: 38, initialLeft: 22, peakOpacity: 0.22, initialDelay: 0.6 },
  { id: 27, size: 17, initialTop: 90, initialLeft: 60, peakOpacity: 0.17, initialDelay: 2.3 }
];

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function VanishingDot({
  dot,
  reduced
}: {
  dot: DotConfig;
  reduced: boolean;
}) {
  const [cycle, setCycle] = useState({
    key: 0,
    top: dot.initialTop,
    left: dot.initialLeft,
    driftX: randomBetween(-24, 24),
    driftY: randomBetween(-30, 30),
    duration: randomBetween(2.6, 4.8),
    delay: dot.initialDelay
  });

  useEffect(() => {
    if (reduced) return;

    const totalMs = (cycle.delay + cycle.duration) * 1000 + randomBetween(120, 700);
    const timer = window.setTimeout(() => {
      // Relocate only after the dot has completely faded to opacity 0
      setCycle((prev) => ({
        key: prev.key + 1,
        top: randomBetween(5, 93),
        left: randomBetween(4, 94),
        driftX: randomBetween(-28, 28),
        driftY: randomBetween(-34, 34),
        duration: randomBetween(2.6, 4.8),
        delay: randomBetween(0.05, 0.45)
      }));
    }, totalMs);

    return () => window.clearTimeout(timer);
  }, [cycle.key, cycle.delay, cycle.duration, reduced]);

  if (reduced) {
    return (
      <span
        style={{
          top: `${dot.initialTop}%`,
          left: `${dot.initialLeft}%`,
          width: `${dot.size}px`,
          height: `${dot.size}px`,
          opacity: dot.peakOpacity * 1.4
        }}
        className="absolute rounded-full bg-[#85CED1]"
      />
    );
  }

  return (
    <motion.span
      key={cycle.key}
      style={{
        top: `${cycle.top}%`,
        left: `${cycle.left}%`,
        width: `${dot.size}px`,
        height: `${dot.size}px`
      }}
      initial={{
        opacity: 0,
        scale: 0.5,
        x: 0,
        y: 0
      }}
      animate={{
        opacity: [0, dot.peakOpacity * 2.1, dot.peakOpacity * 1.8, 0],
        scale: [0.5, 1, 1.08, 0.48],
        x: [0, cycle.driftX * 0.45, cycle.driftX * 0.85, cycle.driftX],
        y: [0, cycle.driftY * 0.45, cycle.driftY * 0.85, cycle.driftY]
      }}
      transition={{
        duration: cycle.duration,
        delay: cycle.delay,
        times: [0, 0.34, 0.66, 1],
        ease: 'easeInOut'
      }}
      className="absolute rounded-full bg-[#85CED1] will-change-transform"
    />
  );
}

export default function AmbientDots() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      style={{ opacity: 'var(--theme-dot-scale)' }}
      className="pointer-events-none select-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-400"
    >
      {INITIAL_DOTS.map((dot) => (
        <VanishingDot
          key={dot.id}
          dot={dot}
          reduced={Boolean(shouldReduceMotion)}
        />
      ))}
    </div>
  );
}
