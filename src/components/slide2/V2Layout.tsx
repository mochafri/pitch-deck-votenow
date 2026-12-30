import { ScanEye } from 'lucide-react';
import { IMG } from './deckAssets';
import type { LightboxOpen } from './ui';
import { Card, Tag } from './ui';

const TAHAPS = [
  {
    title: 'TAHAP 1: PERSIAPAN & PENGUJIAN',
    steps: ['Unboxing & Rekap Masih 0', 'Menyimpan Tablet ke Bilik', 'Test Print di Bilik'],
  },
  {
    title: 'TAHAP 2: PROSES PEMUNGUTAN SUARA',
    steps: [
      'Pendaftaran & Verifikasi DPT',
      'Antrian Pemilih',
      'Bilik Suara (Standby QR & Memilih)',
      'Masukkan Resi ke Kotak Suara',
      'Celup Jari ke Tinta',
    ],
  },
  {
    title: 'TAHAP 3: REKAPITULASI & DOKUMENTASI',
    steps: ['Buka Rekap Suara', 'Dokumentasikan Semua Proses'],
  },
];

export function V2Layout({ openLightbox }: { openLightbox: LightboxOpen }) {
  return (
    <section className="flex flex-1 flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Tag>Alur Kerja Sistem Pilkades Digital</Tag>
          <h2 className="font-headline text-2xl sm:text-[30px] sm:leading-[36px] font-extrabold tracking-[-0.02em] text-light-primary mt-2">
            Alur Kerja Sistem Pilkades Digital VoteNow
          </h2>
        </div>
        <Tag tone="cobalt">Klik diagram untuk perbesar</Tag>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => openLightbox(IMG.layout, 'Alur Kerja Sistem Pilkades Digital VoteNow')}
            className="text-left bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-3 card-offset-sm hover:bg-accent-amber-soft transition-colors flex-1 flex flex-col"
          >
            <img
              src={IMG.layout}
              alt="Alur kerja sistem Pilkades digital VoteNow"
              className="w-full flex-1 min-h-[240px] object-contain rounded-lg border-2 border-light-primary bg-light-surface-container"
            />
            <div className="flex items-center justify-between mt-2.5 gap-2">
              <span className="font-label text-xs font-semibold whitespace-nowrap leading-none text-light-primary">
                Alur Kerja Sistem Pilkades Digital (Template Visual)
              </span>
              <span className="inline-flex items-center gap-1 font-label text-xs font-semibold whitespace-nowrap leading-none text-light-secondary">
                <ScanEye className="w-4 h-4" /> Perbesar
              </span>
            </div>
          </button>

          <div className="bg-accent-amber-soft border-2 border-light-primary rounded-lg px-4 py-3">
            <p className="text-[13px] text-light-primary leading-snug">
              <strong>Catatan:</strong> VoteNow mendukung skema <strong>Full Digital</strong> maupun{' '}
              <strong>Digital Hybrid</strong> menyesuaikan kebijakan daerah &amp; kesiapan
              infrastruktur desa.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-2.5">
          {TAHAPS.map((tahap) => (
            <Card key={tahap.title} className="px-4 py-2.5 flex-1 flex flex-col justify-center gap-1">
              <span className="font-label text-[12px] font-semibold text-light-secondary">
                {tahap.title}
              </span>
              <ul className="text-[11px] text-light-on-surface-variant leading-snug list-disc pl-4 space-y-0.5">
                {tahap.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
