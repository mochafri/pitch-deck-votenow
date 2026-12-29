import { ScanEye } from 'lucide-react';
import { IMG } from './deckAssets';
import type { LightboxOpen } from './ui';
import { Card, Tag } from './ui';

const ZONES = [
  { no: '1', title: 'GERBANG ABSENSI DIGITAL • UMUM & JUJUR', body: 'Verifikasi pemilih sesuai data DPT terintegrasi untuk memastikan hak pilih sah dan bebas pilih ganda.' },
  { no: '2', title: 'TIKET QR CODE ANONIM • ADIL', body: 'Penerbitan token QR Code tanpa identitas pemilih untuk membuka bilik suara secara setara.' },
  { no: '3', title: 'BILIK DIGITAL VOTENOW • LANGSUNG & RAHASIA', body: 'Perangkat layar sentuh offline-first, pemindai QR Code, UPS cadangan daya & Printer Thermal.' },
  { no: '4', title: 'KOTAK AUDIT RESI FISIK • JUJUR', body: 'Menampung resi bukti pemilihan fisik sebagai dokumen sah yang dapat diaudit ulang.' },
  { no: '5', title: 'MEJA TINTA & REKAP OTOMATIS • ADIL', body: 'Penandaan tinta & rekapitulasi suara otomatis begitu pemungutan suara ditutup.' },
];

export function V2Layout({ openLightbox }: { openLightbox: LightboxOpen }) {
  return (
    <section className="flex flex-1 flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Tag>Konfigurasi &amp; Layout TPS</Tag>
          <h2 className="font-headline text-2xl sm:text-[30px] sm:leading-[36px] font-extrabold tracking-[-0.02em] text-light-primary mt-2">
            Layout &amp; Ekosistem TPS VoteNow
          </h2>
        </div>
        <Tag tone="cobalt">Klik diagram untuk perbesar</Tag>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => openLightbox(IMG.layout, 'Ilustrasi Layout TPS Digital — 5 Zona Pemungutan Suara VoteNow')}
            className="text-left bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-3 card-offset-sm hover:bg-accent-amber-soft transition-colors flex-1 flex flex-col"
          >
            <img
              src={IMG.layout}
              alt="Diagram layout TPS digital 5 zona"
              className="w-full flex-1 min-h-[240px] object-contain rounded-lg border-2 border-light-primary bg-light-surface-container"
            />
            <div className="flex items-center justify-between mt-2.5 gap-2">
              <span className="font-label text-xs font-semibold text-light-primary">
                Ilustrasi Layout Zona TPS Digital (Template Visual)
              </span>
              <span className="inline-flex items-center gap-1 font-label text-xs font-semibold text-light-secondary">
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
          {ZONES.map((zone) => (
            <Card key={zone.no} className="px-4 py-3 flex-1 flex flex-col justify-center">
              <span className="font-label text-[13px] font-semibold text-light-secondary">
                {zone.no}. {zone.title}
              </span>
              <p className="text-xs text-light-on-surface-variant leading-snug mt-1">{zone.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
