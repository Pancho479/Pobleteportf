import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Lock, X } from 'lucide-react';
import type { Project } from '../data/projects';
import { EditorialPlaceholder } from './Proyectos';

interface ProjectModalProps {
  project: Project | null;
  initialSlide: number;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  initialSlide,
  onClose
}: ProjectModalProps) {
  const [slideIndex, setSlideIndex] = useState(initialSlide);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSlideIndex(initialSlide);
  }, [project, initialSlide]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && project.images.length > 1) {
        setSlideIndex((prev) => (prev + 1) % project.images.length);
      } else if (event.key === 'ArrowLeft' && project.images.length > 1) {
        setSlideIndex(
          (prev) => (prev - 1 + project.images.length) % project.images.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const hasImages = Boolean(project && project.images.length > 0);
  const currentImage =
    project && hasImages ? project.images[slideIndex] ?? project.images[0] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--theme-modal-backdrop)] p-4 sm:p-6 lg:p-10 backdrop-blur-sm overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-5xl rounded-[2px] border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-fg)] overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--theme-border)] px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <p className="text-xs text-[var(--theme-fg-muted)]">
                  <span className="font-serif italic text-[var(--theme-fg)] mr-2">
                    {project.roman}
                  </span>
                  {project.status} · {project.year}
                </p>
                <h3
                  id="modal-project-title"
                  className="mt-1 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--theme-fg)]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ficha"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#85CED1] text-[#0F2A30] transition-opacity hover:opacity-85"
              >
                <X size={18} />
              </button>
            </div>

            {/* Active Viewer */}
            <div className="relative aspect-[16/10] w-full bg-[var(--theme-viewer-bg)]">
              {!currentImage || brokenImages[currentImage.src] ? (
                <EditorialPlaceholder project={project} />
              ) : (
                <>
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentImage.src}
                      src={currentImage.src}
                      alt={currentImage.alt}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [currentImage.src]: true
                        }))
                      }
                      className="h-full w-full object-contain"
                    />
                  </AnimatePresence>

                  {project.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIndex(
                            (prev) =>
                              (prev - 1 + project.images.length) %
                              project.images.length
                          )
                        }
                        aria-label="Captura anterior"
                        className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--theme-surface)]/92 text-[var(--theme-fg)] shadow-md transition-colors hover:bg-[#85CED1] hover:text-[#0F2A30]"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIndex(
                            (prev) => (prev + 1) % project.images.length
                          )
                        }
                        aria-label="Siguiente captura"
                        className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--theme-surface)]/92 text-[var(--theme-fg)] shadow-md transition-colors hover:bg-[#85CED1] hover:text-[#0F2A30]"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}
                </>
              )}
            </div>

            {/* Footer details + thumbnails */}
            <div className="grid grid-cols-1 gap-6 px-6 py-6 sm:px-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-serif italic text-[15px] text-[var(--theme-fg)]">
                  {currentImage ? currentImage.caption : project.category}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--theme-fg-muted)]">
                  {project.details}
                </p>

                {project.privacyNote && (
                  <p className="mt-3 flex items-start gap-2 text-xs text-[var(--theme-fg-muted)]">
                    <Lock size={13} className="mt-0.5 shrink-0 text-[var(--theme-fg)]" />
                    <span>{project.privacyNote}</span>
                  </p>
                )}
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs text-[var(--theme-fg-muted)]">{project.role}</p>
                  <p className="mt-1 text-xs font-medium text-[var(--theme-fg)]">
                    {project.tech}
                  </p>
                </div>

                {project.images.length > 1 && (
                  <div className="flex items-center gap-2.5">
                    {project.images.map((img, i) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setSlideIndex(i)}
                        aria-label={`Ver vista ${i + 1}: ${img.caption}`}
                        className={`relative h-14 flex-1 overflow-hidden rounded-[2px] border transition-opacity ${
                          i === slideIndex
                            ? 'border-[var(--theme-accent)] opacity-100'
                            : 'border-[var(--theme-border)] opacity-55 hover:opacity-85'
                        }`}
                      >
                        <img
                          src={img.src}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
