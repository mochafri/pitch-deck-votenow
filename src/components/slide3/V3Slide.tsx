import { useCallback, useState } from 'react';
import { X } from 'lucide-react';
import { V3Cover } from './V3Cover';
import { V3Pendahuluan } from './V3Pendahuluan';
import { V3Masalah } from './V3Masalah';
import { V3Solusi } from './V3Solusi';
import { V3Aturan } from './V3Aturan';
import { V3Pengalaman } from './V3Pengalaman';
import { V3Keamanan } from './V3Keamanan';
import { V3Pengembangan } from './V3Pengembangan';
import { V3Kesimpulan } from './V3Kesimpulan';

interface LightboxState {
  src: string;
  title: string;
}

/**
 * One Best Practice slide (bagian 3), rendered standalone (no deck header/footer).
 * Slide-to-slide navigation is handled by the main right-side indicator dots.
 */
export function V3Slide({ id, onNext }: { id: string; onNext?: () => void }) {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openLightbox = useCallback((src: string, title: string) => {
    setLightbox({ src, title });
  }, []);

  const content = () => {
    switch (id) {
      case 'v3-1':
        return <V3Cover onNext={onNext ?? (() => undefined)} openLightbox={openLightbox} />;
      case 'v3-2':
        return <V3Pendahuluan />;
      case 'v3-3':
        return <V3Masalah openLightbox={openLightbox} />;
      case 'v3-4':
        return <V3Solusi />;
      case 'v3-5':
        return <V3Aturan />;
      case 'v3-6':
        return <V3Pengalaman />;
      case 'v3-7':
        return <V3Keamanan />;
      case 'v3-8':
        return <V3Pengembangan />;
      case 'v3-9':
        return <V3Kesimpulan openLightbox={openLightbox} />;
      default:
        return null;
    }
  };

  return (
    <section id={id} className="v2-deck v3-deck bg-light-surface-container-lowest border-2 border-light-primary rounded-[28px] card-offset overflow-hidden w-full flex flex-col">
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
