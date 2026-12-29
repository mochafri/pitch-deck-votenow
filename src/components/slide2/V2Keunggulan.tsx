import { Card, Tag } from './ui';
import { ICON } from './deckAssets';

const ADVANTAGES = [
  { title: 'Biaya Lebih Efisien', body: 'Hemat biaya cetak surat suara & logistik.', image: ICON.wallet },
  { title: 'Nol Kesalahan Hitung', body: 'Rekap otomatis bebas kesalahan manual.', image: ICON.calculator },
  { title: 'Absensi & QR Code', body: 'Validasi pemilih akurat sesuai DPT.', image: ICON.phoneQr },
  { title: 'Nol Surat Suara Rusak', body: 'Bebas salah coblos atau surat rusak.', image: ICON.ballotShield },
  { title: 'Mudah (2x Sentuh)', body: 'Antarmuka bilik ramah semua usia.', image: ICON.touch },
  { title: 'Cepat & Rekap Instan', body: 'Hasil suara langsung keluar saat tutup.', image: ICON.terminal },
  { title: 'Asas LUBER JURDIL', body: 'Langsung, umum, bebas, rahasia, adil.', image: ICON.ballotBox },
  { title: '100% Offline di TPS', body: 'Andal di desa tanpa sinyal internet.', image: ICON.offlineLaptop },
  { title: 'Dukungan Penuh PT BIT', body: 'Pengadaan, QC, instalasi & SLA teknis.', image: ICON.support },
];

const SECURITY = [
  { title: '1. Gerbang Absensi Anti Pilih Ganda', body: 'Verifikasi DPT memastikan satu pemilih hanya satu suara.', image: ICON.gate },
  { title: '2. Arsitektur Offline-First di Bilik', body: 'Tanpa internet publik sehingga aman dari serangan siber.', image: ICON.terminal },
  { title: '3. Token QR Code 1 Kali Pakai', body: 'QR Code otomatis hangus setelah konfirmasi suara.', image: ICON.qrLock },
  { title: '4. Cetak Resi Fisik Kotak Audit', body: 'Jejak resi fisik siap dicocokkan ulang saat audit.', image: ICON.receipt },
  { title: '5. Cadangan Daya UPS & Unit PT BIT', body: 'Kontinuitas TPS terjaga dengan UPS & unit cadangan.', image: ICON.ups },
];

export function V2Keunggulan() {
  return (
    <section className="flex flex-1 flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Tag>Keunggulan &amp; Proteksi Sistem VoteNow</Tag>
          <h2 className="font-headline text-2xl sm:text-[30px] sm:leading-[36px] font-extrabold tracking-[-0.02em] text-light-primary mt-2">
            9 Kelebihan &amp; 5 Aspek Keamanan VoteNow
          </h2>
        </div>
        <Tag tone="cobalt">Ilustrasi setiap fitur VoteNow</Tag>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        <div className="lg:col-span-7 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label text-[11px] font-semibold text-light-secondary">
              9 KELEBIHAN VOTENOW
            </span>
            <span className="font-label text-[11px] text-light-on-surface-variant">
              Full Digital &amp; Hybrid
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 flex-1">
            {ADVANTAGES.map((item, idx) => (
              <Card key={item.title} className={`p-2.5 flex flex-col gap-1.5 ${idx === 8 ? 'bg-accent-amber-soft' : ''}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full flex-1 min-h-[46px] max-h-[110px] object-contain rounded border border-light-primary/30 bg-light-surface-container p-1"
                />
                <h3 className="font-title text-[13px] font-bold text-light-primary leading-tight">
                  {item.title}
                </h3>
                <p className="text-[11px] text-light-on-surface-variant leading-tight">{item.body}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label text-[11px] font-semibold text-light-secondary">
              5 ASPEK KEAMANAN VOTENOW
            </span>
            <span className="font-label text-[11px] text-light-on-surface-variant">Offline &amp; Teraudit</span>
          </div>
          <div className="flex flex-col gap-2 flex-1 justify-between">
            {SECURITY.map((item, idx) => (
              <div
                key={item.title}
                className={`border-2 border-light-primary rounded-lg p-2.5 card-offset-sm flex items-center gap-3 flex-1 ${
                  idx === 4 ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-lowest'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-16 h-12 shrink-0 rounded border object-contain bg-light-surface-container p-0.5 ${
                    idx === 4 ? 'border-accent-amber' : 'border-light-primary/40'
                  }`}
                />
                <div>
                  <h3 className="font-title text-[13px] font-bold leading-tight">{item.title}</h3>
                  <p className={`text-[11px] leading-tight mt-0.5 ${idx === 4 ? 'opacity-90' : 'text-light-on-surface-variant'}`}>
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
