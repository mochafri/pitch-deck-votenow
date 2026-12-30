import { useEffect, useState } from 'react';
import { Check, FileDown, X } from 'lucide-react';
import { EXPORT_PARTS } from '../data/pitchData';

interface ExportPdfDialogProps {
  open: boolean;
  onClose: () => void;
  onExport: (slideIds: string[]) => void;
}

function keyOf(part: number, id: string): string {
  return `${part}:${id}`;
}

export function ExportPdfDialog({ open, onClose, onExport }: ExportPdfDialogProps) {
  const allKeys = EXPORT_PARTS.flatMap((group) =>
    group.sections.map((s) => keyOf(group.part, s.id))
  );

  const [selected, setSelected] = useState<string[]>(() => allKeys);
  const [expanded, setExpanded] = useState<Record<number, boolean>>(() =>
    Object.fromEntries(EXPORT_PARTS.map((g) => [g.part, true]))
  );

  useEffect(() => {
    if (open) {
      setSelected(allKeys);
      setExpanded(Object.fromEntries(EXPORT_PARTS.map((g) => [g.part, true])));
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const toggle = (key: string) => {
    setSelected((prev) =>
      prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key]
    );
  };

  const toggleGroup = (part: number) => {
    const group = EXPORT_PARTS.find((g) => g.part === part);
    if (!group) return;
    const keys = group.sections.map((s) => keyOf(part, s.id));
    const allSelected = keys.every((k) => selected.includes(k));
    if (allSelected) {
      setSelected((prev) => prev.filter((k) => !keys.includes(k)));
    } else {
      setSelected((prev) => Array.from(new Set([...prev, ...keys])));
    }
  };

  const totalSelected = selected.length;

  return (
    <div
      className="no-print fixed inset-0 z-[90] flex items-center justify-center bg-light-primary/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Pilih slide untuk diekspor ke PDF"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col bg-light-surface border-2 border-light-primary rounded-[20px] shadow-[6px_6px_0px_#111B4D] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-4 border-b-2 border-light-primary/15">
          <div>
            <h2 className="font-headline text-lg font-extrabold text-light-primary">
              Export ke PDF
            </h2>
            <p className="font-body text-xs text-light-on-surface-variant mt-0.5">
              Pilih bagian dan slide yang ingin digabung menjadi satu file PDF (satu slide per halaman).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border-2 border-light-primary bg-light-surface-container-lowest text-light-primary hover:bg-accent-amber-soft transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 px-5 py-3">
          <span className="font-label text-xs font-semibold text-light-on-surface-variant">
            {totalSelected} dari {allKeys.length} slide dipilih
          </span>
          <button
            type="button"
            onClick={() =>
              setSelected(totalSelected === allKeys.length ? [] : [...allKeys])
            }
            className="font-label text-xs font-semibold text-light-secondary hover:underline cursor-pointer"
          >
            {totalSelected === allKeys.length ? 'Kosongkan semua' : 'Pilih semua'}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-2 flex flex-col gap-4">
          {EXPORT_PARTS.map((group) => {
            const keys = group.sections.map((s) => keyOf(group.part, s.id));
            const groupSelected = keys.filter((k) => selected.includes(k)).length;
            const allGroupSelected = groupSelected === keys.length;
            const isExpanded = expanded[group.part];

            return (
              <div key={group.part} className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setExpanded((prev) => ({ ...prev, [group.part]: !prev[group.part] }))
                    }
                    className="inline-flex items-center justify-center w-6 h-6 rounded-md border-2 border-light-primary bg-light-surface-container-lowest text-light-primary cursor-pointer"
                    aria-label={isExpanded ? 'Sembunyikan slide' : 'Tampilkan slide'}
                  >
                    <span className="text-xs font-bold">{isExpanded ? '−' : '+'}</span>
                  </button>
                  <label className="flex items-center gap-2 flex-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allGroupSelected}
                      onChange={() => toggleGroup(group.part)}
                      className="sr-only"
                    />
                    <span
                      className={`inline-flex items-center justify-center w-5 h-5 rounded-md border-2 border-light-primary shrink-0 ${
                        allGroupSelected ? 'bg-light-secondary text-light-on-secondary' : 'bg-light-surface-container-lowest'
                      }`}
                      aria-hidden="true"
                    >
                      {groupSelected > 0 && !allGroupSelected && (
                        <span className="w-2.5 h-2.5 rounded-sm bg-light-secondary" />
                      )}
                      {allGroupSelected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    </span>
                    <span className="font-title text-sm font-bold text-light-primary">
                      {group.title}
                    </span>
                    <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                      ({groupSelected}/{keys.length})
                    </span>
                  </label>
                </div>

                {isExpanded && (
                  <ul className="flex flex-col gap-1.5 ml-8">
                    {group.sections.map((section) => {
                      const key = keyOf(group.part, section.id);
                      const checked = selected.includes(key);
                      return (
                        <li key={key}>
                          <label
                            className={`flex items-center gap-3 px-3 py-2 rounded-[12px] border-2 cursor-pointer transition-colors ${
                              checked
                                ? 'border-light-primary bg-accent-amber-soft'
                                : 'border-light-primary/25 bg-light-surface-container-lowest hover:border-light-primary/60'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggle(key)}
                              className="sr-only"
                            />
                            <span
                              className={`inline-flex items-center justify-center w-5 h-5 rounded-md border-2 border-light-primary shrink-0 ${
                                checked ? 'bg-light-secondary text-light-on-secondary' : 'bg-light-surface-container-lowest'
                              }`}
                              aria-hidden="true"
                            >
                              {checked && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                            </span>
                            <span className="font-mono text-xs font-bold text-light-secondary tabular-nums w-6 shrink-0">
                              {section.number}
                            </span>
                            <span className="font-title text-sm font-semibold text-light-primary truncate">
                              {section.title}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-2 px-5 py-4 border-t-2 border-light-primary/15">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center px-4 py-2 rounded-full border-2 border-light-primary bg-light-surface-container-lowest text-light-primary font-label text-xs font-semibold hover:bg-accent-amber-soft transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={selected.length === 0}
            onClick={() => onExport(selected)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-light-primary bg-light-secondary text-light-on-secondary font-label text-xs font-semibold hover:bg-light-primary disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <FileDown className="w-4 h-4" aria-hidden="true" />
            Export PDF ({selected.length})
          </button>
        </div>
      </div>
    </div>
  );
}
