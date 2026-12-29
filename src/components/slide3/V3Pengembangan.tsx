import { Fingerprint, Map, Rocket, Sparkles, Vote } from 'lucide-react';
import { SectionHeading } from './ui';

const MILESTONES = [
  {
    icon: Vote,
    circle: 'bg-light-primary text-accent-amber',
    badge: 'bg-light-primary text-light-on-primary',
    year: '2026 • SAAT INI',
    title: 'Konsolidasi 718 Desa',
    body: 'Optimalisasi skema Full Digital & Digital Hybrid, standarisasi SOP bimbingan teknis, serta penguatan logistik perangkat regional.',
  },
  {
    icon: Map,
    circle: 'bg-light-secondary text-light-on-secondary',
    badge: 'bg-light-secondary text-light-on-secondary',
    year: '2027 • EKSPANSI',
    title: '12 Kab/Kota & Lintas Provinsi',
    body: 'Mendukung peta jalan DPMD Jawa Barat (12 Kab/Kota di 2027) serta perluasan implementasi di luar Pulau Jawa.',
  },
  {
    icon: Rocket,
    circle: 'bg-accent-amber text-light-primary',
    badge: 'bg-accent-amber-soft border border-light-primary text-light-primary',
    year: '2028+ • SKALA NASIONAL',
    title: '1.817+ Desa & Multi-Sektor',
    body: 'Kesiapan melayani 292+ desa lanjutan di 2028 serta adaptasi VoteNow untuk pemilihan kampus, koperasi, dan asosiasi profesi.',
  },
];

export function V3Pengembangan() {
  return (
    <section className="flex flex-1 flex-col gap-4">
      <SectionHeading
        tag="Inovasi & Peta Jalan Berkelanjutan"
        title="Pengembangan Kedepan (VoteNow & PT BIT)"
        note="Roadmap 2026 – 2028+"
      />

      <div className="flex-1 flex items-center">
        <div className="relative w-full py-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {MILESTONES.map((item) => (
            <div key={item.year} className="flex flex-col items-start gap-1.5">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-12 h-12 rounded-full border-2 border-light-primary flex items-center justify-center card-offset-sm shrink-0 ${item.circle}`}
                >
                  <item.icon className="w-5 h-5" />
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold ${item.badge}`}
                >
                  {item.year}
                </span>
              </div>
              <h3 className="font-headline text-base sm:text-lg font-bold text-light-primary mt-1">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-light-on-surface-variant">{item.body}</p>
            </div>
          ))}
        </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 border-t-2 border-light-primary/15 shrink-0">
        <div className="border-l-4 border-light-secondary pl-4 flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-accent-cobalt-soft border border-light-primary flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-light-secondary" />
          </div>
          <div>
            <span className="font-label text-[11px] font-semibold text-light-secondary">
              KAPABILITAS AI &amp; GIS PT BIT
            </span>
            <h3 className="font-title text-sm font-bold text-light-primary">
              Analitik AI &amp; Pemetaan Geospasial TPS
            </h3>
            <p className="text-xs leading-snug text-light-on-surface-variant mt-0.5">
              Memanfaatkan kapabilitas <em>AI Data Management</em> dan <em>GIS</em> PT BIT untuk
              pemantauan partisipasi real-time serta optimasi distribusi perangkat
              antar-kecamatan.
            </p>
          </div>
        </div>

        <div className="template-slot rounded-xl border-2 border-dashed border-light-primary p-4 flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-accent-amber border border-light-primary flex items-center justify-center shrink-0">
            <Fingerprint className="w-5 h-5 text-light-primary" />
          </div>
          <div>
            <span className="font-label text-[11px] font-semibold text-light-primary">
              R&amp;D BIOMETRIK &amp; AKSESIBILITAS [DUMMY]
            </span>
            <h3 className="font-title text-sm font-bold text-light-primary">
              e-KTP Reader &amp; Mode Audio Disabilitas
            </h3>
            <p className="text-xs leading-snug text-light-on-surface-variant mt-0.5">
              [DUMMY: Pengembangan opsi verifikasi biometrik/e-KTP di meja pendaftaran serta panduan
              suara penuh bagi pemilih disabilitas netra].
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
