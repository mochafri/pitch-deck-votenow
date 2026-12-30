import { useState } from 'react';
import {
  BatteryCharging,
  CheckCircle2,
  Hand,
  Package,
  Printer,
  QrCode,
  Router,
  X,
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
            src="/src/assets/images/perangkat2.jpg"
            alt="Terminal pemungutan suara layar sentuh, printer termal, dan pemindai QR"
            fallbackLabel="Perangkat Terminal TPS"
            className="w-full h-[220px] sm:h-[260px] object-cover rounded-[20px] border-2 border-light-primary card-offset-sm"
          />
        </div>

        <div className="lg:col-span-7 flex flex-col gap-3">
          <span className="self-start px-4 py-1 rounded-full bg-light-secondary text-light-on-secondary font-label text-xs font-semibold whitespace-nowrap leading-none">
            04 — SOLUSI KAMI: PILKADES DIGITAL
          </span>
          <h2 className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-extrabold tracking-[-0.02em] text-light-primary text-balance">
            Dukungan Infrastruktur untuk Pilkades Digital
          </h2>
          <p className="text-sm leading-relaxed text-light-on-surface-variant">
            PT BIT menawarkan dukungan penyewaan dan kesiapan infrastruktur perangkat untuk membantu pelaksanaan Pilkades Digital.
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
          <strong className="text-light-primary">Catatan:</strong> Layanan aplikasi Pilkades Digital PT BIT adalah <strong className="text-light-primary">VoteNow (votenow.id)</strong>, yang dapat dipadukan secara terintegrasi dengan penyewaan perangkat dan dukungan teknis di bagian berikutnya.
        </p>
      </div>
    </section>
  );
}

export function HardwareSlide({ hardwareSpecs }: { hardwareSpecs: HardwareSpecOverride }) {
  const [selectedItem, setSelectedItem] = useState<HardwareItem | null>(null);
  return (
    <section id="perangkat" className="flex flex-col gap-5 w-full">
      <div>
        <span className="inline-block px-4 py-1 rounded-full bg-accent-amber-soft text-light-primary border border-light-primary font-label text-xs font-semibold whitespace-nowrap leading-none">
          06 — SOLUSI PENYEWAAN PERANGKAT
        </span>
        <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary mt-2 text-balance">
          Penyewaan Perangkat Pilkades Digital
        </h2>
        <p className="text-sm leading-relaxed text-light-on-surface-variant mt-1 max-w-4xl">
          PT BIT mendukung kebutuhan perangkat untuk pelaksanaan Pilkades Digital melalui penyewaan berdasarkan spesifikasi teknis, jumlah kebutuhan, dan kondisi lokasi pelaksanaan. (Cantumkan hanya perangkat yang masuk paket penyewaan aktual).
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {HARDWARE_ITEMS.map((item) => {
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="text-left border-2 border-light-primary rounded-[16px] p-5 card-offset-sm bg-light-surface-container-lowest flex flex-col gap-1.5 cursor-pointer hover:border-light-secondary transition-colors"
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
              <span className="mt-1 font-label text-xs font-semibold whitespace-nowrap leading-none text-light-secondary">
                Lihat Dokumentasi →
              </span>
            </button>
          );
        })}
      </div>

      {selectedItem && (
        <div
          className="no-print fixed inset-0 z-[90] flex items-center justify-center bg-black/40 backdrop-blur-sm modal-fade"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[24px] p-6 card-offset max-w-lg w-full mx-4 flex flex-col gap-4 modal-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-title text-lg font-bold text-light-primary">
                {selectedItem.number}. {selectedItem.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="w-8 h-8 rounded-full border border-light-primary bg-light-surface text-light-primary flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={
                selectedItem.id === 'voting-device'
                  ? '/src/assets/images/perangkat.jpeg'
                  : selectedItem.id === 'printer'
                    ? '/src/assets/images/printer.jpeg'
                    :                 selectedItem.id === 'verification'
                      ? '/src/assets/images/verifikasi.jpeg'
                      : selectedItem.id === 'power'
                        ? '/src/assets/images/powerpack.jpeg'
                        : selectedItem.id === 'backup'
                          ? '/src/assets/images/cadangan.jpg'
                          : '/src/assets/images/perangkat2.jpg'
              }
              alt={`Dokumentasi ${selectedItem.title}`}
              className="w-full h-[220px] object-cover rounded-[16px] border-2 border-light-primary"
            />
            <p className="text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
              {selectedItem.summary}
            </p>
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-xs font-semibold whitespace-nowrap leading-none hover:bg-light-secondary transition-colors cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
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
        <span className="self-start px-4 py-1 rounded-full bg-accent-amber-soft text-light-primary border border-light-primary font-label text-xs font-semibold whitespace-nowrap leading-none">
          07 — DUKUNGAN TEKNIS &amp; KESIAPAN OPERASIONAL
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
          </div>
        </div>
      </div>
    </section>
  );
}
