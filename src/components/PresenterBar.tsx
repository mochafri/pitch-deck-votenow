import { ChevronDown, ChevronUp, FileDown, Home, Layers, ScrollText } from 'lucide-react';

interface PresenterBarProps {
  viewMode: 'slide' | 'scroll';
  activeIndex: number;
  sections: readonly { id: string; number: string; title: string }[];
  part: 1 | 2 | 3;
  onSelectPart: (part: 1 | 2 | 3) => void;
  logoDataUrl?: string;
  onSelectIndex: (index: number) => void;
  onToggleViewMode: (mode: 'slide' | 'scroll') => void;
  onExportPdf: () => void;
}

export function PresenterBar({
  viewMode,
  activeIndex,
  sections,
  part,
  onSelectPart,
  logoDataUrl,
  onSelectIndex,
  onToggleViewMode,
  onExportPdf,
}: PresenterBarProps) {
  const current = sections[activeIndex] ?? sections[0];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === sections.length - 1;

  return (
    <div
      role="region"
      aria-label="Kontrol presentasi"
      className="no-print shrink-0 border-t-2 border-light-primary bg-light-surface/95 backdrop-blur-sm z-30"
    >
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 py-2 flex items-center justify-between gap-3">
        {/* Left: Compact Brand (Slide mode) + Slide progress + quick jump */}
        <div className="flex items-center gap-2.5 min-w-0">
          {viewMode === 'slide' && (
            <button
              type="button"
              onClick={() => onSelectIndex(0)}
              title="Kembali ke Sampul"
              className="inline-flex items-center gap-1.5 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary rounded-sm"
            >
              <Home size={22} className="w-4 h-4" />
              {!logoDataUrl && (
                <img
                  src="/src/assets/images/logo-bit.png"
                  alt="PT BIT"
                  className="hidden md:inline h-4 w-auto object-contain"
                />
              )}
            </button>
          )}

          <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary tabular-nums shrink-0">
            {String(activeIndex + 1).padStart(2, '0')} / {sections.length}
          </span>

          <select
            aria-label="Lompat ke slide"
            value={current.id}
            onChange={(e) => {
              const targetId = e.target.value;
              const targetIdx = sections.findIndex((s) => s.id === targetId);
              if (targetIdx !== -1) {
                // Toggle: if currently on this slide, go to first; otherwise go to this slide
                if (activeIndex === targetIdx) {
                  onSelectIndex(0);
                } else {
                  onSelectIndex(targetIdx);
                }
              }
            }}
            className="hidden sm:block bg-light-surface-container-lowest text-light-primary border border-light-primary/40 rounded-full px-3 py-1 text-xs font-label font-semibold truncate max-w-[260px] focus:outline-none focus:border-light-secondary cursor-pointer"
          >
            {sections.map((s, idx) => (
              <option key={s.id} value={s.id}>
                {String(idx + 1).padStart(2, '0')} — {s.title}
              </option>
            ))}
          </select>

          <span className="hidden lg:inline text-xs text-light-on-surface-variant whitespace-nowrap">
            {viewMode === 'slide'
              ? 'Scroll, geser, atau gunakan ↑ / ↓ untuk ganti slide'
              : 'Mode scroll bebas semua bagian'}
          </span>
        </div>

        {/* Right: Prev/Next + Slide/Scroll switcher */}
        <div className="flex items-center gap-2 shrink-0">
          {viewMode === 'slide' && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={isFirst}
                onClick={() => onSelectIndex(Math.max(0, activeIndex - 1))}
                aria-label="Slide sebelumnya"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border-2 border-light-primary bg-light-surface-container-lowest text-light-primary text-xs font-label font-semibold hover:bg-accent-amber-soft disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
              >
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Kembali</span>
              </button>
              <button
                type="button"
                disabled={isLast}
                onClick={() => onSelectIndex(Math.min(sections.length - 1, activeIndex + 1))}
                aria-label="Slide berikutnya"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full border-2 border-light-primary bg-light-secondary text-light-on-secondary text-xs font-label font-semibold hover:bg-light-primary disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
              >
                <span className="hidden md:inline">Lanjut</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          <div role="group" aria-label="Ekspor PDF" className="flex items-center gap-1.5">
            <button
              type="button"
              disabled
              title="Ekspor slide ke PDF (dinonaktifkan)"
              aria-label="Ekspor slide ke PDF (dinonaktifkan)"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border-2 border-light-primary bg-light-surface-container-lowest text-light-primary text-[11px] font-label font-semibold transition-colors whitespace-nowrap opacity-40 cursor-not-allowed"
            >
              <FileDown className="w-3 h-3" aria-hidden="true" />
              <span className="hidden md:inline">Export PDF</span>
            </button>
          </div>

          <div
            role="group"
            aria-label="Pilih bagian presentasi"
            className="inline-flex items-center p-0.5 rounded-full border-2 border-light-primary bg-light-surface-container-lowest"
          >
            <button
              type="button"
              onClick={() => onSelectPart(1)}
              aria-pressed={part === 1}
              title="Bagian 1 — deck utama"
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-label font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                part === 1
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'text-light-primary hover:bg-accent-amber-soft'
              }`}
            >
              <span>Slide 1</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectPart(2)}
              aria-pressed={part === 2}
              title="Bagian 2 — deck VoteNow"
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-label font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                part === 2
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'text-light-primary hover:bg-accent-amber-soft'
              }`}
            >
              <span>Slide 2</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectPart(3)}
              aria-pressed={part === 3}
              title="Bagian 3 — Best Practice Pemilihan Digital"
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-label font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                part === 3
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'text-light-primary hover:bg-accent-amber-soft'
              }`}
            >
              <span>Slide 3</span>
            </button>
          </div>

          <div
            role="group"
            aria-label="Mode tampilan"
            className="inline-flex items-center p-0.5 rounded-full border-2 border-light-primary bg-light-surface-container-lowest"
          >
            <button
              type="button"
              onClick={() => onToggleViewMode('slide')}
              aria-pressed={viewMode === 'slide'}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-label font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'slide'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-primary hover:bg-accent-amber-soft'
              }`}
            >
              <Layers className="w-3 h-3" aria-hidden="true" />
              <span>Slide</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleViewMode('scroll')}
              aria-pressed={viewMode === 'scroll'}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-label font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'scroll'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-primary hover:bg-accent-amber-soft'
              }`}
            >
              <ScrollText className="w-3 h-3" aria-hidden="true" />
              <span>Scroll</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
