import { ScanEye } from 'lucide-react';
import type { LightboxOpen } from './ui';
import { Card, SectionHeading, Tag } from './ui';

const MILESTONES = [
  { year: '1998–2009', title: 'Berdiri PT BIT', body: 'Inkubasi ITB (1998) hingga resmi berdiri PT BIT di Bandung (2009).', tone: 'bg-accent-amber' },
  { year: '2025', title: '148 Desa Perdana', body: 'Sukses Pilkades Digital Indramayu (139) & Karawang (9).', tone: 'bg-light-secondary' },
  { year: '2026', title: '718+ Desa (7 Kab)', body: 'Ekspansi 6 Kab Jabar & Kab. Lebong Bengkulu (1,95 Jt+ DPT).', tone: 'bg-accent-amber' },
  { year: '2027', title: '1.817 Desa Jabar', body: 'Kesiapan 12 Kab/Kota sesuai peta jalan DPMD Jawa Barat.', tone: 'bg-light-secondary' },
  { year: '2028+', title: 'Skala Nasional', body: '[DUMMY: Ekspansi VoteNow ke 15+ Provinsi luar Jawa].', tone: 'bg-light-primary' },
];

export function V2Milestones({ openLightbox }: { openLightbox: LightboxOpen }) {
  return (
    <section className="flex flex-1 flex-col gap-4">
      <SectionHeading
        tag="Peta Jalan, Studi Kasus & Dokumentasi"
        title="Milestones PT BIT & VoteNow (1998 – 2028+)"
        note="Rekam jejak dan proyeksi nasional penyelenggaraan Pilkades Digital."
        tone="outline"
      />

      <div className="bg-light-surface-container-lowest border-2 border-dashed border-light-primary rounded-2xl px-5 py-4 card-offset-sm">
        <div className="relative grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="hidden md:block absolute top-10 left-[10%] right-[10%] border-t-2 border-dashed border-light-primary" />
          {MILESTONES.map((m) => (
            <div key={m.year} className="relative z-10 flex flex-col items-center text-center gap-1.5">
              <span className="font-headline text-sm font-bold text-light-primary">{m.year}</span>
              <div className={`w-5 h-5 rounded-full border-2 border-light-primary ${m.tone}`} />
              <p className="font-title text-[13px] font-bold text-light-primary">{m.title}</p>
              <p className="text-xs text-light-on-surface-variant leading-snug">{m.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        <Card className="lg:col-span-6 p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <Tag tone="secondary">Studi Kasus Lapangan 2025</Tag>
            <span className="font-label text-[11px] font-semibold whitespace-nowrap leading-none text-light-primary">Indramayu &amp; Karawang</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <button
              type="button"
              onClick={() => openLightbox('/src/assets/images/DSC07555.jpg', 'Studi Kasus Pilkades Digital Indramayu & Karawang 2025 — VoteNow')}
              className="sm:col-span-5 rounded-lg overflow-hidden border-2 border-light-primary relative group"
            >
              <img
                src="/src/assets/images/DSC07555.jpg"
                alt="Studi kasus Pilkades Digital Indramayu dan Karawang 2025"
                className="w-full h-36 object-cover"
              />
              <span className="absolute bottom-2 right-2 px-2 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-[11px] inline-flex items-center gap-1">
                <ScanEye className="w-3.5 h-3.5" /> Lihat
              </span>
            </button>
            <div className="sm:col-span-7 flex flex-col gap-1.5">
              <h3 className="font-headline text-base font-bold text-light-primary leading-snug">
                148 Desa Sukses Tanpa Kendala Jaringan
              </h3>
              <p className="text-[13px] text-light-on-surface-variant leading-relaxed">
                Indramayu (139 Desa Digital Hybrid, partisipasi 73,89%) &amp; Karawang (9 Desa Full
                Digital, 60 TPS, partisipasi 68,52%) berjalan lancar dengan rekapitulasi cepat &amp;
                resi audit fisik.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-2.5 border-t border-light-outline-variant">
            <div className="bg-accent-amber-soft border border-light-primary rounded-lg p-2.5 text-center">
              <p className="font-headline text-base font-bold text-light-primary">148 Desa</p>
              <p className="font-label text-[11px] text-light-on-surface-variant">Terselenggara</p>
            </div>
            <div className="bg-light-surface-container border border-light-primary rounded-lg p-2.5 text-center">
              <p className="font-headline text-base font-bold text-light-secondary">73,89%</p>
              <p className="font-label text-[11px] text-light-on-surface-variant">Partisipasi</p>
            </div>
            <div className="bg-light-surface-container border border-light-primary rounded-lg p-2.5 text-center">
              <p className="font-headline text-base font-bold text-light-primary">100%</p>
              <p className="font-label text-[11px] text-light-on-surface-variant">Offline-Ready</p>
            </div>
          </div>
        </Card>

        <div className="lg:col-span-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => openLightbox('/src/assets/images/DSC07995.jpg', 'Dokumentasi Pelaksanaan Pemungutan Suara VoteNow di TPS')}
            className="text-left bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-2.5 card-offset-sm hover:bg-accent-amber-soft transition-colors flex flex-col justify-between gap-2"
          >
            <img
              src="/src/assets/images/DSC07995.jpg"
              alt="Pelaksanaan VoteNow di TPS"
              className="w-full h-[100px] object-cover rounded-lg border border-light-primary"
            />
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-label text-[11px] font-semibold whitespace-nowrap leading-none text-light-secondary block">
                  DOKUMENTASI TPS
                </span>
                <p className="font-title text-[13px] font-bold text-light-primary leading-tight">
                  Suasana Bilik VoteNow
                </p>
              </div>
              <ScanEye className="w-4 h-4 text-light-secondary shrink-0" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => openLightbox('/src/assets/images/DSC07882.JPG', 'Dokumentasi VoteNow di TPS')}
            className="text-left bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-2.5 card-offset-sm hover:bg-accent-amber-soft transition-colors flex flex-col justify-between gap-2"
          >
            <img
              src="/src/assets/images/DSC07882.JPG"
              alt="Dokumentasi VoteNow di TPS"
              className="w-full h-[100px] object-cover rounded-lg border border-light-primary"
            />
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-label text-[11px] font-semibold whitespace-nowrap leading-none text-light-secondary block">
                  DOKUMENTASI TPS
                </span>
                <p className="font-title text-[13px] font-bold text-light-primary leading-tight">
                  Suasana Bilik VoteNow
                </p>
              </div>
              <ScanEye className="w-4 h-4 text-light-secondary shrink-0" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => openLightbox('/src/assets/images/DSC07926.JPG', 'Dokumentasi Pilkades Digital')}
            className="text-left bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-2.5 card-offset-sm hover:bg-accent-amber-soft transition-colors flex flex-col justify-between gap-2"
          >
            <img
              src="/src/assets/images/DSC07926.JPG"
              alt="Dokumentasi Pilkades Digital"
              className="w-full h-[100px] object-cover rounded-lg border border-light-primary"
            />
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-label text-[11px] font-semibold whitespace-nowrap leading-none text-light-secondary block">
                  DOKUMENTASI PILKADES
                </span>
                <p className="font-title text-[13px] font-bold text-light-primary leading-tight">
                  Pelaksanaan Digital
                </p>
              </div>
              <ScanEye className="w-4 h-4 text-light-secondary shrink-0" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => openLightbox('/src/assets/images/DSC08143.JPG', 'Testimoni Panitia Desa')}
            className="text-left bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-2.5 card-offset-sm hover:bg-accent-amber-soft transition-colors flex flex-col justify-between gap-2"
          >
            <img
              src="/src/assets/images/DSC08143.JPG"
              alt="Testimoni Panitia Desa"
              className="w-full h-[100px] object-cover rounded-lg border border-light-primary"
            />
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-label text-[11px] font-semibold whitespace-nowrap leading-none text-light-secondary block">
                  TESTIMONI PANITIA
                </span>
                <p className="font-title text-[13px] font-bold text-light-primary leading-tight">
                  Panitia Desa
                </p>
              </div>
              <ScanEye className="w-4 h-4 text-light-secondary shrink-0" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
