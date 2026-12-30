import { Accessibility, ClipboardCheck, Gavel, Leaf, MousePointerClick, Zap } from 'lucide-react';
import { SectionHeading } from './ui';

const COMPARISON = [
  { icon: Leaf, before: 'Surat suara kertas masif', after: 'Efisiensi logistik TPS' },
  { icon: MousePointerClick, before: 'Coblos rusak / tidak sah', after: '2X Sentuh konfirmasi valid' },
  { icon: Zap, before: 'Rekap manual berhari-hari', after: 'Rekap otomatis seketika' },
];

export function V3Solusi() {
  return (
    <section className="flex flex-1 flex-col gap-4">
      <SectionHeading
        tag="Mengapa Pemilihan Digital? (2/2)"
        title="Solusi: Menjawab Masalah, PDP, LUBER JURDIL & Aksesibilitas"
        note="Transformasi Konvensional → Digital"
        tone="secondary"
      />

      <div className="bg-light-surface-container-lowest border-2 border-light-primary rounded-2xl p-4 card-offset-sm shrink-0">
        <span className="font-label text-[11px] font-semibold text-light-secondary block mb-2">
          1. MENJAWAB PERMASALAHAN TEKNIS DI LAPANGAN
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {COMPARISON.map((item) => (
            <div
              key={item.before}
              className="flex items-center gap-3 bg-light-surface-container rounded-lg p-3 border border-light-outline-variant"
            >
              <span className="w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-primary flex items-center justify-center shrink-0">
                <item.icon className="w-4 h-4 text-light-secondary" />
              </span>
              <div className="text-xs leading-snug whitespace-nowrap">
                <p className="text-light-on-surface-variant line-through whitespace-nowrap leading-none">{item.before}</p>
                <p className="font-title font-bold text-light-primary whitespace-nowrap leading-none">→ {item.after}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
        <div className="bg-accent-amber-soft border-2 border-light-primary rounded-2xl p-4 card-offset-sm flex flex-col justify-between gap-3">
          <div className="flex flex-1 flex-col justify-center">
            <div className="w-10 h-10 rounded-full bg-accent-amber border-2 border-light-primary flex items-center justify-center mb-2">
              <ClipboardCheck className="w-5 h-5 text-light-primary" />
            </div>
            <h3 className="font-headline text-base sm:text-lg font-bold text-light-primary">
              2. Mendukung PDP / Panitia
            </h3>
            <p className="text-xs leading-snug text-light-primary mt-1.5">
              Pengelolaan DPT digital terintegrasi, absensi cepat, serta otomatisasi berita acara
              yang meringankan beban kerja petugas TPS.
            </p>
          </div>
          <span className="font-mono text-[11px] text-light-primary pt-2 border-t border-light-primary/25">
            Tertib • Cepat • Akurat
          </span>
        </div>

        <div className="bg-light-primary text-light-on-primary border-2 border-light-primary rounded-2xl p-4 card-offset-sm flex flex-col justify-between gap-3">
          <div className="flex flex-1 flex-col justify-center">
            <div className="w-10 h-10 rounded-full bg-accent-amber flex items-center justify-center mb-2">
              <Gavel className="w-5 h-5 text-light-primary" />
            </div>
            <h3 className="font-headline text-base sm:text-lg font-bold">
              3. Menjaga Asas LUBER JURDIL
            </h3>
            <p className="text-xs leading-snug opacity-90 mt-1.5">
              <strong>Langsung &amp; Bebas</strong> di bilik tertutup, <strong>Rahasia</strong>{' '}
              lewat QR Code anonim, serta <strong>Jujur &amp; Adil</strong> lewat cetak resi fisik
              kotak audit.
            </p>
          </div>
          <span className="font-mono text-[11px] text-accent-amber pt-2 border-t border-light-on-primary/20">
            Anonim + Audit Fisik
          </span>
        </div>

        <div className="bg-light-secondary text-light-on-secondary border-2 border-light-primary rounded-2xl p-4 card-offset-sm flex flex-col justify-between gap-3">
          <div className="flex flex-1 flex-col justify-center">
            <div className="w-10 h-10 rounded-full bg-light-surface-container-lowest border-2 border-light-primary flex items-center justify-center mb-2">
              <Accessibility className="w-5 h-5 text-light-secondary" />
            </div>
            <h3 className="font-headline text-base sm:text-lg font-bold">4. Aksesibilitas Inklusif</h3>
            <p className="text-xs leading-snug opacity-90 mt-1.5">
              Layar sentuh kontras tinggi dengan foto besar ramah lansia, dukungan pendampingan
              disabilitas, serta berjalan penuh secara offline di area blank spot.
            </p>
          </div>
          <span className="font-mono text-[11px] text-accent-amber pt-2 border-t border-light-on-secondary/25">
            Ramah Lansia &amp; Disabilitas
          </span>
        </div>
      </div>
    </section>
  );
}
