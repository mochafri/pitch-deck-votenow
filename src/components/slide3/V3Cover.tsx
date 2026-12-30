import { ArrowRight } from 'lucide-react';
import { IMG } from './deckAssets';
import { Card, Tag } from './ui';
import type { LightboxOpen } from './ui';

export function V3Cover({ onNext, openLightbox }: { onNext: () => void; openLightbox?: LightboxOpen }) {
  return (
    <section className="flex flex-1 flex-col justify-between gap-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Tag>
              <span className="w-2 h-2 rounded-full bg-accent-amber border border-light-primary" />
              Bagian 3 • Panduan
            </Tag>
          </div>

          <h1 className="font-display text-[30px] leading-[36px] sm:text-[42px] sm:leading-[48px] xl:text-[50px] xl:leading-[56px] tracking-[-0.03em] font-extrabold text-light-primary text-balance">
            PANDUAN PEMILIHAN DIGITAL
          </h1>

          <p className="font-headline text-lg sm:text-2xl leading-snug font-bold text-light-secondary max-w-2xl text-balance">
            Pendekatan Regulasi, Tata Kelola, Keamanan Informasi &amp; Pengalaman Implementasi di
            Indonesia
          </p>

          <p className="text-sm sm:text-base leading-relaxed text-light-on-surface-variant max-w-2xl text-pretty">
            Panduan ringkas mengenai lanskap pemilihan di Indonesia, alasan transformasi digital,
            landasan hukum, serta panduan penerapan melalui ekosistem <strong>VoteNow</strong> oleh{' '}
            <strong>PT BIT</strong>.
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-xl pt-1">
            <Card className="px-4 py-3">
              <p className="font-display text-xl sm:text-2xl font-extrabold text-light-primary tabular-nums leading-none">
                4 Jenis
              </p>
              <p className="font-label text-[11px] sm:text-xs text-light-on-surface-variant mt-1.5">
                Pemilihan di RI
              </p>
            </Card>
            <Card className="px-4 py-3">
              <p className="font-display text-xl sm:text-2xl font-extrabold text-light-secondary tabular-nums leading-none">
                718 Desa
              </p>
              <p className="font-label text-[11px] sm:text-xs text-light-on-surface-variant mt-1.5">
                Teruji VoteNow
              </p>
            </Card>
            <Card className="px-4 py-3 bg-accent-amber-soft">
              <p className="font-display text-xl sm:text-2xl font-extrabold text-light-primary tabular-nums leading-none">
                17+ Thn
              </p>
              <p className="font-label text-[11px] sm:text-xs text-light-primary mt-1.5">
                Pengalaman PT BIT
              </p>
            </Card>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="relative rounded-[20px] border-2 border-light-primary card-offset overflow-hidden bg-light-surface-container-lowest">
            <button
              type="button"
              onClick={() => openLightbox?.(IMG.hero, 'Pelaksanaan pemilihan digital di TPS')}
              className="w-full"
            >
              <img
                src={IMG.hero}
                alt="Pelaksanaan pemilihan digital di TPS"
                className="w-full h-[200px] lg:h-[240px] object-cover border-b-2 border-light-primary"
              />
            </button>
            <div className="px-4 py-2.5 flex items-center justify-between gap-2">
              <span className="font-label text-[11px] sm:text-xs font-semibold text-light-primary">
                Panduan TPS Digital • Indonesia
              </span>
              <span className="px-2.5 py-1 rounded-full bg-accent-cobalt-soft text-light-secondary font-label text-[11px] font-semibold whitespace-nowrap leading-none">
                LUBER JURDIL
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => openLightbox?.(IMG.team, 'Tim teknis PT BIT')}
              className="w-full"
            >
              <img
                src={IMG.team}
                alt="Tim teknis PT BIT"
                className="w-full h-[96px] lg:h-[110px] object-cover rounded-[14px] border-2 border-light-primary card-offset-sm"
              />
            </button>
            <button
              type="button"
              onClick={() => openLightbox?.('/src/assets/images/DSC07551.JPG', 'Dokumentasi acara')}
              className="w-full"
            >
              <img
                src="/src/assets/images/DSC07551.JPG"
                alt="Dokumentasi acara"
                className="w-full h-[96px] lg:h-[110px] object-cover rounded-[14px] border-2 border-light-primary card-offset-sm"
              />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-light-secondary text-light-on-secondary border-t-2 border-light-primary -mx-6 -mb-6 sm:-mx-8 sm:-mb-8 lg:-mx-10 lg:-mb-10 mt-auto px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4 sm:gap-6">
        <div className="flex flex-wrap items-center gap-6 sm:gap-10">
          <div>
            <p className="text-xs opacity-80">Bagian Materi</p>
            <p className="font-label text-sm font-bold">BAGIAN 3 • PANDUAN</p>
          </div>
          <div>
            <p className="text-xs opacity-80">Cakupan Pembahasan</p>
            <p className="font-label text-sm font-bold">
              Regulasi, Masalah-Solusi, Pengalaman &amp; Keamanan
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-light-surface-container-lowest text-light-primary border-2 border-light-primary font-label text-sm font-semibold hover:bg-accent-amber-soft transition-colors"
        >
          <span>Mulai Presentasi</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
