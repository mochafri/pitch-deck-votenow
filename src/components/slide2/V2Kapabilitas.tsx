import { CheckCircle2, ScanEye } from 'lucide-react';
import type { LightboxOpen } from './ui';
import { Card, SectionHeading, Tag } from './ui';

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
        note="Rekam jejak penyedia, uji kelaikan perangkat, perlindungan hak cipta, dan sertifikasi keamanan informasi aplikasi."
        tone="cobalt"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-start">
        <Card className="lg:col-span-5 p-5 flex flex-col justify-between gap-3 self-start">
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
              Ringkasan Dokumen Legal
            </p>
            <p className="text-xs mt-1 leading-relaxed">
              No. Pencatatan HAKI VoteNow: <strong>001002080</strong> (Surat Pencatatan Ciptaan,
              23 Okt 2025) • Pencipta/Pemegang: Jose Kharosta, Yosep Rohayadi dkk.
            </p>
            <p className="text-xs mt-1 leading-relaxed">
              Sertifikasi Keamanan Informasi: <strong>IT Audit ISO/IEC 27001:2022 &amp; 27701 + Pentest</strong>{' '}
              (Proxsis IT Group, 28 Nov 2025).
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

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => openLightbox('/src/assets/images/hki-votenow.png', 'Surat Pencatatan Ciptaan VoteNow — HAKI')}
            className="text-left bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-3 card-offset-sm hover:bg-accent-amber-soft transition-colors flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[11px] font-semibold text-light-secondary">
                SERTIFIKAT HAKI VOTENOW
              </span>
              <ScanEye className="w-5 h-5 text-light-primary shrink-0" />
            </div>
            <img
              src="/src/assets/images/hki-votenow.png"
              alt="Surat Pencatatan Ciptaan VoteNow"
              className="w-full h-auto max-h-[260px] object-contain rounded-lg border-2 border-light-primary bg-light-surface-container"
            />
            <p className="text-xs text-light-on-surface-variant">
              Surat Pencatatan Ciptaan No. 001002080 (klik perbesar)
            </p>
          </button>

          <button
            type="button"
            onClick={() => openLightbox('/src/assets/images/iso-votenow.png', 'Sertifikat IT Audit ISO/IEC 27001:2022 & 27701 + Pentest VoteNow')}
            className="text-left bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-3 card-offset-sm hover:bg-accent-amber-soft transition-colors flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[11px] font-semibold text-light-secondary">
                SERTIFIKAT ISO/IEC 27001:2022 &amp; 27701 + PENTEST
              </span>
              <ScanEye className="w-5 h-5 text-light-primary shrink-0" />
            </div>
            <img
              src="/src/assets/images/iso-votenow.png"
              alt="Sertifikat IT Audit ISO/IEC 27001:2022 & 27701 dan Pentest VoteNow"
              className="w-full h-auto max-h-[260px] object-contain rounded-lg border-2 border-light-primary bg-light-surface-container"
            />
            <p className="text-xs text-light-on-surface-variant">
              Proxsis IT Group, 28 Nov 2025 (klik perbesar)
            </p>
          </button>

          <button
            type="button"
            onClick={() => openLightbox('/src/assets/images/iso-9001.png', 'Sertifikat ISO 9001')}
            className="text-left bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-3 card-offset-sm hover:bg-accent-amber-soft transition-colors flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[11px] font-semibold text-light-secondary">
                SERTIFIKAT ISO 9001
              </span>
              <ScanEye className="w-5 h-5 text-light-primary shrink-0" />
            </div>
            <img
              src="/src/assets/images/iso-9001.png"
              alt="Sertifikat ISO 9001"
              className="w-full h-auto max-h-[260px] object-contain rounded-lg border-2 border-light-primary bg-light-surface-container"
            />
            <p className="text-xs text-light-on-surface-variant">
              ISO 9001 (klik perbesar)
            </p>
          </button>

          <button
            type="button"
            onClick={() => openLightbox('/src/assets/images/iso-27001.png', 'Sertifikat ISO 27001')}
            className="text-left bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-3 card-offset-sm hover:bg-accent-amber-soft transition-colors flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[11px] font-semibold text-light-secondary">
                SERTIFIKAT ISO 27001
              </span>
              <ScanEye className="w-5 h-5 text-light-primary shrink-0" />
            </div>
            <img
              src="/src/assets/images/iso-27001.png"
              alt="Sertifikat ISO 27001"
              className="w-full h-auto max-h-[260px] object-contain rounded-lg border-2 border-light-primary bg-light-surface-container"
            />
            <p className="text-xs text-light-on-surface-variant">
              ISO 27001 (klik perbesar)
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}
