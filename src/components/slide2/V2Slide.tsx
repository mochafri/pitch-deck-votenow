import { useCallback, useState } from 'react';
import { X } from 'lucide-react';
import { V2Cover } from './V2Cover';
import { V2Regulasi } from './V2Regulasi';
import { V2Kapabilitas } from './V2Kapabilitas';
import { V2Layout } from './V2Layout';
import { V2Keunggulan } from './V2Keunggulan';
import { V2Statistik } from './V2Statistik';
import { V2Milestones } from './V2Milestones';
import { V2Penutup } from './V2Penutup';

interface LightboxState {
  src: string;
  title: string;
}

/**
 * One VoteNow v2 slide, rendered standalone (no deck header/footer).
 * Slide-to-slide navigation is handled by the main right-side indicator dots.
 */
export function V2Slide({ id, onNext }: { id: string; onNext?: () => void }) {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openLightbox = useCallback((src: string, title: string) => {
    setLightbox({ src, title });
  }, []);

  const content = () => {
    switch (id) {
      case 'v2-1':
        return <V2Cover onNext={onNext ?? (() => undefined)} openLightbox={openLightbox} />;
      case 'v2-2':
        return <V2Regulasi />;
      case 'v2-3':
        return <V2Kapabilitas openLightbox={openLightbox} />;
      case 'v2-4':
        return <V2Layout openLightbox={openLightbox} />;
      case 'v2-6':
        return <V2Keunggulan />;
      case 'v2-7':
        return <V2Statistik openLightbox={openLightbox} />;
      case 'v2-8':
        return <V2Milestones openLightbox={openLightbox} />;
      case 'v2-9':
        return <V2Penutup openLightbox={openLightbox} />;
      default:
        return null;
    }
  };

  return (
    <section id={id} className="v2-deck bg-light-surface-container-lowest border-2 border-light-primary rounded-[28px] card-offset overflow-hidden w-full flex flex-col">
      <div className="p-6 sm:p-8 lg:p-10 w-full flex-1 flex flex-col">{content()}</div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[90] bg-light-primary/80 flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-light-surface border-2 border-light-primary rounded-xl card-offset max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-2 border-b-2 border-light-primary bg-light-surface-container-lowest">
              <h2 className="font-headline text-sm font-bold text-light-primary">{lightbox.title}</h2>
              <button
                type="button"
                aria-label="Tutup pratinjau"
                onClick={() => setLightbox(null)}
                className="w-8 h-8 rounded-full border-2 border-light-primary flex items-center justify-center hover:bg-accent-amber-soft"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3 overflow-auto flex items-center justify-center bg-light-surface-container">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[74vh] w-auto rounded-md border-2 border-light-primary"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
