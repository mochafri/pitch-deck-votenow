import { useState } from 'react';
import {
  BatteryCharging,
  CheckCircle2,
  Hand,
  Package,
  Printer,
  QrCode,
  Router,
} from 'lucide-react';
import {
  DEPLOYMENT_STAGES,
  HARDWARE_ITEMS,
  HardwareItem,
  HardwareSpecOverride,
  PITCH_IMAGES,
  PitchProfile,
  SOLUTION_CHECKLIST,
  SUPPORT_ITEMS,
  VOTING_FLOW_STEPS,
} from '../data/pitchData';
import { PitchImage } from './PitchImage';

function renderHardwareIcon(icon: HardwareItem['icon'], color: HardwareItem['iconColor']) {
  const colorClass = color === 'cobalt' ? 'text-light-secondary' : 'text-accent-amber';
  const cls = `w-6 h-6 ${colorClass}`;
  switch (icon) {
    case 'touch':
      return <Hand className={cls} aria-hidden="true" />;
    case 'print':
      return <Printer className={cls} aria-hidden="true" />;
    case 'qr':
      return <QrCode className={cls} aria-hidden="true" />;
    case 'battery':
      return <BatteryCharging className={cls} aria-hidden="true" />;
    case 'router':
      return <Router className={cls} aria-hidden="true" />;
    case 'inventory':
      return <Package className={cls} aria-hidden="true" />;
  }
}

export function SolutionSlide() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = VOTING_FLOW_STEPS[activeStepIndex];

  return (
    <section
      id="solusi"
      className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[28px] p-6 sm:p-8 lg:p-9 card-offset flex flex-col gap-5 w-full"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5">
          <PitchImage
            src={PITCH_IMAGES.digitalKiosk}
            alt="Terminal pemungutan suara layar sentuh, printer termal, dan pemindai QR"
            fallbackLabel="Perangkat Terminal TPS"
            className="w-full h-[220px] sm:h-[260px] object-cover rounded-[20px] border-2 border-light-primary card-offset-sm"
          />
        </div>

        <div className="lg:col-span-7 flex flex-col gap-3">
          <span className="self-start px-4 py-1 rounded-full bg-light-secondary text-light-on-secondary font-label text-xs font-semibold">
            05 — SOLUSI KAMI: PILKADES DIGITAL
          </span>
          <h2 className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-extrabold tracking-[-0.02em] text-light-primary text-balance">
            Dukungan Infrastruktur untuk Pilkades Digital
          </h2>
          <p className="text-sm leading-relaxed text-light-on-surface-variant">
            PT BIT menawarkan dukungan pengadaan dan kesiapan infrastruktur perangkat untuk membantu pelaksanaan Pilkades Digital.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-light-on-surface">
            {SOLUTION_CHECKLIST.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-snug">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive 6-Step Flow */}
      <div className="border-t-2 border-light-primary pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="font-headline text-base sm:text-lg font-bold text-light-primary">
            Alur Umum Penggunaan (Klik langkah untuk menyorot)
          </h3>
          <span className="font-mono text-xs font-semibold text-light-secondary tabular-nums">
            Langkah {activeStep.number} / 06
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {VOTING_FLOW_STEPS.map((step, index) => {
            const isActive = index === activeStepIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStepIndex(index)}
                aria-pressed={isActive}
                className={`text-left p-3.5 rounded-[14px] border-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary ${
                  isActive
                    ? 'border-light-primary bg-accent-amber-soft card-offset-sm'
                    : 'border-light-outline-variant bg-light-surface hover:border-light-primary'
                }`}
              >
                <span className="font-mono text-xs font-semibold text-light-secondary block tabular-nums mb-1">
                  {step.number}
                </span>
                <span
                  className={`text-xs leading-snug block text-light-primary ${
                    isActive ? 'font-bold' : 'font-normal'
                  }`}
                >
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 bg-light-surface border border-light-primary rounded-[12px] p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex-1">
            <p className="font-label text-xs font-bold text-light-secondary">
              Tahap {activeStep.number} · {activeStep.actor} · {activeStep.device}
            </p>
            <p className="text-xs sm:text-sm text-light-on-surface mt-0.5 leading-relaxed">
              {activeStep.detail}
            </p>
          </div>
          <div className="no-print flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={activeStepIndex === 0}
              onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
              className="px-3 py-1.5 rounded-full border border-light-primary bg-light-surface-container-lowest text-xs font-label font-semibold text-light-primary disabled:opacity-40 hover:bg-accent-amber-soft transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              disabled={activeStepIndex === VOTING_FLOW_STEPS.length - 1}
              onClick={() => setActiveStepIndex((i) => Math.min(VOTING_FLOW_STEPS.length - 1, i + 1))}
              className="px-3 py-1.5 rounded-full border border-light-primary bg-light-primary text-xs font-label font-semibold text-light-on-primary disabled:opacity-40 hover:bg-light-secondary transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              Berikutnya
            </button>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-light-on-surface-variant mt-2.5">
          <strong className="text-light-primary">Catatan:</strong> Layanan aplikasi Pilkades Digital PT BIT adalah <strong className="text-light-primary">VoteNow (votenow.id)</strong>, yang dapat dipadukan secara terintegrasi dengan pengadaan perangkat dan dukungan teknis di bagian berikutnya.
        </p>
      </div>
    </section>
  );
}

export function HardwareSlide({ hardwareSpecs }: { hardwareSpecs: HardwareSpecOverride }) {
  const [selectedHardwareId, setSelectedHardwareId] = useState<string | null>(null);
  const selectedHardware = HARDWARE_ITEMS.find((h) => h.id === selectedHardwareId) ?? null;

  const specRows = [
    { label: 'Nama & merek:', value: hardwareSpecs.brand },
    { label: 'Model/tipe:', value: hardwareSpecs.model },
    { label: 'Prosesor:', value: hardwareSpecs.processor },
    { label: 'RAM & penyimpanan:', value: hardwareSpecs.ramStorage },
    { label: 'Ukuran layar:', value: hardwareSpecs.screenSize },
    { label: 'Sistem operasi:', value: hardwareSpecs.os },
    { label: 'Konektivitas:', value: hardwareSpecs.connectivity },
    { label: 'Garansi:', value: hardwareSpecs.warranty },
    { label: 'Jumlah per TPS:', value: hardwareSpecs.qtyPerTps },
  ];

  return (
    <section id="perangkat" className="flex flex-col gap-5 w-full">
      <div>
        <span className="inline-block px-4 py-1 rounded-full bg-accent-amber-soft text-light-primary border border-light-primary font-label text-xs font-semibold">
          07 — SOLUSI PENGADAAN PERANGKAT
        </span>
        <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary mt-2 text-balance">
          Pengadaan Perangkat Pilkades Digital
        </h2>
        <p className="text-sm leading-relaxed text-light-on-surface-variant mt-1 max-w-4xl">
          PT BIT mendukung kebutuhan perangkat untuk pelaksanaan Pilkades Digital melalui pengadaan berdasarkan spesifikasi teknis, jumlah kebutuhan, dan kondisi lokasi pelaksanaan. (Cantumkan hanya perangkat yang masuk paket pengadaan aktual).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {HARDWARE_ITEMS.map((item) => {
            const isSelected = selectedHardwareId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedHardwareId(isSelected ? null : item.id)}
                aria-pressed={isSelected}
                className={`text-left border-2 border-light-primary rounded-[16px] p-5 card-offset-sm card-offset-hover flex flex-col gap-1.5 cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-accent-amber-soft'
                    : 'bg-light-surface-container-lowest hover:bg-light-surface'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  {renderHardwareIcon(item.icon, item.iconColor)}
                  <span className="font-mono text-[11px] font-semibold text-light-on-surface-variant tabular-nums">
                    0{item.number}
                  </span>
                </div>
                <h3 className="font-title text-base font-bold text-light-primary mt-1 leading-snug">
                  {item.number}. {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-light-on-surface-variant">{item.summary}</p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-4 bg-light-primary text-light-on-primary border-2 border-light-primary rounded-[16px] p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-headline text-lg font-bold text-accent-amber">
                {selectedHardware ? selectedHardware.title : 'Informasi Teknis Perangkat'}
              </h3>
              {selectedHardware && (
                <button
                  type="button"
                  onClick={() => setSelectedHardwareId(null)}
                  className="no-print text-xs font-label text-accent-amber-soft underline hover:text-white cursor-pointer shrink-0"
                >
                  Ringkasan
                </button>
              )}
            </div>

            {selectedHardware ? (
              <div className="flex flex-col gap-3 text-xs sm:text-sm">
                <div className="border-b border-light-primary-container pb-2.5">
                  <span className="opacity-75 block text-xs">Peran operasional</span>
                  <strong className="font-label font-semibold text-white">{selectedHardware.focusRole}</strong>
                </div>
                <div className="border-b border-light-primary-container pb-2.5">
                  <span className="opacity-75 block text-xs">Referensi kategori</span>
                  <strong className="font-label font-semibold text-accent-amber">{selectedHardware.specHighlight}</strong>
                </div>
                <div>
                  <span className="opacity-75 block text-xs mb-1.5">Daftar pemeriksaan QC</span>
                  <ul className="flex flex-col gap-1.5">
                    {selectedHardware.keyChecks.map((chk, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-light-on-primary-container">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-amber shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{chk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <dl className="flex flex-col gap-2 text-xs sm:text-sm">
                {specRows.map((row, idx) => (
                  <div
                    key={row.label}
                    className={`flex justify-between gap-3 ${
                      idx < specRows.length - 1 ? 'border-b border-light-primary-container pb-1.5' : ''
                    }`}
                  >
                    <dt className="opacity-80">{row.label}</dt>
                    <dd className="font-label font-semibold text-right break-words">{row.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <p className="text-[11px] opacity-70 leading-relaxed">
            {selectedHardware
              ? 'Klik kartu lain atau "Ringkasan" untuk kembali ke tabel spesifikasi umum.'
              : 'Klik salah satu kartu kategori perangkat di samping untuk melihat fokus peran & poin QC.'}
          </p>
        </div>
      </div>
    </section>
  );
}

export function ProcessSlide() {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(6);

  return (
    <section id="proses" className="flex flex-col gap-6 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <span className="inline-block px-4 py-1 rounded-full bg-accent-cobalt-soft text-light-primary border border-light-primary font-label text-xs font-semibold">
            08 — PROSES PENGADAAN &amp; DISTRIBUSI
          </span>
          <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary mt-2 text-balance">
            Proses Pengadaan Hingga Distribusi
          </h2>
          <p className="text-sm leading-relaxed text-light-on-surface-variant mt-2">
            PT BIT menerapkan 7 tahapan kerja terstruktur untuk membantu memastikan perangkat tersedia dan siap digunakan sesuai jadwal proyek.
          </p>
        </div>
        <div className="lg:col-span-5">
          <PitchImage
            src={PITCH_IMAGES.fieldDeployment}
            alt="Tim teknisi memeriksa dan mengemas perangkat di ruang staging sebelum pengiriman"
            fallbackLabel="Ruang Staging & Pengemasan"
            className="w-full h-[190px] sm:h-[200px] object-cover rounded-[20px] border-2 border-light-primary card-offset-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {DEPLOYMENT_STAGES.map((stage, idx) => {
          const isHighlighted = activeStageIndex === idx;
          const badgeStyle =
            stage.accent === 'amber'
              ? 'bg-accent-amber text-light-primary'
              : stage.accent === 'cobalt'
              ? 'bg-light-secondary text-light-on-secondary'
              : 'bg-light-primary text-light-on-primary';

          return (
            <button
              key={stage.number}
              type="button"
              onClick={() => setActiveStageIndex(idx)}
              aria-pressed={isHighlighted}
              className={`text-left border-2 border-light-primary rounded-[16px] p-5 card-offset-sm card-offset-hover cursor-pointer transition-colors ${
                stage.spanTwo ? 'sm:col-span-2' : ''
              } ${
                isHighlighted
                  ? 'bg-accent-cobalt-soft/45'
                  : 'bg-light-surface-container-lowest hover:bg-light-surface'
              }`}
            >
              <span className={`inline-block px-2.5 py-0.5 rounded-full font-label text-xs font-semibold ${badgeStyle}`}>
                {stage.number}
              </span>
              <h3 className="font-title text-base font-bold text-light-primary mt-2.5">{stage.title}</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-light-on-surface-variant mt-1">
                {stage.description}
                {stage.spanTwo && (
                  <>
                    {' '}
                    <strong className="text-light-primary">HASIL:</strong> {stage.deliverable}
                  </>
                )}
              </p>
              {!stage.spanTwo && isHighlighted && (
                <p className="text-xs text-light-primary font-medium mt-2.5 pt-2 border-t border-light-primary/20">
                  <strong>Hasil:</strong> {stage.deliverable}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function SupportSlide({ profile }: { profile: PitchProfile }) {
  return (
    <section id="dukungan" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
      <div className="lg:col-span-5">
        <PitchImage
          src={PITCH_IMAGES.supportHelpdesk}
          alt="Tim helpdesk dan dukungan teknis PT BIT memantau kesiapan sistem"
          fallbackLabel="Tim Helpdesk & Dukungan Teknis"
          className="w-full h-[300px] sm:h-[380px] object-cover rounded-[28px] border-2 border-light-primary card-offset"
        />
      </div>

      <div className="lg:col-span-7 flex flex-col gap-4">
        <span className="self-start px-4 py-1 rounded-full bg-accent-amber-soft text-light-primary border border-light-primary font-label text-xs font-semibold">
          09 — DUKUNGAN TEKNIS &amp; KESIAPAN OPERASIONAL
        </span>
        <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary text-balance">
          Dukungan Teknis dan Kesiapan Operasional
        </h2>
        <p className="text-sm leading-relaxed text-light-on-surface-variant">
          Keberhasilan implementasi teknologi tidak hanya ditentukan oleh ketersediaan perangkat, tetapi juga oleh kesiapan pengguna dan dukungan ketika terjadi kendala.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          <div className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-5 card-offset-sm">
            <h3 className="font-headline text-lg font-bold text-light-secondary mb-2.5">
              Dukungan yang Disediakan
            </h3>
            <ul className="text-xs sm:text-sm text-light-on-surface flex flex-col gap-1.5 leading-relaxed">
              {SUPPORT_ITEMS.map((item, idx) => (
                <li key={idx}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-5 card-offset-sm flex flex-col justify-between gap-3">
            <div>
              <h3 className="font-headline text-lg font-bold text-light-primary mb-2.5">
                Penanganan Kendala &amp; SLA
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-light-on-surface">
                1. Laporan operator → 2. Identifikasi awal → 3. Panduan/perbaikan → 4. Eskalasi/penggantian → 5. Dokumentasi.
              </p>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-light-on-surface-variant pt-2 border-t border-light-outline-variant/60">
              <strong className="text-light-primary">SLA:</strong> Respons {profile.slaResponse} • Jam{' '}
              {profile.slaHours} • Kanal {profile.slaChannel} • Wilayah {profile.slaCoverage} • Teknisi{' '}
              {profile.slaTechnicians}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
