interface SlideRailProps {
  sections: readonly { id: string; number: string; title: string }[];
  activeIndex: number;
  onSelectSlide: (index: number) => void;
}

export function SlideRail({ sections, activeIndex, onSelectSlide }: SlideRailProps) {
  return (
    <nav
      aria-label="Indikator slide presentasi"
      className="no-print hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2"
    >
      {sections.map((section, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => onSelectSlide(idx)}
            aria-label={`Slide ${section.number}: ${section.title}`}
            aria-current={isActive ? 'step' : undefined}
            className="group relative flex items-center justify-end w-fit cursor-pointer py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary rounded-full"
          >
            <span
              className={`absolute right-6 text-[11px] font-label font-semibold px-2.5 py-0.5 rounded-full border border-light-primary bg-light-surface-container-lowest text-light-primary transition-all duration-150 whitespace-nowrap pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 ${
                isActive ? 'group-hover:bg-accent-amber-soft' : ''
              }`}
            >
              {section.number} · {section.title}
            </span>
            <span
              className={`block rounded-full border-2 border-light-primary transition-all duration-200 ${
                isActive
                  ? 'w-3.5 h-3.5 bg-light-secondary'
                  : 'w-2.5 h-2.5 bg-light-surface-container-lowest group-hover:bg-accent-amber'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
