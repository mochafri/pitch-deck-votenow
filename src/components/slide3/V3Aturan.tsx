import { BookOpen, BadgeCheck, CheckCircle2, FileText, Gavel } from 'lucide-react';
import { SectionHeading, TemplateSlot } from './ui';

const RULES = [
  {
    no: '01',
    icon: Gavel,
    title: 'Putusan MK No. 147/PUU-VII/2009',
    body: 'E-voting konstitusional sepanjang memenuhi LUBER JURDIL serta kesiapan teknologi, biaya, SDM, dan masyarakat.',
    style: 'bg-light-primary text-light-on-primary ml-0',
    iconTone: 'text-accent-amber',
  },
  {
    no: '02',
    icon: BookOpen,
    title: 'UU Desa No. 6/2014 jo. UU 3/2024 & PP 16/2026',
    body: 'Payung hukum pemerintahan desa, masa jabatan Kepala Desa, dan peraturan pelaksanaannya.',
    style: 'bg-light-secondary text-light-on-secondary lg:ml-4',
    iconTone: 'text-accent-amber',
  },
  {
    no: '03',
    icon: FileText,
    title: 'Permendagri 112/2014 jo. 65/2017 & 72/2020',
    body: 'Mengatur tahapan teknis Pilkades serta peran Panitia Pemilihan tingkat Kabupaten/Kota.',
    style: 'bg-light-surface-container-lowest border-2 border-light-primary text-light-primary lg:ml-8',
    iconTone: 'text-light-secondary',
  },
  {
    no: '04',
    icon: BadgeCheck,
    title: 'SE Gubernur Jabar 72/PMD.01/DPMD & Perbup',
    body: 'Rujukan teknis fasilitasi Pilkades Digital (Full Digital & Digital Hybrid) di tingkat provinsi dan kabupaten.',
    style: 'bg-accent-amber-soft border-2 border-light-primary text-light-primary lg:ml-12',
    iconTone: 'text-light-primary',
  },
];

const STANDARDS = [
  {
    title: 'Payung Hukum Daerah:',
    body: 'Perda/Perbup atau SK Kepala Daerah ditetapkan sebelum tahapan dimulai.',
  },
  {
    title: 'Bimtek & Uji Petik:',
    body: 'Pelatihan panitia PPD/KPPS dan simulasi publik bersama tokoh masyarakat.',
  },
  {
    title: 'Jejak Audit Fisik:',
    body: 'Tersedia resi kertas di kotak audit tersegel sebagai pembanding independen.',
  },
  {
    title: 'Transparansi Saksi:',
    body: 'Berita acara hasil rekapitulasi dapat diverifikasi terbuka oleh seluruh saksi.',
  },
];

export function V3Aturan() {
  return (
    <section className="flex flex-1 flex-col gap-4">
      <SectionHeading
        tag="Landasan Hukum & Tata Kelola"
        title="Aturan (Best Practice Regulasi Pemilihan Digital)"
        note="Hierarki Regulasi & Kepatuhan"
        tone="secondary"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
        <div className="lg:col-span-7 flex flex-col justify-between gap-2.5">
          {RULES.map((rule) => (
            <div
              key={rule.no}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 card-offset-sm flex-1 ${rule.style}`}
            >
              <span className="font-display text-lg sm:text-xl font-extrabold text-accent-amber w-8 text-center shrink-0">
                {rule.no}
              </span>
              <div className="flex-1">
                <h3 className="font-title text-sm font-bold leading-snug">{rule.title}</h3>
                <p className={`text-xs leading-snug mt-0.5 ${rule.style.includes('ml-0') || rule.style.includes('secondary') ? 'opacity-90' : 'text-light-on-surface-variant'}`}>
                  {rule.body}
                </p>
              </div>
              <rule.icon className={`w-5 h-5 shrink-0 ${rule.iconTone}`} />
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 flex flex-col gap-3">
          <h3 className="font-headline text-base sm:text-lg font-bold text-light-primary">
            4 Standar Kepatuhan Best Practice
          </h3>
          <div className="divide-y divide-light-outline-variant flex-1 flex flex-col justify-between">
            {STANDARDS.map((item) => (
              <div key={item.title} className="py-2.5 flex items-start gap-2.5 flex-1 items-center">
                <CheckCircle2 className="w-5 h-5 text-accent-amber shrink-0" />
                <p className="text-xs leading-snug text-light-on-surface">
                  <strong>{item.title}</strong> {item.body}
                </p>
              </div>
            ))}
          </div>

          <TemplateSlot
            icon={FileText}
            title="Template Lampiran Perda / SK Daerah (Siap Diisi)"
            subtitle="Tambahkan nomor regulasi daerah Anda"
            className="!py-4 shrink-0"
          />
        </div>
      </div>
    </section>
  );
}
