import { QrCode } from 'lucide-react';
import { Tag, TemplateSlot } from './ui';

export function V2Penutup() {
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
            Siap mendukung penyelenggaraan Pilkades Digital (Full Digital maupun Digital Hybrid)
            yang aman, transparan, offline-ready, dan sesuai regulasi nasional.
          </p>
        </div>

        <div className="lg:col-span-4">
          <TemplateSlot
            icon={QrCode}
            title="Template Kontak PIC & QR Code"
            subtitle="QR Code demo VoteNow, WhatsApp PIC, atau kontak resmi PT BIT"
            className="!min-h-[260px] !p-6"
          />
        </div>
      </div>

      <div className="bg-light-secondary text-light-on-secondary border-t-2 border-light-primary -mx-6 -mb-6 sm:-mx-8 sm:-mb-8 lg:-mx-10 lg:-mb-10 mt-auto px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
        <span className="font-label text-sm font-bold">PT BENTANG INSPIRA TEKNOLOGI (PT BIT)</span>
        <span className="font-label text-xs sm:text-[13px]">info@bit.co.id • (022) 2500 579 • Bandung • 2026</span>
      </div>
    </section>
  );
}
