import { ClipboardCheck, Gavel, Mail, MapPin, Phone, Rocket, Vote } from 'lucide-react';
import { Tag } from './ui';
import type { LightboxOpen } from './ui';

const POINTS = [
  {
    no: '01',
    icon: Gavel,
    tone: 'text-accent-amber',
    title: 'Sah Secara Regulasi',
    body: 'Berlandaskan Putusan MK 147/2009, UU Desa, Permendagri, dan regulasi daerah.',
  },
  {
    no: '02',
    icon: ClipboardCheck,
    tone: 'text-accent-amber',
    title: 'Menjawab Tantangan Lapangan',
    body: 'Hemat logistik cetak, nol suara rusak, rekap cepat, dan ramah lansia/disabilitas.',
  },
  {
    no: '03',
    icon: Vote,
    tone: 'text-accent-amber',
    title: 'Terbukti di 718 Desa & 1,95 Jt+ DPT',
    body: 'Berjalan dengan arsitektur Offline-First, QR Code sekali pakai, dan Resi Audit Fisik.',
  },
  {
    no: '04',
    icon: Rocket,
    tone: 'text-light-secondary',
    title: 'Siap Simulasi & Uji Petik',
    body: 'Tersedia skema Full Digital maupun Digital Hybrid sesuai kesiapan tiap daerah.',
  },
];

export function V3Kesimpulan({ openLightbox }: { openLightbox?: LightboxOpen }) {
  return (
    <section className="flex flex-1 flex-col justify-between gap-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <Tag>Kesimpulan &amp; Ajakan Kolaborasi</Tag>
          <h2 className="font-display text-[28px] leading-[34px] sm:text-[38px] sm:leading-[44px] xl:text-[44px] xl:leading-[50px] tracking-[-0.03em] font-extrabold text-light-primary text-balance">
            Pemilihan Digital yang Aman, Inklusif &amp; Teruji
          </h2>

          <div className="divide-y divide-light-outline-variant mt-1">
            {POINTS.map((point) => (
              <div key={point.no} className="py-2.5 flex items-center gap-3">
                <span className="font-display text-xl font-extrabold text-light-secondary w-8 shrink-0">
                  {point.no}
                </span>
                <point.icon className={`w-5 h-5 shrink-0 ${point.tone}`} />
                <div>
                  <p className="font-title text-sm font-bold text-light-primary">{point.title}</p>
                  <p className="text-xs leading-snug text-light-on-surface-variant">{point.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-light-primary text-light-on-primary border-2 border-light-primary rounded-2xl p-5 card-offset flex flex-col gap-4">
          <button
            type="button"
            onClick={() => openLightbox?.('/src/assets/images/qr-wa.png', 'QR Code WhatsApp PT BIT')}
            className="w-full"
          >
            <img
              src="/src/assets/images/qr-wa.png"
              alt="QR Code WhatsApp PT BIT"
              className="w-36 h-36 mx-auto object-contain rounded-xl bg-light-surface-container-lowest border-2 border-accent-amber p-4"
            />
          </button>

          <div className="space-y-2 text-xs">
            <p className="font-label text-[11px] font-semibold text-accent-amber">
              KONTAK RESMI PT BIT &amp; VOTENOW
            </p>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-accent-amber shrink-0" />
              <span>info@bit.co.id • admin@votenow.id</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-accent-amber shrink-0" />
              <span>(022) 2500 579 • 0881-0233-17854</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-accent-amber shrink-0 mt-0.5" />
              <span>Jl. Merak Ngibing No.12, Sukaluyu, Bandung 40122</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-light-secondary text-light-on-secondary border-t-2 border-light-primary -mx-6 -mb-6 sm:-mx-8 sm:-mb-8 lg:-mx-10 lg:-mb-10 mt-auto px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
        <span className="font-label text-sm font-bold">
          TERIMA KASIH • PT BENTANG INSPIRA TEKNOLOGI (PT BIT)
        </span>
        <span className="font-label text-xs sm:text-[13px]">votenow.id • bit.co.id • 2026</span>
      </div>
    </section>
  );
}
