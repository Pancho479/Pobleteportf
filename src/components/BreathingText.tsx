import { motion, useReducedMotion, type Transition } from 'framer-motion';

interface BreathingTextProps {
  children: string;
  className?: string;
  fromFontVariationSettings: string;
  toFontVariationSettings: string;
  transition?: Transition;
  staggerDuration?: number;
  staggerFrom?: 'first' | 'last' | 'center';
  waveId?: number;
  delayOffset?: number;
}

export default function BreathingText({
  children,
  className = '',
  fromFontVariationSettings,
  toFontVariationSettings,
  transition = { duration: 1.05, ease: 'easeInOut' },
  staggerDuration = 0.045,
  staggerFrom = 'first',
  waveId = 0,
  delayOffset = 0
}: BreathingTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const letters = children.split('');
  const total = letters.length;

  const getStaggerDelay = (index: number) => {
    if (staggerFrom === 'last') {
      return (total - 1 - index) * staggerDuration;
    }
    if (staggerFrom === 'center') {
      const center = (total - 1) / 2;
      return Math.abs(index - center) * staggerDuration;
    }
    return index * staggerDuration;
  };

  if (shouldReduceMotion || waveId === 0) {
    return (
      <span
        className={`inline-block ${className}`}
        style={{ fontVariationSettings: fromFontVariationSettings }}
      >
        {children}
      </span>
    );
  }

  return (
    <span className={`inline-block ${className}`} aria-label={children}>
      {letters.map((letter, index) => (
        <motion.span
          key={`${waveId}-${index}`}
          aria-hidden="true"
          className="inline-block whitespace-pre"
          initial={{ fontVariationSettings: fromFontVariationSettings }}
          animate={{
            fontVariationSettings: [
              fromFontVariationSettings,
              toFontVariationSettings,
              fromFontVariationSettings
            ]
          }}
          transition={{
            ...transition,
            delay: delayOffset + getStaggerDelay(index)
          }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
}
