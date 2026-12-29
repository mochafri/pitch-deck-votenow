import { Clock, Lightbulb, Printer, TriangleAlert, UserX, WifiOff, ZoomIn } from 'lucide-react';
import { IMG } from './deckAssets';
import type { LightboxOpen } from './ui';
import { SectionHeading } from './ui';

const RISKS = [
  {
    icon: Printer,
    title: '1. Biaya Cetak & Logistik Surat Suara Tinggi',
    body: 'Pengadaan jutaan surat suara kertas, kotak suara, dan distribusi ke daerah terpencil membebani anggaran daerah.',
  },
  {
    icon: TriangleAlert,
    title: '2. Surat Suara Rusak & Tidak Sah',
    body: 'Salah coblos, kertas robek, atau tanda ganda memicu suara hangus dan sengketa interpretasi saat penghitungan.',
  },
  {
    icon: Clock,
    title: '3. Rekapitulasi Lambat & Rawan Human Error',
    body: 'Penghitungan manual berjenjang menyita waktu hingga larut malam dan rawan salah catat pada formulir rekap.',
  },
  {
    icon: UserX,
    title: '4. Antrean Panjang & Validasi DPT Manual',
    body: 'Pencarian nama pada daftar kertas memperlambat alur TPS dan membuka celah kelalaian verifikasi pemilih ganda.',
  },
  {
    icon: WifiOff,
    title: '5. Area Minim Sinyal & Aksesibilitas Terbatas',
    body: 'Wilayah desa blank spot sulit mengandalkan sistem online murni, sementara lansia & disabilitas kesulitan melipat/mencoblos kertas.',
    accent: true,
  },
];

export function V3Masalah({ openLightbox }: { openLightbox: LightboxOpen }) {
  return (
    <section className="flex flex-1 flex-col gap-4">
      <SectionHeading
        tag="Mengapa Pemilihan Digital? (1/2)"
        title="5 Titik Rawan Pemilihan Konvensional"
        note="Tantangan Biaya, Waktu & Akurasi"
        tone="error"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
        <div className="lg:col-span-7 flex flex-col justify-center divide-y divide-light-outline-variant">
          {RISKS.map((risk) => (
            <div
              key={risk.title}
              className="py-[clamp(0.75rem,2.8vh,1.75rem)] flex items-start gap-3"
            >
              <span
                className={`w-10 h-10 rounded-lg border border-light-primary flex items-center justify-center shrink-0 ${
                  risk.accent
                    ? 'bg-accent-amber text-light-primary'
                    : 'bg-light-error-container text-light-on-error-container'
                }`}
              >
                <risk.icon className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-title text-sm sm:text-[15px] font-bold text-light-primary leading-snug">
                  {risk.title}
                </h3>
                <p className="text-xs leading-snug text-light-on-surface-variant mt-0.5">{risk.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          <button
            type="button"
            onClick={() =>
              openLightbox(IMG.logistics, 'Tantangan Logistik Pemilihan Konvensional')
            }
            className="relative rounded-2xl overflow-hidden border-2 border-light-primary card-offset group text-left flex-1 flex flex-col"
          >
            <img
              src={IMG.logistics}
              alt="Tantangan logistik surat suara konvensional"
              className="w-full flex-1 min-h-[200px] object-cover"
            />
            <div className="bg-light-primary text-light-on-primary px-4 py-2.5 flex items-center justify-between gap-2 shrink-0">
              <span className="font-label text-[11px] sm:text-xs font-semibold">
                Beban Logistik Kertas &amp; Distribusi TPS
              </span>
              <ZoomIn className="w-4 h-4 text-accent-amber shrink-0" />
            </div>
          </button>

          <div className="bg-accent-amber-soft border-2 border-light-primary rounded-xl p-4 flex items-center gap-3 shrink-0">
            <Lightbulb className="w-6 h-6 text-light-primary shrink-0" />
            <p className="text-xs leading-snug text-light-primary">
              <strong>Kesimpulan:</strong> Tanpa modernisasi, biaya operasional terus naik sementara
              kepercayaan publik rentan terganggu oleh lambatnya rekapitulasi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
