import {
  ArrowRight,
  Award,
  BadgeCheck,
  BarChart3,
  Building2,
  MapPin,
  QrCode,
  TrendingUp,
  Users,
  WifiOff,
} from 'lucide-react';
import { SectionHeading } from './ui';

const STATS = [
  {
    icon: Award,
    circle: 'bg-accent-amber-soft text-light-primary',
    value: '17+ Thn',
    valueTone: 'text-light-primary',
    label: '500+ Proyek GovTech',
  },
  {
    icon: Building2,
    circle: 'bg-accent-cobalt-soft text-light-secondary',
    value: '718 Desa',
    valueTone: 'text-light-secondary',
    label: '9 Pelaksanaan (2025–2026)',
  },
  {
    icon: Users,
    circle: 'bg-accent-amber text-light-primary',
    value: '1.957.449',
    valueTone: 'text-light-primary',
    label: 'DPT • 2.269 TPS',
  },
  {
    icon: TrendingUp,
    circle: 'bg-light-primary text-accent-amber',
    value: '72,13%',
    valueTone: 'text-light-primary',
    label: 'Maks 82,33% (Kab. Bekasi)',
  },
];

const FLOW = [
  {
    icon: BadgeCheck,
    badge: 'bg-accent-amber text-light-primary border-light-on-primary',
    step: '01 • GERBANG',
    title: 'Absensi & DPT',
    body: 'Verifikasi hak pilih sah sebelum masuk bilik.',
  },
  {
    icon: QrCode,
    badge: 'bg-light-secondary text-light-on-secondary border-light-on-primary',
    step: '02 • TOKEN',
    title: 'Scan QR Code',
    body: 'Buka surat suara sekali pakai; cegah pilih ganda.',
  },
  {
    icon: MapPin,
    badge: 'bg-light-surface-container-lowest text-light-primary border-accent-amber',
    step: '03 • BILIK',
    title: 'Voting & Resi',
    body: 'Pilih offline & cetak resi bukti audit fisik.',
  },
  {
    icon: BarChart3,
    badge: 'bg-accent-amber text-light-primary border-light-on-primary',
    step: '04 • HASIL',
    title: 'Rekap Otomatis',
    body: 'Hasil langsung tampil & siap verifikasi saksi.',
  },
];

export function V3Pengalaman() {
  return (
    <section className="flex flex-1 flex-col justify-between gap-3">
      <SectionHeading
        tag="Pengalaman & Implementasi Nyata"
        title="Pengalaman PT BIT & VoteNow + Detail Solusi + Alur TPS"
        note="Sumber: bit.co.id & votenow.id"
        tone="secondary"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-light-primary/20 bg-light-surface-container-lowest border-2 border-light-primary rounded-2xl py-2.5 px-3 card-offset-sm shrink-0">
        {STATS.map((stat) => (
          <div key={stat.value} className="px-2.5 py-1 flex items-center gap-2.5">
            <div
              className={`w-9 h-9 rounded-full border border-light-primary flex items-center justify-center shrink-0 ${stat.circle}`}
            >
              <stat.icon className="w-4 h-4" />
            </div>
            <div>
              <p
                className={`font-display text-lg sm:text-xl font-extrabold tabular-nums leading-none ${stat.valueTone}`}
              >
                {stat.value}
              </p>
              <p className="text-[11px] text-light-on-surface-variant mt-0.5 leading-tight">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center shrink-0">
        <div className="lg:col-span-6 border-l-4 border-light-secondary pl-3 space-y-1">
          <span className="font-label text-[11px] font-semibold text-light-secondary">
            REKAM JEJAK &amp; CAKUPAN WILAYAH
          </span>
          <p className="text-xs leading-snug text-light-on-surface">
            <strong>PT BIT (ITB 1998 / 2009):</strong> Pengembang{' '}
            <em>SIPD, Perizinan Online Bandung, KPU SIDAPIL/SATUPETA, &amp; KPU Coklit</em>.
          </p>
          <p className="text-xs leading-snug text-light-on-surface-variant">
            <strong>Full Digital (420 Desa):</strong> Karawang, Sumedang, Cianjur, Subang, Ciamis.{' '}
            <strong>Hybrid (298 Desa):</strong> Indramayu, Bekasi, Lebong Bengkulu.
          </p>
        </div>

        <div className="lg:col-span-6 flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 bg-light-surface-container-lowest border border-light-primary rounded-full px-3 py-1.5">
            <BadgeCheck className="w-4 h-4 text-light-secondary" />
            <span className="text-xs font-semibold text-light-primary">Absensi Digital</span>
          </div>
          <div className="flex items-center gap-1.5 bg-light-surface-container-lowest border border-light-primary rounded-full px-3 py-1.5">
            <BadgeCheck className="w-4 h-4 text-light-secondary" />
            <span className="text-xs font-semibold text-light-primary">Pengelolaan DPT</span>
          </div>
          <div className="flex items-center gap-1.5 bg-accent-amber-soft border border-light-primary rounded-full px-3 py-1.5">
            <WifiOff className="w-4 h-4 text-light-primary" />
            <span className="text-xs font-semibold text-light-primary">Offline-First di TPS</span>
          </div>
        </div>
      </div>

      <div className="bg-light-primary text-light-on-primary border-2 border-light-primary rounded-2xl px-5 py-4 card-offset-sm flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <span className="font-label text-[11px] font-semibold text-accent-amber">
            ALUR PELAKSANAAN DI TPS (4 TAHAP TERSTRUKTUR)
          </span>
          <span className="font-mono text-[10px] text-light-on-primary/70 hidden sm:inline">
            Gerbang Masuk → Bilik Suara → Rekap
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {FLOW.map((step, idx) => (
            <div key={step.step} className="flex items-start gap-2.5 relative">
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 border-2 ${step.badge}`}
              >
                <step.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <span className="font-mono text-[10px] text-accent-amber block">{step.step}</span>
                <strong className="font-title text-sm font-bold block leading-snug">
                  {step.title}
                </strong>
                <span className="text-[11px] leading-snug opacity-85 block mt-0.5">{step.body}</span>
              </div>
              {idx < FLOW.length - 1 && (
                <ArrowRight className="w-4 h-4 text-accent-amber hidden lg:block self-center shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
