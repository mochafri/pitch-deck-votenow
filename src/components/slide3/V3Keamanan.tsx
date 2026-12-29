import { Lock, QrCode, ReceiptText, Shield, ShieldCheck, WifiOff } from 'lucide-react';
import { SectionHeading } from './ui';

const PROTECTIONS = [
  {
    icon: WifiOff,
    badge: 'bg-accent-cobalt-soft text-light-secondary',
    title: '1. Isolasi Jaringan (Offline-First)',
    body: 'Pemungutan suara di bilik berjalan lokal tanpa internet publik, sehingga meminimalkan risiko peretasan jarak jauh saat hari-H.',
  },
  {
    icon: QrCode,
    badge: 'bg-accent-amber-soft text-light-primary',
    title: '2. Token QR Sekali Pakai & Anonim',
    body: 'QR Code otomatis hangus setelah suara masuk. Data pilihan tersimpan anonim dan dipisahkan dari identitas NIK pemilih.',
  },
  {
    icon: ReceiptText,
    badge: 'bg-light-secondary text-light-on-secondary',
    title: '3. Resi Fisik (Audit Trail Independen)',
    body: 'Pencetakan resi bukti pemilihan ke kotak audit tersegel memungkinkan verifikasi silang manual bila terjadi sengketa.',
  },
  {
    icon: Lock,
    badge: 'bg-light-primary text-accent-amber',
    title: '4. Enkripsi Lokal & Kontrol Akses',
    body: 'Penyimpanan lokal terenkripsi dengan pembatasan hak akses operator serta pencatatan log aktivitas untuk menjaga integritas data.',
  },
  {
    icon: ShieldCheck,
    badge: 'bg-accent-amber text-light-primary',
    title: '5. Pengujian QC & Cadangan Daya TPS',
    body: 'Setiap unit diuji di Gudang Pusat PT BIT Bandung serta dilengkapi UPS dan perangkat cadangan untuk mengantisipasi gangguan listrik.',
  },
];

export function V3Keamanan() {
  return (
    <section className="flex flex-1 flex-col gap-4">
      <SectionHeading
        tag="Keamanan Informasi & Integritas Data"
        title="Keamanan Informasi VoteNow & PT BIT"
        note="Pertahanan Berlapis & Audit Fisik"
        tone="secondary"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
        <div className="lg:col-span-5 bg-light-primary text-light-on-primary border-2 border-light-primary rounded-2xl p-5 card-offset flex flex-col justify-between gap-4">
          <div className="flex flex-col items-center justify-center text-center gap-2.5 flex-1">
            <div className="w-16 h-16 rounded-full bg-accent-amber text-light-primary border-4 border-light-on-primary flex items-center justify-center">
              <Shield className="w-8 h-8" />
            </div>
            <span className="font-mono text-[11px] text-accent-amber">
              ARSITEKTUR KEAMANAN BERLAPIS
            </span>
            <h3 className="font-headline text-lg sm:text-xl font-bold leading-snug">
              Isolasi Jaringan + Anonimitas + Audit Fisik
            </h3>
            <p className="text-xs leading-relaxed opacity-90">
              Dirancang untuk meminimalkan risiko manipulasi digital maupun gangguan lapangan tanpa
              mengorbankan asas kerahasiaan pemilih.
            </p>
          </div>

          <div className="rounded-xl border-2 border-dashed border-accent-amber/70 bg-light-surface-container-lowest/10 p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-accent-amber mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span className="font-label text-[11px] font-semibold">
                TEMPLATE SERTIFIKASI KEAMANAN
              </span>
            </div>
            <p className="text-[11px] leading-snug opacity-85">
              [TEMPLATE: Nomor sertifikasi ISO 27001 / hasil uji penetrasi independen PT BIT siap
              diisi]
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center divide-y divide-light-outline-variant">
          {PROTECTIONS.map((item) => (
            <div
              key={item.title}
              className="py-[clamp(0.75rem,2.8vh,1.75rem)] flex items-start gap-3"
            >
              <div
                className={`w-10 h-10 rounded-xl border-2 border-light-primary flex items-center justify-center shrink-0 ${item.badge}`}
              >
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-title text-sm sm:text-[15px] font-bold text-light-primary leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs leading-snug text-light-on-surface-variant mt-0.5">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
