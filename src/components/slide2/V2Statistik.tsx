import { BarChart3, Map, MapPin, Vote, Waypoints } from 'lucide-react';
import { Card, SectionHeading, Tag } from './ui';
import { IMG } from './deckAssets';
import type { LightboxOpen } from './ui';

const KPIS = [
  { icon: Map, value: '2 Provinsi', label: 'Jawa Barat & Bengkulu', dark: false },
  { icon: MapPin, value: '8 Kabupaten', label: '2.269 TPS (Full & Hybrid)', dark: true },
  { icon: Waypoints, value: '718+ Desa', label: 'Terlayani 2025–2026', dark: false },
  { icon: Vote, value: '1,95 Jt+ DPT', label: 'Partisipasi hingga 82,33%', dark: true },
];

const BARS = [
  { year: '2025', total: '148', full: 'h-1', hybrid: 'h-6' },
  { year: '2026', total: '570+', full: 'h-12', hybrid: 'h-5' },
  { year: '2027*', total: '1.817', full: 'h-16', hybrid: 'h-6' },
  { year: '2028*', total: '292+', full: 'h-10', hybrid: 'h-3' },
];

const YEARS = [
  {
    title: '2025 (Perdana)',
    dark: false,
    lines: ['Indramayu: 139 Desa (Hybrid, 73,89%)', 'Karawang: 9 Desa / 60 TPS (Full Digital, 68,52%)'],
    note: 'Total 148 Desa sukses tanpa kendala jaringan.',
  },
  {
    title: '2026 (Ekspansi 7 Kab)',
    dark: false,
    lines: ['Jawa Barat: Bekasi, Sumedang, Cianjur, Karawang, Subang, Ciamis', 'Bengkulu: Kab. Lebong (Hybrid)'],
    note: 'Hingga 736 Ribu DPT • Partisipasi 82,33%.',
  },
  {
    title: '2027 (1.817 Desa Jabar)',
    dark: true,
    lines: ['Bogor (292), Sukabumi (240), Tasikmalaya (211), Bandung (199), Kuningan (198), Cirebon (177), Majalengka (141), Garut (120), KBB (112), Pangandaran (68), Ciamis (43), Banjar (16).'],
    note: '12 Kab/Kota sesuai peta jalan DPMD Jawa Barat.',
  },
  {
    title: '2028 (Proyeksi Lanjutan)',
    dark: false,
    lines: ['Kab. Cianjur: 231 Desa terjadwal', 'Kab. Karawang: 45 Desa terjadwal'],
    note: '[DUMMY: Ekspansi 15+ Provinsi Nasional & 1.200+ unit terminal siap pakai].',
  },
];

export function V2Statistik({ openLightbox }: { openLightbox: LightboxOpen }) {
  return (
    <section className="flex flex-1 flex-col gap-2.5">
      <SectionHeading
        tag="Rekam Jejak & Peta Implementasi VoteNow"
        title="Statistik Implementasi Pilkades Digital VoteNow (2025–2028)"
        note="Sumber: Data Implementasi PT BIT & Peta Jalan DPMD."
        tone="secondary"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {KPIS.map((kpi) => (
          <div
            key={kpi.value}
            className={`border-2 border-light-primary rounded-xl p-2.5 card-offset-sm flex items-center gap-3 ${
              kpi.dark ? 'bg-light-secondary text-light-on-secondary' : 'bg-accent-amber text-light-primary'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-light-surface-container-lowest border-2 border-light-primary flex items-center justify-center shrink-0">
              <kpi.icon className={`w-4 h-4 ${kpi.dark ? 'text-light-secondary' : 'text-light-primary'}`} />
            </div>
            <div>
              <p className="font-display text-base sm:text-lg font-extrabold tabular-nums leading-none">{kpi.value}</p>
              <p className={`font-label text-[11px] mt-1 ${kpi.dark ? 'opacity-90' : ''}`}>{kpi.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch flex-1">
        <Card className="lg:col-span-5 p-3 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="font-label text-[11px] font-semibold text-light-secondary">
                GRAFIK IMPLEMENTASI DESA VOTENOW
              </span>
              <h3 className="font-title text-sm font-bold text-light-primary">
                Tren Adopsi (2025–2026)
              </h3>
            </div>
            <BarChart3 className="w-5 h-5 text-light-secondary shrink-0" />
          </div>

          <div className="flex flex-wrap items-center gap-3 font-label text-[11px] text-light-primary">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-light-secondary border border-light-primary inline-block" />
              Full Digital (1.971 TPS)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-accent-amber border border-light-primary inline-block" />
              Digital Hybrid (298 TPS)
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 items-end h-24 pt-1 border-b-2 border-light-primary px-1">
            {BARS.slice(0, 2).map((bar) => (
              <div key={bar.year} className="flex flex-col items-center gap-1 h-full justify-end">
                <span className="font-mono text-[11px] font-bold text-light-primary">{bar.total}</span>
                <div className="w-full flex items-end justify-center gap-1 h-16">
                  <div className={`w-5 bg-light-secondary border border-light-primary rounded-t ${bar.full}`} />
                  <div className={`w-5 bg-accent-amber border border-light-primary rounded-t ${bar.hybrid}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 text-center font-label text-[11px] text-light-primary">
            {BARS.slice(0, 2).map((bar) => (
              <span key={bar.year}>{bar.year}</span>
            ))}
          </div>
          <p className="text-[11px] text-light-on-surface-variant">
            *2027–2028 mengacu peta jalan Pilkades Serentak DPMD Provinsi Jawa Barat.
          </p>
        </Card>

        <Card className="lg:col-span-7 p-3 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="font-label text-[11px] font-semibold text-light-secondary">
                SEBARAN WILAYAH IMPLEMENTASI &amp; TARGET
              </span>
              <h3 className="font-title text-sm font-bold text-light-primary">
                Jawa Barat, Bengkulu &amp; Proyeksi Nasional
              </h3>
            </div>
            <Tag tone="cobalt">Peta template</Tag>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <button
              type="button"
              onClick={() => openLightbox(IMG.peta, 'Peta Sebaran Pilkades Digital VoteNow (2025–2026)')}
              className="sm:col-span-7 text-left bg-light-surface-container-lowest border-2 border-light-primary rounded-lg p-1.5 card-offset-sm hover:bg-accent-amber-soft transition-colors flex flex-col gap-1.5"
            >
              <img
                src={IMG.peta}
                alt="Peta Sebaran Pilkades Digital VoteNow"
                className="w-full h-full min-h-[110px] object-cover rounded-md border-2 border-light-primary bg-light-surface-container"
              />
              <div className="flex items-center justify-between gap-2 px-1">
                <span className="font-label text-[11px] font-semibold text-light-primary">
                  Peta Sebaran VoteNow
                </span>
                <span className="inline-flex items-center gap-1 font-label text-[11px] font-semibold text-light-secondary">
                  <Map className="w-3.5 h-3.5" /> Perbesar
                </span>
              </div>
            </button>

            <div className="sm:col-span-5 flex flex-col gap-2">
              <div className="bg-light-secondary text-light-on-secondary border border-light-primary rounded-lg px-3 py-2">
                <p className="font-label text-[11px] font-bold">JABAR • FULL DIGITAL</p>
                <p className="text-[11px] opacity-95 leading-snug">Karawang, Sumedang, Cianjur, Subang, Ciamis (1.971 TPS)</p>
              </div>
              <div className="bg-accent-amber-soft text-light-primary border border-light-primary rounded-lg px-3 py-2">
                <p className="font-label text-[11px] font-bold">JABAR &amp; BENGKULU • HYBRID</p>
                <p className="text-[11px] leading-snug">Indramayu (139 Desa), Bekasi &amp; Kab. Lebong (298 TPS)</p>
              </div>
              <div className="bg-light-surface-container text-light-primary border border-dashed border-light-primary rounded-lg px-3 py-2">
                <p className="font-label text-[11px] font-bold text-light-secondary">EKSPANSI 2027–2028</p>
                <p className="text-[11px] leading-snug">12 Kab/Kota Jabar (2.109 Desa) + [DUMMY: 15+ Provinsi]</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div>
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <Tag tone="outline">Rincian Daerah Implementasi &amp; Proyeksi (2025–2028)</Tag>
          <span className="font-label text-[11px] text-light-on-surface-variant hidden sm:inline">
            Seluruh perangkat diuji &amp; dikirim dari Gudang Pusat PT BIT Bandung
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {YEARS.map((year) => (
            <div
              key={year.title}
              className="bg-light-surface-container-lowest border-2 border-light-primary rounded-xl overflow-hidden card-offset-sm flex flex-col"
            >
              <div
                className={`border-b-2 border-light-primary py-1 px-3 text-center font-headline text-sm font-bold ${
                  year.dark ? 'bg-light-primary text-light-on-primary' : 'bg-accent-amber text-light-primary'
                }`}
              >
                {year.title}
              </div>
              <div className="p-2.5 flex-1 flex flex-col text-[9px] leading-snug text-light-on-surface gap-1">
                {year.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p className="text-light-on-surface-variant mt-auto pt-1.5 border-t border-light-outline-variant">{year.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
