import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { CV_URL, EXPERIENCE, LANGUAGES } from '../data/projects';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  meta: string;
  tilt: string;
  aspect: string;
}

const SOLO_PORTRAIT: GalleryPhoto = {
  src: '/assets/aistudio/1797620816200_86335301.jpg',
  alt: 'Francisco Poblete de traje revisando sus notas durante una instancia de debate y simulación diplomática',
  caption: 'Instancia de debate y simulación diplomática',
  meta: 'Francisco Poblete — Delegado',
  tilt: 'rotate-[1deg]',
  aspect: 'aspect-[4/3]'
};

const DIPLOMACY_GALLERY: GalleryPhoto[] = [
  {
    src: '/assets/aistudio/IMG-20261123-WA0002_56ac5f51.jpg',
    alt: 'Delegación frente a la placa de la Facultad de Ciencias Económicas de la Universidad de Buenos Aires',
    caption: 'Facultad de Ciencias Económicas — UBA',
    meta: 'Youth Diplomats · Buenos Aires',
    tilt: '-rotate-[1.4deg]',
    aspect: 'aspect-[3/4]'
  },
  {
    src: '/assets/aistudio/IMG-20250829-WA0032_dfc91353.jpg',
    alt: 'Entrega de diplomas de Mención de Honor en competencia de simulación diplomática',
    caption: 'Mención de Honor en simulación',
    meta: 'Reconocimiento de comité',
    tilt: 'rotate-[1.1deg]',
    aspect: 'aspect-[4/3]'
  },
  {
    src: '/assets/aistudio/IMG-20251017-WA0070_a21f12c9.jpg',
    alt: 'Equipo sosteniendo la bandera de la Escuela de Comercio Libertador General San Martín (UNSJ)',
    caption: 'Delegación ECLGSM — UNSJ',
    meta: 'San Juan',
    tilt: '-rotate-[0.9deg]',
    aspect: 'aspect-[3/4]'
  },
  {
    src: '/assets/aistudio/IMG-20251017-WA0068_40a4aca7.jpg',
    alt: 'Foto grupal de la delegación y docentes en el patio de la institución educativa',
    caption: 'Equipo y docentes en jornada de modelo',
    meta: 'Trabajo colaborativo',
    tilt: 'rotate-[1.3deg]',
    aspect: 'aspect-[4/3]'
  }
];

export default function SobreMi() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 35%']
  });

  const line3Opacity = useTransform(scrollYProgress, [0.18, 0.56], [0.34, 1]);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPhoto]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-[var(--theme-border)] px-5 py-24 sm:px-8 sm:py-36 lg:px-10 transition-colors duration-400"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Cover split: Editorial Manifesto + Solo Portrait */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 id="about-heading" className="sr-only">
              Quién soy
            </h2>
            <p
              className="font-sans font-normal tracking-[-0.015em] text-[var(--theme-fg)]"
              style={{
                fontSize: 'clamp(1.18rem, 2.05vw, 1.56rem)',
                lineHeight: 1.58
              }}
            >
              Soy un joven sanjuanino que construye su perfil profesional en el
              cruce entre la{' '}
              <span className="font-serif italic font-normal underline decoration-[var(--theme-accent)] decoration-[4px] underline-offset-[5px]">
                diplomacia
              </span>
              , la comunicación estratégica y el desarrollo digital. Estudio
              Relaciones Internacionales en la Universidad Católica de Cuyo, con
              base en Ciencias Sociales y TIC, y vengo sumando experiencia en
              debate y simulación diplomática —incluyendo instancias como Youth
              Diplomats y CCUMM—, donde entrené redacción de posturas, síntesis
              argumentativa y lectura de escenarios complejos.
            </p>

            <motion.p
              style={shouldReduceMotion ? undefined : { opacity: line3Opacity }}
              className="mt-7 font-sans font-normal tracking-[-0.015em] text-[var(--theme-fg)]"
              initial={false}
            >
              <span
                className="block"
                style={{
                  fontSize: 'clamp(1.18rem, 2.05vw, 1.56rem)',
                  lineHeight: 1.58
                }}
              >
                En el ámbito laboral, mis intereses se concentran en convertir
                ideas densas en{' '}
                <span className="font-serif font-normal underline decoration-[var(--theme-accent)] decoration-[4px] underline-offset-[5px]">
                  sistemas claros
                </span>
                : como cofundador de Veltro trabajo en identidad visual y
                gestión de contenidos, además de impulsar iniciativas académicas
                como P.L.A.C.E.T. Me motiva especialmente el diseño
                editorial aplicado a marcas e instituciones, la comunicación
                comercial y el uso responsable de automatizaciones e
                inteligencia artificial para resolver procesos reales con
                criterio.
              </span>
            </motion.p>
          </div>

          {/* Solo portrait cover of "Quién soy" */}
          <motion.figure
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 lg:pt-2"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(SOLO_PORTRAIT)}
              aria-label={`Ampliar foto: ${SOLO_PORTRAIT.caption}`}
              className={`group block w-full overflow-hidden rounded-[2px] border border-[var(--theme-border)] bg-[#85CED1] p-1.5 shadow-2xl shadow-[var(--theme-shadow)] transition-transform duration-500 ease-out hover:rotate-0 ${SOLO_PORTRAIT.tilt}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {brokenImages[SOLO_PORTRAIT.src] ? (
                  <div className="flex h-full w-full items-center justify-center px-6 text-center text-sm text-[#0F2A30]">
                    {SOLO_PORTRAIT.caption}
                  </div>
                ) : (
                  <img
                    src={SOLO_PORTRAIT.src}
                    alt={SOLO_PORTRAIT.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenImages((prev) => ({
                        ...prev,
                        [SOLO_PORTRAIT.src]: true
                      }))
                    }
                    className="h-full w-full object-cover object-top saturate-[0.94] contrast-[1.03] transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:saturate-100"
                  />
                )}
              </div>
            </button>

            <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-[var(--theme-border)] pt-3 text-xs">
              <span className="font-serif italic text-[var(--theme-fg)]">
                {SOLO_PORTRAIT.caption}
              </span>
              <span className="text-[var(--theme-fg-muted)] whitespace-nowrap">
                {SOLO_PORTRAIT.meta}
              </span>
            </figcaption>
          </motion.figure>
        </div>

        {/* Asymmetric editorial photo strip: Debate & Delegaciones */}
        <div className="mt-20 sm:mt-24">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <p className="font-serif italic text-base text-[var(--theme-fg)]">
              En sala y en delegación
            </p>
            <p className="text-xs text-[var(--theme-fg-muted)]">
              Youth Diplomats · CCUMM · Modelos de Naciones Unidas
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:gap-7 lg:grid-cols-4 lg:items-center">
            {DIPLOMACY_GALLERY.map((photo, index) => (
              <motion.figure
                key={photo.src}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: EASE_OUT_EXPO
                }}
                className={index % 2 === 1 ? 'lg:mt-8' : 'lg:mb-4'}
              >
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  aria-label={`Ampliar foto: ${photo.caption}`}
                  className={`group block w-full overflow-hidden rounded-[2px] border border-[var(--theme-border)] bg-[var(--theme-accent-soft)] p-1 shadow-xl shadow-[var(--theme-shadow)] transition-transform duration-500 ease-out hover:rotate-0 hover:-translate-y-1 ${photo.tilt}`}
                >
                  <div className={`relative w-full overflow-hidden ${photo.aspect}`}>
                    {brokenImages[photo.src] ? (
                      <div className="flex h-full w-full items-center justify-center px-4 text-center text-xs text-[var(--theme-fg)]">
                        {photo.caption}
                      </div>
                    ) : (
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [photo.src]: true
                          }))
                        }
                        className="h-full w-full object-cover object-top saturate-[0.9] contrast-[1.03] transition-all duration-500 ease-out group-hover:scale-[1.04] group-hover:saturate-100"
                      />
                    )}
                  </div>
                </button>
                <figcaption className="mt-3 px-1">
                  <p className="font-serif italic text-[13px] leading-snug text-[var(--theme-fg)]">
                    {photo.caption}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--theme-fg-muted)]">
                    {photo.meta}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>

        {/* Offset lower split: CV action + concise timeline */}
        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[var(--theme-fg)] transition-opacity hover:opacity-70 whitespace-nowrap"
              >
                Ver currículum en PDF
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
            <p className="mt-2 font-serif italic text-[13px] text-[var(--theme-fg-muted)]">
              {LANGUAGES}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 lg:col-start-7"
          >
            <p className="mb-4 font-serif italic text-sm text-[var(--theme-fg-muted)]">
              Recorrido y formación
            </p>
            <ul className="divide-y divide-[var(--theme-border)] border-y border-[var(--theme-border)]">
              {EXPERIENCE.map((item) => (
                <li
                  key={`${item.role}-${item.period}`}
                  className="flex items-start justify-between gap-4 py-4"
                >
                  <div className="min-w-0">
                    <p className="text-[14px] font-medium text-[var(--theme-fg)]">
                      {item.role}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--theme-fg-muted)]">
                      {item.place}
                    </p>
                  </div>
                  <span className="font-serif italic text-xs text-[var(--theme-fg-muted)] whitespace-nowrap shrink-0 pt-0.5">
                    {item.period}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Lightbox for full-size photo inspection */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--theme-modal-backdrop)] p-4 sm:p-8 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[2px] border border-[var(--theme-border)] bg-[var(--theme-surface)] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Cerrar imagen"
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#85CED1] text-[#0F2A30] shadow-md transition-opacity hover:opacity-85"
              >
                <X size={18} />
              </button>
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full object-contain bg-[var(--theme-viewer-bg)]"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4 text-xs">
                <span className="font-serif italic text-sm text-[var(--theme-fg)]">
                  {selectedPhoto.caption}
                </span>
                <span className="text-[var(--theme-fg-muted)]">{selectedPhoto.meta}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
