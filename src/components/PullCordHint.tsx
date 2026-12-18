import { motion, useReducedMotion } from 'framer-motion';

interface PullCordHintProps {
  dropped: boolean;
}

interface FallingBlock {
  char: string;
  delay: number;
  dropY: number;
  driftX: number;
  rotate: number;
}

// Fast right-to-left cascade so pulling the cord feels like knocking letter blocks off a ledge
const BLOCKS: FallingBlock[] = [
  { char: 't', delay: 0.2, dropY: 165, driftX: -18, rotate: -38 },
  { char: 'i', delay: 0.16, dropY: 148, driftX: -10, rotate: 28 },
  { char: 'r', delay: 0.12, dropY: 172, driftX: -6, rotate: -46 },
  { char: 'a', delay: 0.08, dropY: 156, driftX: 4, rotate: 34 },
  { char: 'm', delay: 0.04, dropY: 168, driftX: 10, rotate: -30 },
  { char: 'e', delay: 0, dropY: 152, driftX: 16, rotate: 44 }
];

const FALL_EASE: [number, number, number, number] = [0.55, 0.055, 0.675, 0.19];

export default function PullCordHint({ dropped }: PullCordHintProps) {
  const shouldReduceMotion = useReducedMotion();

  if (dropped && shouldReduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      style={{
        top: '158px',
        right: 'calc(var(--pullcord-right, 0.75rem) + 52px)',
        zIndex: 'var(--pullcord-z, 35)'
      }}
      className="pointer-events-none select-none fixed flex items-center gap-1.5 text-[var(--theme-fg-muted)]"
    >
      <span className="inline-flex items-baseline font-serif italic text-[13px] sm:text-sm leading-none tracking-tight">
        {BLOCKS.map((block, index) => (
          <motion.span
            key={`${block.char}-${index}`}
            initial={{ y: 0, x: 0, rotate: 0, opacity: 0.9 }}
            animate={
              dropped
                ? {
                    y: block.dropY,
                    x: block.driftX,
                    rotate: block.rotate,
                    opacity: [0.9, 0.9, 0]
                  }
                : { y: 0, x: 0, rotate: 0, opacity: 0.9 }
            }
            transition={
              dropped
                ? {
                    duration: 0.42,
                    delay: block.delay,
                    ease: FALL_EASE,
                    opacity: {
                      duration: 0.42,
                      delay: block.delay,
                      times: [0, 0.72, 1]
                    }
                  }
                : { duration: 0.25 }
            }
            className="inline-block origin-center will-change-transform"
          >
            {block.char}
          </motion.span>
        ))}
      </span>

      {/* Tiny curved arrow pointing to the PullCord knob */}
      <motion.svg
        width="18"
        height="14"
        viewBox="0 0 22 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ y: 0, x: 0, rotate: 0, opacity: 0.75 }}
        animate={
          dropped
            ? {
                y: 144,
                x: 20,
                rotate: 62,
                opacity: [0.75, 0.75, 0]
              }
            : { y: 0, x: 0, rotate: 0, opacity: 0.75 }
        }
        transition={
          dropped
            ? {
                duration: 0.36,
                delay: 0,
                ease: FALL_EASE,
                opacity: { duration: 0.36, times: [0, 0.7, 1] }
              }
            : { duration: 0.25 }
        }
        className="shrink-0 translate-y-[2px] origin-center will-change-transform"
      >
        <path
          d="M1 9C6 5 12 4.5 19.5 7.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M15.5 3.5L20 7.6L14.5 10.2"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
    </div>
  );
}
