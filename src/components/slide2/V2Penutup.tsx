import { Tag } from './ui';
import type { LightboxOpen } from './ui';

export function V2Penutup({ openLightbox }: { openLightbox?: LightboxOpen }) {
  return (
    <section className="flex flex-1 flex-col justify-between gap-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1">
        <div className="lg:col-span-8 flex flex-col items-start gap-4">
          <Tag>Penutup</Tag>
          <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl leading-[1.05] font-extrabold tracking-[-0.03em] text-light-primary">
            TERIMA KASIH
          </h2>
          <p className="font-headline text-lg sm:text-2xl leading-snug font-bold text-light-secondary">
            VoteNow • PT Bentang Inspira Teknologi (PT BIT)
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-light-on-surface-variant max-w-2xl text-pretty">
            Siap mendukung penyelenggaraan Pilkades Digital (Full Digital maupun
            Digital Hybrid) yang aman, transparan, offline-ready, dan sesuai
            regulasi nasional.
          </p>
        </div>

        <div className="lg:col-span-4">
          <button
            type="button"
            onClick={() => openLightbox?.('/src/assets/images/qr-wa.png', 'QR Code WhatsApp PT BIT')}
            className="w-full"
          >
            <img
              src="/src/assets/images/qr-wa.png"
              alt="QR Code WhatsApp PT BIT"
              className="w-60 h-60 mx-auto object-contain rounded-xl border-2 border-light-primary bg-light-surface-container-lowest p-4"
            />
          </button>
        </div>
      </div>

      <div className="bg-light-secondary text-light-on-secondary border-t-2 border-light-primary -mx-6 -mb-6 sm:-mx-8 sm:-mb-8 lg:-mx-10 lg:-mb-10 mt-auto px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
        <span className="font-label text-sm font-bold">
          PT BENTANG INSPIRA TEKNOLOGI (PT BIT)
        </span>
        <span className="font-label text-xs sm:text-[13px]">
          admin@votenow.id • 0881023317854 • Bandung • 2026
        </span>
      </div>
    </section>
  );
}
