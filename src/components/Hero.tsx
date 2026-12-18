import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import RingFlow from './RingFlow';
import BreathingText from './BreathingText';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [waveId, setWaveId] = useState(0);
  const lastTriggerRef = useRef(0);

  const triggerWave = () => {
    const now = performance.now();
    if (now - lastTriggerRef.current < 900) return;
    lastTriggerRef.current = now;
    setWaveId((prev) => prev + 1);
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  });

  const accentBadgeX = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const accentBadgeY = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const accentBadgeRotate = useTransform(scrollYProgress, [0, 1], [0, 32]);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden bg-[var(--theme-bg)] px-5 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-16 lg:px-10 transition-colors duration-400"
    >
      {/* Fluid diagonal living serpentine ribbon in Aqua Splash */}
      <RingFlow containerRef={sectionRef} />

      {/* Decorative accent mark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        {/* Hand-drawn starburst accent mark */}
        <motion.svg
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={
            shouldReduceMotion
              ? undefined
              : { x: accentBadgeX, y: accentBadgeY, rotate: accentBadgeRotate }
          }
          className="hidden lg:block absolute right-[24%] top-[20%] w-12 h-12 opacity-75 text-[var(--theme-fg)]"
        >
          <path
            d="M40 6L46 28L68 18L54 37L75 46L52 49L58 72L40 55L22 72L28 49L5 46L26 37L12 18L34 28L40 6Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </motion.svg>
      </div>

      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl">
        {/* Expressive staggered sans + serif italic display headline reacting to hover or tap */}
        <h1
          id="hero-title"
          onMouseEnter={triggerWave}
          onClick={triggerWave}
          className="font-display font-semibold tracking-[-0.035em] text-[var(--theme-fg)] cursor-pointer select-none transition-colors duration-400"
          style={{
            fontSize: 'clamp(2.9rem, 8.6vw, 6.6rem)',
            lineHeight: 0.98
          }}
        >
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.06, ease: EASE_OUT_EXPO }}
            >
              <BreathingText
                waveId={waveId}
                staggerDuration={0.045}
                fromFontVariationSettings="'wght' 600, 'opsz' 72"
                toFontVariationSettings="'wght' 280, 'opsz' 24"
                transition={{ duration: 1.05, ease: 'easeInOut' }}
              >
                Diseño, redes
              </BreathingText>
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-4 lg:pl-[9%]">
            <motion.span
              className="block"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.16, ease: EASE_OUT_EXPO }}
            >
              <span className="font-serif italic font-normal text-[var(--theme-fg-soft)] mr-2 sm:mr-3">
                &amp;
              </span>
              <span className="font-serif italic font-normal tracking-[-0.02em] text-[var(--theme-fg)] underline decoration-[var(--theme-fg)] decoration-[3px] underline-offset-[10px]">
                <BreathingText
                  waveId={waveId}
                  staggerDuration={0.045}
                  delayOffset={0.28}
                  fromFontVariationSettings="'wght' 460"
                  toFontVariationSettings="'wght' 780"
                  transition={{ duration: 1.05, ease: 'easeInOut' }}
                >
                  diplomacia.
                </BreathingText>
              </span>
            </motion.span>
          </span>
        </h1>

        {/* Asymmetric editorial subtitle + actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3, ease: EASE_OUT_EXPO }}
          className="mt-10 flex flex-col gap-8 sm:mt-12 lg:grid lg:grid-cols-12 lg:items-end lg:gap-6"
        >
          <p className="lg:col-span-6 lg:col-start-2 max-w-xl text-base sm:text-[17px] leading-[1.68] text-[var(--theme-fg-soft)]">
            Cofundador de identidad visual y contenidos en{' '}
            <span className="text-[var(--theme-fg)] font-semibold">Veltro</span> y
            estudiante de segundo año de Relaciones Internacionales en la{' '}
            <span className="text-[var(--theme-fg)] font-semibold">UCCuyo</span>. Cruzo
            mirada editorial, comunicación cercana y código liviano.
          </p>

          <div className="lg:col-span-4 lg:col-start-9 flex flex-wrap items-center lg:justify-end gap-6">
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--theme-btn-bg)] px-6 py-3 text-sm font-semibold text-[var(--theme-btn-fg)] whitespace-nowrap transition-colors hover:bg-[var(--theme-btn-hover-bg)] hover:text-[var(--theme-btn-hover-fg)]"
            >
              Hablemos
            </a>
            <a
              href="#work"
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--theme-fg)] whitespace-nowrap transition-opacity hover:opacity-70"
            >
              Ver obra
              <ArrowDownRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
