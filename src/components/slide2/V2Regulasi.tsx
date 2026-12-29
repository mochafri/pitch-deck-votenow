import { FileText, ScanEye } from 'lucide-react';
import { Card, SectionHeading, Tag, TemplateSlot } from './ui';

const RULES = [
  {
    title: 'Putusan Mahkamah Konstitusi RI No. 147/PUU-VII/2009',
    body: '“Penggunaan pemungutan suara digital harus tetap sejalan dengan asas langsung, umum, bebas, rahasia, jujur, dan adil (luber dan jurdil).”',
  },
  {
    title: 'Undang-Undang Nomor 6 Tahun 2014',
    body: 'Undang-undang utama yang mengatur seluruh aspek tentang desa, termasuk pemilihan kepala desa beserta masa jabatan kepala desa.',
  },
  {
    title: 'Pasal 33 Permendagri No. 112 Tahun 2014',
    body: 'Petunjuk teknis pelaksanaan UU Desa dan tindak lanjut Putusan MK, yang diperinci melalui Peraturan Bupati/Walikota di setiap daerah.',
  },
  {
    title: 'PP Nomor 16 Tahun 2026',
    body: 'Kerangka hukum bagi pemerintah daerah untuk memperkuat tata kelola, memperjelas masa jabatan, serta pengesahan pelaksanaan Pilkades Digital.',
  },
  {
    title: 'Surat Mendagri No. 141/1115/BPD (8 Maret 2021)',
    body: 'Memberikan dukungan dan legitimasi tambahan bagi pemerintah daerah untuk menerapkan sistem pemungutan suara digital pada Pilkades.',
  },
  {
    title: 'UU No. 11 Tahun 2019 Pasal 25 Ayat (1)',
    body: 'Teknologi yang bersifat strategis dan/atau dibiayai oleh Pemerintah Pusat maupun Daerah mengikuti proses tata kelola serta audit teknologi.',
  },
];

export function V2Regulasi() {
  return (
    <section className="flex flex-1 flex-col gap-4">
      <SectionHeading
        tag="Landasan Hukum"
        title="Regulasi Pilkades Digital & VoteNow"
        note="6 dasar hukum & regulasi resmi penyelenggaraan Pilkades Digital di Indonesia."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {RULES.map((rule, idx) => (
            <Card key={rule.title} className="p-4 flex flex-col justify-center gap-1.5">
              <span
                className={`w-8 h-8 rounded-full border border-light-primary flex items-center justify-center font-label text-xs font-bold ${
                  idx % 2 === 0
                    ? 'bg-accent-amber text-light-primary'
                    : 'bg-light-secondary text-light-on-secondary'
                }`}
              >
                {idx + 1}
              </span>
              <h3 className="font-title text-sm font-bold leading-snug text-light-primary">
                {rule.title}
              </h3>
              <p className="text-[13px] leading-snug text-light-on-surface-variant">{rule.body}</p>
            </Card>
          ))}
        </div>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <Card className="p-4 flex-1 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <Tag tone="cobalt">Arsip Regulasi</Tag>
              <ScanEye className="w-5 h-5 text-light-primary" />
            </div>
            <div className="template-slot my-1 rounded-lg border border-dashed border-light-primary py-10 flex flex-col items-center justify-center gap-1.5 text-light-secondary">
              <FileText className="w-8 h-8" />
              <span className="font-label text-xs font-semibold text-light-primary">
                Scan Surat Mendagri
              </span>
              <span className="text-[11px] text-light-on-surface-variant">141/1115/BPD (2021)</span>
            </div>
            <p className="font-label text-xs font-semibold text-light-primary">
              Klik untuk perbesar Surat Mendagri
            </p>
          </Card>

          <TemplateSlot
            icon={FileText}
            title="Template Perbup / Perda Daerah"
            subtitle="Tambahkan nomor Perbup Pilkades Digital Anda"
          />
        </div>
      </div>
    </section>
  );
}
