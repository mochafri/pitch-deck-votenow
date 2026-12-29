import { CheckCircle2, ScanEye, ShieldCheck } from 'lucide-react';
import { IMG } from './deckAssets';
import type { LightboxOpen } from './ui';
import { Card, SectionHeading, Tag, TemplateSlot } from './ui';

const POINTS = [
  'Berakar sejak 1998 di ITB Bandung; berpengalaman di sistem publik & pemilu (KPU Coklit Pilkada/Pileg/Pilpres).',
  'Pengadaan perangkat TPS, QC, instalasi & distribusi VoteNow secara terintegrasi.',
  'Dukungan operasional, pelatihan operator TPS, dan helpdesk selama hari pemilihan.',
];

export function V2Kapabilitas({ openLightbox }: { openLightbox: LightboxOpen }) {
  return (
    <section className="flex flex-1 flex-col gap-4">
      <SectionHeading
        tag="Kapabilitas PT BIT & Keabsahan VoteNow"
        title="Infrastruktur PT BIT & Legalitas VoteNow"
        note="Rekam jejak penyedia, uji kelaikan perangkat, dan perlindungan hak cipta aplikasi."
        tone="cobalt"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        <Card className="lg:col-span-5 p-5 flex flex-col justify-between gap-3">
          <div>
            <Tag tone="secondary">PT Bentang Inspira Teknologi (Sejak 2009)</Tag>
            <h3 className="font-headline text-lg font-bold text-light-primary mt-2">
              Peran &amp; Rekam Jejak PT BIT
            </h3>
            <ul className="flex flex-col gap-2 mt-3">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2 text-[13px] leading-relaxed text-light-on-surface">
                  <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-light-primary text-light-on-primary border-2 border-light-primary rounded-lg p-3">
            <p className="font-label text-[11px] font-semibold text-accent-amber">
              Ringkasan Dokumen Legal (Data Dummy)
            </p>
            <p className="text-xs mt-1 leading-relaxed">
              No. Pencatatan HAKI VoteNow: <strong>[DUMMY: 000842190]</strong> • Uji Kelaikan Sistem:{' '}
              <strong>[DUMMY: BIT-VN/2025/01]</strong>.
            </p>
          </div>

          <div className="bg-accent-amber-soft border-2 border-light-primary rounded-lg p-3">
            <p className="font-label text-xs font-bold text-light-primary">
              Tata Kelola &amp; Hak Cipta Aplikasi
            </p>
            <p className="text-xs text-light-on-surface mt-1 leading-relaxed">
              Dilindungi oleh <strong>UU No. 28 Tahun 2014</strong> tentang Hak Cipta serta kepatuhan
              tata kelola data pemilih daerah.
            </p>
          </div>
        </Card>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => openLightbox(IMG.qc, 'Proses Quality Control & Uji Kelaikan Perangkat VoteNow — PT BIT')}
            className="text-left bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-4 card-offset-sm hover:bg-accent-amber-soft transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[11px] font-semibold text-light-secondary">
                UJI KELAIKAN &amp; QC PT BIT
              </span>
              <ScanEye className="w-5 h-5 text-light-primary shrink-0" />
            </div>
            <img
              src={IMG.qc}
              alt="Quality control dan konfigurasi perangkat VoteNow"
              className="w-full flex-1 min-h-[220px] max-h-[320px] object-cover rounded-lg border-2 border-light-primary"
            />
            <p className="text-xs text-light-on-surface-variant">
              Pengujian fisik, kompatibilitas &amp; kesiapan bilik digital (klik perbesar)
            </p>
          </button>

          <div className="template-slot border-2 border-dashed border-light-primary rounded-xl p-5 flex flex-col items-center justify-center text-center gap-3">
            <ShieldCheck className="w-10 h-10 text-light-secondary" />
            <Tag>TEMPLATE DUMMY</Tag>
            <h3 className="font-headline text-lg font-bold text-light-primary">
              Sertifikat HAKI &amp; Legalitas VoteNow
            </h3>
            <p className="text-[13px] leading-relaxed text-light-on-surface-variant">
              Tempat menaruh scan sertifikat HAKI VoteNow, akta PT BIT, atau surat uji kelaikan
              resmi Anda.
            </p>
            <TemplateSlot
              icon={ShieldCheck}
              title="Area Scan Dokumen"
              className="!w-full !py-4"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
