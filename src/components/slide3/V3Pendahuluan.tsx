import { Building2, House, Landmark, Users } from 'lucide-react';
import { SectionHeading, Tag } from './ui';

const TIERS = [
  {
    icon: Landmark,
    badge: 'bg-light-secondary text-light-on-secondary card-offset-sm',
    title: '1. Pemilu Nasional',
    source: 'Pasal 22E UUD 1945 • KPU RI',
    sourceTone: 'text-light-secondary',
    body: (
      <>
        Memilih <strong>Presiden &amp; Wakil Presiden</strong> serta anggota legislatif (
        <strong>DPR RI, DPD RI, DPRD Prov/Kab/Kota</strong>) dengan pengawasan Bawaslu.
      </>
    ),
    highlight: false,
  },
  {
    icon: Building2,
    badge: 'bg-accent-amber text-light-primary card-offset-sm',
    title: '2. Pilkada Serentak',
    source: 'Pasal 18(4) UUD 1945 • 545 Daerah',
    sourceTone: 'text-light-primary',
    body: (
      <>
        Memilih <strong>Gubernur, Bupati, dan Walikota</strong> beserta wakilnya secara serentak
        oleh KPU Provinsi &amp; Kabupaten/Kota.
      </>
    ),
    highlight: false,
  },
  {
    icon: House,
    badge: 'bg-light-primary text-light-on-primary',
    title: '3. Pilkades (Fokus Digitalisasi)',
    source: 'PIONIR DIGITAL',
    sourceTone: '',
    body: (
      <>
        Pemilihan <strong>Kepala Desa</strong> langsung oleh warga (Pasal 18B Ayat 2 UUD 1945 &amp;
        UU Desa) — ruang inovasi demokrasi digital tercepat di Indonesia.
      </>
    ),
    highlight: true,
  },
  {
    icon: Users,
    badge: 'bg-light-surface-container-lowest text-light-secondary card-offset-sm',
    title: '4. Pemilihan Organisasi & Komunitas',
    source: 'AD/ART Organisasi',
    sourceTone: 'text-light-on-surface-variant',
    body: (
      <>
        Pemilihan ketua <strong>ikatan alumni, koperasi, asosiasi profesi, hingga organisasi
        kampus</strong> yang fleksibel mengadopsi voting digital penuh.
      </>
    ),
    highlight: false,
  },
];

export function V3Pendahuluan() {
  return (
    <section className="flex flex-1 flex-col gap-4">
      <SectionHeading
        tag="Pendahuluan • Lanskap Demokrasi"
        title="Pemilihan di Indonesia (Macam-Macam Pemilihan)"
        note="Sumber: UUD NRI 1945, UU 7/2017 & UU Desa"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="relative flex flex-col gap-[clamp(1rem,3.8vh,2.75rem)]">
            <div
              className="hidden sm:block absolute left-[21px] top-6 bottom-6 border-l-2 border-dashed border-light-primary/60"
              aria-hidden="true"
            />
          {TIERS.map((tier) => (
            <div
              key={tier.title}
              className={`relative z-10 flex items-start gap-3 ${
                tier.highlight
                  ? 'bg-accent-amber-soft border-2 border-light-primary rounded-xl p-3 card-offset-sm'
                  : ''
              }`}
            >
              <div
                className={`w-11 h-11 rounded-full border-2 border-light-primary flex items-center justify-center shrink-0 ${tier.badge}`}
              >
                <tier.icon className="w-5 h-5" />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-headline text-[15px] sm:text-base font-bold text-light-primary">
                    {tier.title}
                  </h3>
                  {tier.highlight ? (
                    <span className="px-2 py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-[10px] font-semibold">
                      PIONIR DIGITAL
                    </span>
                  ) : (
                    <span className={`font-mono text-[10px] ${tier.sourceTone}`}>{tier.source}</span>
                  )}
                </div>
                <p
                  className={`text-xs leading-snug mt-0.5 ${
                    tier.highlight ? 'text-light-primary' : 'text-light-on-surface-variant'
                  }`}
                >
                  {tier.body}
                </p>
              </div>
            </div>
          ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="bg-light-primary text-light-on-primary rounded-2xl p-5 card-offset relative overflow-hidden flex-1 flex flex-col justify-center gap-5">
            <div>
              <span className="font-label text-[11px] font-semibold text-accent-amber">
                MENGAPA MULAI DARI PILKADES?
              </span>
              <h3 className="font-display text-2xl font-extrabold mt-1 leading-tight">
                Titik Masuk Paling Adaptif
              </h3>
              <p className="text-[13px] leading-relaxed opacity-90 mt-2">
                Berbeda dengan rezim Pemilu nasional yang terikat UU terpusat, Pilkades memberi
                ruang bagi Pemda &amp; DPMD untuk berinovasi menghadirkan bilik suara digital yang
                transparan.
              </p>
            </div>
            <div className="pt-3 border-t border-light-on-primary/20 grid grid-cols-2 gap-3">
              <div>
                <p className="font-display text-xl sm:text-2xl font-extrabold text-accent-amber tabular-nums leading-none">
                  718
                </p>
                <p className="font-label text-[11px] opacity-85 mt-1">Desa Terbukti VoteNow</p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-extrabold text-accent-amber tabular-nums leading-none">
                  1,95 Jt+
                </p>
                <p className="font-label text-[11px] opacity-85 mt-1">DPT Terlayani</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-light-surface-container border-2 border-dashed border-light-primary">
            <Tag tone="outline">Prinsip</Tag>
            <p className="text-xs leading-snug text-light-primary">
              <strong>Kesamaan Prinsip:</strong> Semua jenis pemilihan menuntut transparansi,
              kecepatan rekap, dan akuntabilitas suara.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
