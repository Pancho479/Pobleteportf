import { useEffect, useRef, type RefObject } from 'react';
import { useReducedMotion } from 'framer-motion';

interface RingFlowProps {
  containerRef?: RefObject<HTMLElement | null>;
}

const SAMPLES = 36;
const START_X = -560;
const WIDTH = 2560; // Spans -560 to 2000 so endpoints are always well beyond viewport corners
const BASE_Y = 380;

function computeWavePath(t: number): string {
  const pts: Array<[number, number]> = [];
  const step = WIDTH / SAMPLES;

  for (let i = 0; i <= SAMPLES; i++) {
    const x = START_X + i * step;
    const u = i / SAMPLES;
    // Organic multi-frequency serpentine wave along the local axis (rotated by CSS)
    const diagonal = (u - 0.5) * 90;
    const primary = Math.sin(u * Math.PI * 5.2 - t * 1.15) * 112;
    const secondary = Math.sin(u * Math.PI * 2.9 + t * 0.72) * 52;
    const breath = Math.cos(u * Math.PI * 2.1 - t * 0.55) * 28;
    const y = BASE_Y + diagonal + primary + secondary + breath;
    pts.push([x, y]);
  }

  // Smooth quadratic curve chain through all sampled points
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const midX = ((pts[i][0] + pts[i + 1][0]) * 0.5).toFixed(1);
    const midY = ((pts[i][1] + pts[i + 1][1]) * 0.5).toFixed(1);
    d += ` Q ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}, ${midX} ${midY}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
  return d;
}

const INITIAL_PATH = computeWavePath(0);

export default function RingFlow({ containerRef: _containerRef }: RingFlowProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;

    if (shouldReduceMotion) {
      pathEl.setAttribute('d', INITIAL_PATH);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      pathEl.setAttribute('d', computeWavePath(elapsed));
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      {/* Responsive width + angle so the ribbon crosses edge-to-edge cleanly on mobile portrait and desktop */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[240%] sm:w-[165%] lg:w-[132%] max-w-none h-auto shrink-0 rotate-[26deg] sm:rotate-[16deg] overflow-visible"
      >
        <path
          ref={pathRef}
          d={INITIAL_PATH}
          stroke="var(--theme-ribbon)"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            strokeOpacity: 'var(--theme-ribbon-opacity)',
            transition: 'stroke-opacity 0.4s ease'
          }}
          className="stroke-[92] sm:stroke-[108] lg:stroke-[118]"
        />
      </svg>
    </div>
  );
}
