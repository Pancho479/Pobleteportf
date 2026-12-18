import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { CONTACT } from '../data/projects';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Contacto() {
  const footerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end']
  });

  const leftMarkX = useTransform(scrollYProgress, [0, 1], [-24, 10]);
  const leftMarkRotate = useTransform(scrollYProgress, [0, 1], [-18, -6]);
  const rightMarkX = useTransform(scrollYProgress, [0, 1], [26, -8]);
  const rightMarkRotate = useTransform(scrollYProgress, [0, 1], [16, 4]);

  return (
    <footer
      ref={footerRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-[var(--theme-border)] bg-[var(--theme-footer-bg)] px-5 pt-28 pb-12 text-[var(--theme-footer-fg)] sm:px-8 sm:pt-36 sm:pb-14 lg:px-10 transition-colors duration-400"
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative flex flex-col items-center text-center">
          {/* Minimal diagonal-drifting sketch marks */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 88 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={
              shouldReduceMotion
                ? undefined
                : { x: leftMarkX, rotate: leftMarkRotate }
            }
            className="pointer-events-none hidden md:block absolute left-[6%] lg:left-[12%] top-6 w-16 h-18 opacity-45 text-[var(--theme-footer-accent)]"
          >
            <rect
              x="16"
              y="10"
              width="58"
              height="76"
              rx="6"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M10 26H22M10 42H22M10 58H22M10 74H22"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M32 32H60M32 46H56M32 60H48"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </motion.svg>

          <motion.svg
            aria-hidden="true"
            viewBox="0 0 84 84"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={
              shouldReduceMotion
                ? undefined
                : { x: rightMarkX, rotate: rightMarkRotate }
            }
            className="pointer-events-none hidden md:block absolute right-[6%] lg:right-[13%] bottom-28 w-16 h-16 opacity-55 text-[var(--theme-footer-accent)]"
          >
            <path
              d="M42 8L49 30L72 22L57 41L77 52L54 55L59 77L42 60L25 77L30 55L7 52L27 41L12 22L35 30L42 8Z"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </motion.svg>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Monumental stacked typographic centerpiece */}
            <h2
              id="contact-heading"
              className="flex flex-col items-center tracking-[-0.035em] text-[var(--theme-footer-fg)]"
              style={{
                fontSize: 'clamp(2.8rem, 7.6vw, 6.2rem)',
                lineHeight: 0.94
              }}
            >
              <span className="font-display font-semibold">
                ¿Armamos{' '}
                <span className="font-serif font-normal underline decoration-[var(--theme-footer-accent)] decoration-[2.5px] underline-offset-[10px]">
                  algo
                </span>
              </span>
              <span className="mt-1 font-serif italic font-medium text-[var(--theme-footer-fg)]">
                concreto?
              </span>
            </h2>

            <p className="mt-7 max-w-md text-sm sm:text-base leading-[1.68] text-[var(--theme-footer-fg-soft)]">
              Sin formularios ni intermediarios. Escribime directo para
              proyectos de diseño, comunicación digital o front-end.
            </p>

            {/* Direct Links — strictly Tinta on Aqua */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--theme-footer-btn-bg)] px-6 py-3 text-sm font-semibold text-[var(--theme-footer-btn-fg)] whitespace-nowrap transition-opacity hover:opacity-88"
              >
                <Mail size={16} />
                Enviar mail
              </a>

              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--theme-footer-outline)] bg-transparent px-6 py-3 text-sm font-semibold text-[var(--theme-footer-fg)] whitespace-nowrap transition-colors hover:bg-[var(--theme-footer-outline-hover-bg)] hover:text-[var(--theme-footer-outline-hover-fg)]"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>

              <a
                href={CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[var(--theme-footer-outline)] bg-transparent px-6 py-3 text-sm font-semibold text-[var(--theme-footer-fg)] whitespace-nowrap transition-colors hover:bg-[var(--theme-footer-outline-hover-bg)] hover:text-[var(--theme-footer-outline-hover-fg)]"
              >
                LinkedIn
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-medium text-[var(--theme-footer-fg-soft)]">
              <a
                href={`mailto:${CONTACT.email}`}
                className="transition-opacity hover:opacity-65"
              >
                {CONTACT.email}
              </a>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-65"
              >
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Quiet Editorial Footer Bar */}
        <div className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--theme-footer-border)] pt-6 text-[13px] text-[var(--theme-footer-fg-soft)]">
          <span>
            © 2026{' '}
            <span className="font-serif italic text-[var(--theme-footer-fg)]">
              Francisco Poblete
            </span>{' '}
            — {CONTACT.location}
          </span>
          <a
            href="#top"
            className="font-medium whitespace-nowrap transition-opacity hover:opacity-65"
          >
            Volver arriba
          </a>
        </div>
      </div>
    </footer>
  );
}
