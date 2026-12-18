import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import { PROJECTS, type Project } from '../data/projects';

interface ProyectosProps {
  onSelectProject: (project: Project, initialSlide?: number) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function EditorialPlaceholder({ project }: { project: Project }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#85CED1] p-7 sm:p-9 text-[#0F2A30]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15,42,48,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,42,48,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />
      <div className="relative z-10 flex items-center justify-between text-xs text-[#0F2A30]/80">
        <span className="font-serif italic text-[#0F2A30]">{project.roman}</span>
        <span>Cuaderno editorial — {project.year}</span>
      </div>

      <div className="relative z-10 my-auto">
        <p className="font-serif italic text-4xl sm:text-5xl text-[#0F2A30] tracking-[-0.02em]">
          {project.title}
        </p>
        <p className="mt-3 max-w-xs text-xs sm:text-sm leading-relaxed text-[#0F2A30]/85">
          Estudios transnacionales, lecturas comentadas y comunicación educativa
          en preparación.
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#0F2A30]/20 pt-3 text-xs text-[#0F2A30]">
        <span className="font-medium">{project.status}</span>
        <span className="font-serif italic">Edición inaugural</span>
      </div>
    </div>
  );
}

function renderSplitTitle(title: string, isActive: boolean) {
  const words = title.split(' ');
  if (words.length === 1) {
    return (
      <span
        className={`font-serif font-normal underline decoration-[3px] underline-offset-[8px] transition-colors duration-300 ${
          isActive
            ? 'text-[var(--theme-fg)] decoration-[var(--theme-accent)]'
            : 'text-[var(--theme-fg)] decoration-[var(--theme-border-strong)]'
        }`}
      >
        {title}
      </span>
    );
  }
  const last = words.pop()!;
  const rest = words.join(' ');
  return (
    <>
      <span className="font-display font-medium text-[var(--theme-fg)]">{rest} </span>
      <span
        className={`font-serif font-normal underline decoration-[3px] underline-offset-[8px] transition-colors duration-300 ${
          isActive
            ? 'text-[var(--theme-fg)] decoration-[var(--theme-accent)]'
            : 'text-[var(--theme-fg)] decoration-[var(--theme-border-strong)]'
        }`}
      >
        {last}
      </span>
    </>
  );
}

export default function Proyectos({ onSelectProject }: ProyectosProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideByProject, setSlideByProject] = useState<Record<string, number>>({});
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const activeProject = PROJECTS[activeIndex];
  const hasImages = activeProject.images.length > 0;
  const activeSlide = slideByProject[activeProject.id] ?? 0;
  const activeImage = hasImages ? activeProject.images[activeSlide] : null;

  const handleCycleSlide = (
    e: React.MouseEvent,
    project: Project,
    delta: number
  ) => {
    e.stopPropagation();
    if (project.images.length <= 1) return;
    setSlideByProject((prev) => {
      const current = prev[project.id] ?? 0;
      const next = (current + delta + project.images.length) % project.images.length;
      return { ...prev, [project.id]: next };
    });
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-[var(--theme-border)] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 transition-colors duration-400"
    >
      <div className="mx-auto max-w-6xl">
        {/* Asymmetric Section Header */}
        <div className="mb-14 grid grid-cols-1 gap-6 sm:mb-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="work-heading"
              className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--theme-fg)] text-balance"
            >
              Obra reciente,{' '}
              <span className="font-serif italic font-normal underline decoration-[var(--theme-accent)] decoration-[4px] underline-offset-[8px]">
                sin ruido.
              </span>
            </h2>
          </div>

          <p className="lg:col-span-4 lg:col-start-9 text-sm leading-relaxed text-[var(--theme-fg-muted)]">
            Cada proyecto reúne diseño editorial, criterio comunicacional y
            ejecución liviana. Hacé clic para recorrer las vistas.
          </p>
        </div>

        {/* Irregular Editorial Split: Underlined Serif Rows + Tilted Print Preview */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12 lg:items-start">
          <div className="lg:col-span-7">
            <ul className="divide-y divide-[var(--theme-border)] border-y border-[var(--theme-border)]">
              {PROJECTS.map((project, index) => {
                const isActive = index === activeIndex;
                const thumbSlide = slideByProject[project.id] ?? 0;
                const hasProjectImages = project.images.length > 0;
                const thumbImage = hasProjectImages
                  ? project.images[thumbSlide]
                  : null;
                const isThumbBroken = thumbImage
                  ? brokenImages[thumbImage.src]
                  : false;

                return (
                  <li key={project.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onClick={() => {
                        setActiveIndex(index);
                        onSelectProject(project, thumbSlide);
                      }}
                      className={`group w-full py-8 sm:py-10 text-left transition-opacity duration-300 focus-visible:outline-offset-4 ${
                        isActive
                          ? 'opacity-100'
                          : 'opacity-60 hover:opacity-100 lg:opacity-48'
                      }`}
                      aria-label={`Abrir ficha de ${project.title}, ${project.status}`}
                    >
                      <div
                        className={`flex items-start justify-between gap-4 transition-transform duration-300 ease-out ${
                          isActive
                            ? 'translate-x-2'
                            : index % 2 === 1
                              ? 'lg:translate-x-6'
                              : 'translate-x-0'
                        }`}
                      >
                        <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                          <span
                            className={`font-serif italic text-lg sm:text-xl transition-colors duration-200 shrink-0 w-7 ${
                              isActive ? 'text-[var(--theme-fg)]' : 'text-[var(--theme-fg-muted)]'
                            }`}
                          >
                            {project.roman}
                          </span>

                          <div className="min-w-0">
                            <h3 className="text-3xl sm:text-[2.65rem] leading-[1.08] tracking-[-0.025em]">
                              {renderSplitTitle(project.title, isActive)}
                            </h3>
                            <p className="mt-3 text-sm text-[var(--theme-fg-muted)] leading-relaxed">
                              {project.category}
                            </p>
                          </div>
                        </div>

                        {/* Offset editorial status + year */}
                        <div className="flex flex-col items-end shrink-0 text-right pt-2">
                          <ArrowUpRight
                            size={18}
                            className={`transition-transform duration-200 text-[var(--theme-fg)] ${
                              isActive ? 'translate-x-0.5 -translate-y-0.5' : 'opacity-60'
                            }`}
                          />
                          <span className="mt-2.5 text-xs font-serif italic text-[var(--theme-fg)] whitespace-nowrap">
                            {project.status}
                          </span>
                          <span className="text-[11px] text-[var(--theme-fg-muted)] whitespace-nowrap">
                            {project.year}
                          </span>
                        </div>
                      </div>

                      {/* Mobile Inline Editorial Frame */}
                      <div className="mt-7 lg:hidden">
                        <div
                          className={`relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--theme-border)] bg-[var(--theme-accent)] shadow-lg shadow-[var(--theme-shadow)] ${project.tiltClass}`}
                        >
                          {!thumbImage || isThumbBroken ? (
                            <EditorialPlaceholder project={project} />
                          ) : (
                            <img
                              src={thumbImage.src}
                              alt={thumbImage.alt}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setBrokenImages((prev) => ({
                                  ...prev,
                                  [thumbImage.src]: true
                                }))
                              }
                              className="h-full w-full object-cover object-top"
                            />
                          )}
                        </div>
                        <p className="mt-3 pl-2 text-xs leading-relaxed text-[var(--theme-fg-muted)]">
                          {project.summary}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Sticky Desktop Editorial Print Preview */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28 lg:pt-4">
            <AnimatePresence mode="wait">
              <motion.figure
                key={`${activeProject.id}-${activeSlide}`}
                initial={{ opacity: 0, x: 18, y: 14 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: -12, y: -10 }}
                transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
                className="flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(activeProject, activeSlide)}
                  className={`group relative block aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--theme-border)] bg-[var(--theme-accent)] shadow-2xl shadow-[var(--theme-shadow)] transition-transform duration-500 ease-out hover:rotate-0 ${activeProject.tiltClass}`}
                  aria-label={`Ampliar vista de ${activeProject.title}`}
                >
                  {!activeImage || brokenImages[activeImage.src] ? (
                    <EditorialPlaceholder project={activeProject} />
                  ) : (
                    <img
                      src={activeImage.src}
                      alt={activeImage.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [activeImage.src]: true
                        }))
                      }
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                </button>

                <figcaption className="mt-6 pl-4 border-t border-[var(--theme-border)] pt-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-serif italic text-[15px] text-[var(--theme-fg)]">
                        {activeImage ? activeImage.caption : activeProject.title}
                      </p>
                      <p className="mt-1 text-xs text-[var(--theme-fg-muted)]">
                        {activeProject.status} · {activeProject.year}
                        {hasImages && (
                          <span>
                            {' '}
                            · Vista {activeSlide + 1} de{' '}
                            {activeProject.images.length}
                          </span>
                        )}
                      </p>
                    </div>

                    {activeProject.images.length > 1 && (
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => handleCycleSlide(e, activeProject, -1)}
                          aria-label="Captura anterior"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--theme-fg)] transition-colors hover:bg-[var(--theme-accent)] hover:text-[#0F2A30]"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleCycleSlide(e, activeProject, 1)}
                          aria-label="Siguiente captura"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--theme-fg)] transition-colors hover:bg-[var(--theme-accent)] hover:text-[#0F2A30]"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--theme-fg-soft)]">
                    {activeProject.summary}
                  </p>
                  <p className="mt-2.5 text-xs text-[var(--theme-fg-muted)]">
                    {activeProject.tech}
                  </p>

                  {activeProject.privacyNote && (
                    <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[var(--theme-fg-muted)]">
                      <Lock size={13} className="mt-0.5 shrink-0 text-[var(--theme-fg)]" />
                      <span>{activeProject.privacyNote}</span>
                    </p>
                  )}

                  <div className="mt-5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onSelectProject(activeProject, activeSlide)}
                      className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--theme-fg)] transition-opacity hover:opacity-70 whitespace-nowrap"
                    >
                      {hasImages ? 'Abrir galería' : 'Leer ficha'}
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </button>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
