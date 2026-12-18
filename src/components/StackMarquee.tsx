import { MARQUEE_ITEMS } from '../data/projects';

export default function StackMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Herramientas y disciplinas"
      className="marquee-container overflow-hidden border-y border-[var(--theme-border)] bg-[var(--theme-marquee-bg)] py-7 sm:py-8 transition-colors duration-400"
    >
      <div className="marquee-track items-center">
        {repeated.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            aria-hidden={idx >= MARQUEE_ITEMS.length}
            className="flex items-center shrink-0"
          >
            <span
              className={`px-6 sm:px-9 text-xl sm:text-2xl tracking-tight whitespace-nowrap text-[var(--theme-marquee-fg)] ${
                item.italic
                  ? 'font-serif italic font-normal'
                  : 'font-display font-semibold'
              }`}
            >
              {item.label}
            </span>
            <span
              aria-hidden="true"
              style={{ color: 'var(--theme-marquee-sep)' }}
              className="font-serif italic text-base select-none"
            >
              —
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
