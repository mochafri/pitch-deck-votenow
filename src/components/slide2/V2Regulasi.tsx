import { Card, SectionHeading, Tag } from './ui';

const RULES = [
  {
    title: 'Peraturan Pemerintah Nomor 16 Tahun 2026',
    body: 'Mengatur pemilihan kepala desa, termasuk bahwa pemilihan kepala desa dapat menggunakan metode digital.',
  },
  {
    title: 'Putusan Mahkamah Konstitusi RI No. 147/PUU-VII/2009',
    body: '“Penggunaan pemungutan suara digital harus tetap sejalan dengan asas langsung, umum, bebas, rahasia, jujur, dan adil (luber dan jurdil).”',
  },
  {
    title: 'Undang-Undang Nomor 6 Tahun 2014 jo. UU No. 3 Tahun 2024',
    body: 'Undang-undang utama yang mengatur seluruh aspek tentang desa, termasuk pemilihan kepala desa beserta masa jabatan kepala desa.',
  },
  {
    title: 'Pasal 33 Permendagri No. 112 Tahun 2014',
    body: 'Petunjuk teknis pelaksanaan UU Desa dan tindak lanjut Putusan MK, yang diperinci melalui Peraturan Bupati/Walikota di setiap daerah.',
  },
  {
    title: 'Perpres No. 16 Tahun 2018 jo. No. 12 Tahun 2021 jo. No. 46 Tahun 2025',
    body: 'Pengadaan Barang dan/atau Jasa Pemerintah: prinsip efisien, efektif, transparan, terbuka, bersaing, adil, akuntabel (Pasal 6); etika (Pasal 7); spesifikasi teknis & batasan merek (Pasal 19); serta Pasal 64A–64C dan aturan LKPP bila dibiayai APBDes.',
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
        note="7 dasar hukum & regulasi resmi penyelenggaraan Pilkades Digital di Indonesia."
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
          <Card className="p-4 flex-1 flex flex-col justify-center gap-1.5">
            <Tag tone="cobalt">PP &amp; Permendagri Pilkades</Tag>
            <h3 className="font-title text-sm font-bold leading-snug text-light-primary">
              PP No. 43/2014 jo. PP No. 47/2015 &amp; PP No. 11/2019; Permendagri No. 112/2014 jo. No. 65/2017 &amp; No. 72/2020
            </h3>
            <p className="text-[13px] leading-snug text-light-on-surface-variant">
              Kerangka PP &amp; Permendagri tentang Pemilihan Kepala Desa, dasar teknis pelaksanaan Pilkades Digital.
            </p>
          </Card>

          <Card className="p-4 flex-1 flex flex-col justify-center gap-1.5">
            <Tag tone="cobalt">SE Gubernur Jawa Barat</Tag>
            <h3 className="font-title text-sm font-bold leading-snug text-light-primary">
              SE Gubernur Jawa Barat No. 143/PMD.01/DPM-Desa (2025)
            </h3>
            <p className="text-[13px] leading-snug text-light-on-surface-variant">
              Pilkades berbasis elektronik/digital di Jawa Barat, serta Perda/Perbup di daerah (contoh Subang).
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
