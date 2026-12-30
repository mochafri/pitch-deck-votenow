import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  LayoutDashboard,
  Printer,
  QrCode,
  WifiOff,
} from 'lucide-react';
import { PITCH_IMAGES, VOTENOW_HIGHLIGHTS, VOTENOW_PILLARS, VoteNowPillar } from '../data/pitchData';
import { PitchImage } from './PitchImage';

function renderPillarIcon(icon: VoteNowPillar['icon'], active: boolean) {
  const cls = `w-4 h-4 shrink-0 ${active ? 'text-accent-amber' : 'text-light-secondary'}`;
  switch (icon) {
    case 'offline':
      return <WifiOff className={cls} aria-hidden="true" />;
    case 'qr':
      return <QrCode className={cls} aria-hidden="true" />;
    case 'receipt':
      return <Printer className={cls} aria-hidden="true" />;
    case 'dashboard':
      return <LayoutDashboard className={cls} aria-hidden="true" />;
  }
}

export function VoteNowSlide() {
  const [activePillarId, setActivePillarId] = useState<string>(VOTENOW_PILLARS[0].id);
  const activePillar =
    VOTENOW_PILLARS.find((p) => p.id === activePillarId) ?? VOTENOW_PILLARS[0];

  return (
    <section
      id="votenow"
      className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[28px] p-6 sm:p-8 lg:p-9 card-offset w-full flex flex-col gap-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        {/* Visual column */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-2 -bottom-2 w-full h-full rounded-[22px] bg-light-secondary border-2 border-light-primary"
            />
            <PitchImage
              src="/src/assets/images/perangkat1.jpg"
              alt="Stasiun pemungutan suara digital VoteNow di TPS dengan tablet layar sentuh, printer termal resi, dan pemindai QR Code"
              fallbackLabel="Bilik Suara Digital VoteNow"
              className="relative z-10 w-full h-[250px] sm:h-[300px] lg:h-[320px] object-cover rounded-[22px] border-2 border-light-primary card-offset-sm"
            />
          </div>

          <div className="bg-light-primary text-light-on-primary border-2 border-light-primary rounded-[14px] px-4 py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-[11px] opacity-80 block font-medium">Layanan Resmi</span>
              <strong className="font-label text-sm font-bold text-accent-amber block truncate">
                VoteNow · votenow.id
              </strong>
            </div>
            <a
              href="https://votenow.id"
              target="_blank"
              rel="noopener noreferrer"
              className="no-print inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent-amber text-light-primary font-label text-xs font-semibold whitespace-nowrap leading-none hover:bg-accent-amber-soft transition-colors whitespace-nowrap shrink-0"
            >
              <span>Kunjungi</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Content & interactive feature pillars */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-4 py-1 rounded-full bg-accent-amber-soft text-light-primary border border-light-primary font-label text-xs font-semibold whitespace-nowrap leading-none">
              05 — APLIKASI VOTENOW
            </span>
            <span className="font-mono text-xs font-semibold text-light-secondary">
              votenow.id
            </span>
          </div>

          <div>
            <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary text-balance">
              Mengenal VoteNow: Platform Pilkades Digital PT BIT
            </h2>
            <p className="text-sm leading-relaxed text-light-on-surface-variant mt-2 text-pretty">
              <strong className="text-light-primary">VoteNow</strong> adalah layanan aplikasi pemungutan suara digital (<em>e-voting</em>) dari PT Bentang Inspira Teknologi yang dirancang khusus untuk pelaksanaan Pilkades Digital secara aman, transparan, dan terstruktur—teruji mendukung ratusan desa serta jutaan pemilih dalam Daftar Pemilih Tetap (DPT).
            </p>
          </div>

          {/* Interactive 4-pillar tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {VOTENOW_PILLARS.map((pillar) => {
              const isActive = pillar.id === activePillarId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  aria-pressed={isActive}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-[12px] border-2 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary border-light-primary card-offset-sm'
                      : 'bg-light-surface text-light-primary border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {renderPillarIcon(pillar.icon, isActive)}
                  <span className="font-label text-xs font-semibold whitespace-nowrap leading-none leading-tight">
                    {pillar.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Focused detail panel */}
          <div className="bg-light-surface border-2 border-light-primary rounded-[16px] p-4 sm:p-5 flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-headline text-base sm:text-lg font-bold text-light-primary">
                {activePillar.title}
              </h3>
              <span className="font-label text-xs font-semibold whitespace-nowrap leading-none text-light-secondary">
                {activePillar.context}
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-light-on-surface">
              {activePillar.description}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 text-xs sm:text-sm text-light-on-surface">
              {activePillar.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-snug">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom 3-column summary highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 border-t-2 border-light-primary pt-4">
        {VOTENOW_HIGHLIGHTS.map((item) => (
          <div
            key={item.label}
            className="bg-light-surface-container-low border border-light-primary rounded-[14px] px-4 py-3 flex flex-col gap-0.5"
          >
            <strong className="font-headline text-base font-extrabold text-light-primary">
              {item.label}
            </strong>
            <p className="text-xs text-light-on-surface-variant leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
