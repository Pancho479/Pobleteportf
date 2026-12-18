import { useEffect, useState } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? 'bg-[var(--theme-header-bg-solid)] backdrop-blur-md border-b border-[var(--theme-border)]'
          : 'bg-[var(--theme-header-bg)] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single editorial wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-medium tracking-tight text-[var(--theme-fg)] whitespace-nowrap shrink-0 transition-opacity hover:opacity-70"
        >
          Francisco{' '}
          <span className="font-serif italic font-normal text-[var(--theme-fg)]">
            Poblete
          </span>
        </a>

        {/* Zone 2: Clean single-line humanist nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-[14px] text-[var(--theme-fg-muted)]"
        >
          <a
            href="#work"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--theme-fg)]"
          >
            Proyectos
          </a>
          <a
            href="#about"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--theme-fg)]"
          >
            Quién soy
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--theme-fg)]"
          >
            Contacto
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <a
            href="#contact"
            className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[var(--theme-btn-bg)] px-5 py-2 text-xs font-semibold tracking-wide text-[var(--theme-btn-fg)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--theme-btn-hover-bg)] hover:text-[var(--theme-btn-hover-fg)]"
          >
            Hablemos
          </a>
        </div>
      </div>
    </header>
  );
}
