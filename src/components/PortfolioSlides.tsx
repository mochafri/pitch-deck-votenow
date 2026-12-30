import {
  PORTFOLIO_PROJECTS,
  PORTFOLIO_STATS,
} from '../data/pitchData';

export function PortfolioStatsSlide() {
  const stats = [
    { label: 'Pelaksanaan', value: PORTFOLIO_STATS.totalProjects },
    { label: 'Total Desa', value: PORTFOLIO_STATS.totalVillages },
    { label: 'Total TPS', value: PORTFOLIO_STATS.totalTps },
    { label: 'Total DPT', value: PORTFOLIO_STATS.totalDpt },
  ];
  return (
    <section id="overview" className="flex flex-col gap-3 sm:gap-3.5 w-full">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-0.5 rounded-full bg-accent-amber-soft text-light-primary border border-light-primary font-label text-xs font-semibold whitespace-nowrap leading-none">
            02 — PORTOFOLIO PILKADES DIGITAL
          </span>
          <h2 className="font-headline text-3xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary mt-1.5 text-balance">
            Portofolio Pelaksanaan Pilkades Digital 2025–2026
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-light-on-surface-variant max-w-md">
          Rekam jejak resmi VoteNow: {PORTFOLIO_STATS.totalProjects} pelaksanaan, {PORTFOLIO_STATS.totalVillages} desa, {PORTFOLIO_STATS.totalTps} TPS, {PORTFOLIO_STATS.totalDpt.toLocaleString('id-ID')} DPT terlayani.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
        {stats.map((s) => (
          <article
            key={s.label}
            className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[14px] px-4 py-3 card-offset-sm flex flex-col gap-0.5"
          >
            <span className="font-headline text-3xl sm:text-4xl font-extrabold text-light-secondary tabular-nums leading-none">
              {s.value.toLocaleString('id-ID')}
            </span>
            <span className="font-label text-xs font-semibold whitespace-nowrap leading-none text-light-on-surface-variant uppercase tracking-wide">
              {s.label}
            </span>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3">
        {PORTFOLIO_PROJECTS.map((p) => (
          <article
            key={p.id}
            className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[14px] px-3.5 py-2.5 card-offset-sm card-offset-hover flex flex-col gap-1"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`px-2.5 py-0.5 rounded-full border border-light-primary font-label text-[11px] font-bold leading-tight whitespace-nowrap ${
                  p.method === 'Full Digital'
                    ? 'bg-light-secondary text-light-on-secondary'
                    : 'bg-accent-amber text-light-primary'
                }`}
              >
                {p.method}
              </span>
              <span className="font-label text-[11px] font-semibold text-light-on-surface-variant">
                {p.year}
              </span>
            </div>
            <h3 className="font-title text-base font-bold text-light-primary leading-tight">{p.region}</h3>
            <p className="text-xs text-light-on-surface-variant leading-snug">{p.province} • {p.date}</p>
            <p className="text-xs leading-snug text-light-on-surface line-clamp-1">{p.highlight}</p>
            <div className="flex flex-wrap gap-x-3 gap-y-0.5 pt-0.5 text-[11px] text-light-on-surface-variant leading-snug">
              <span>
                <strong className="text-light-primary tabular-nums">{p.villages}</strong> desa
              </span>
              <span>
                <strong className="text-light-primary tabular-nums">{p.tps}</strong> TPS
              </span>
              <span>
                <strong className="text-light-primary tabular-nums">{p.participation.toFixed(2).replace('.', ',')}%</strong> partisipasi
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="bg-light-secondary text-light-on-secondary border-2 border-light-primary rounded-[16px] px-5 py-3 flex items-center gap-3">
        <span className="font-extrabold text-accent-amber text-lg tabular-nums">{PORTFOLIO_STATS.totalProjects}</span>
        <p className="font-title text-sm sm:text-base font-semibold leading-snug">
          <strong className="font-extrabold">TOTAL:</strong> {PORTFOLIO_STATS.year2025Count} pelaksanaan 2025 &amp; {PORTFOLIO_STATS.year2026Count} pelaksanaan 2026 — {PORTFOLIO_STATS.totalVillages} desa, {PORTFOLIO_STATS.totalTps} TPS, {PORTFOLIO_STATS.totalDpt.toLocaleString('id-ID')} DPT, partisipasi gabungan {PORTFOLIO_STATS.participation}%.
        </p>
      </div>
    </section>
  );
}

export function PortfolioCasesSlide() {
  return (
    <section id="kapabilitas" className="flex flex-col gap-6 w-full">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block px-4 py-1 rounded-full bg-accent-amber-soft text-light-primary border border-light-primary font-label text-xs font-semibold whitespace-nowrap leading-none">
            03 — STUDI KASUS &amp; CAPAIAN
          </span>
          <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary mt-2 text-balance">
            Studi Kasus &amp; Capaian Implementasi
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-light-on-surface-variant max-w-md">
          Data resmi VoteNow per kabupaten: DPT, TPS, partisipasi, dan metode pelaksanaan.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {PORTFOLIO_PROJECTS.map((p) => (
          <article
            key={p.id}
            className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-5 card-offset-sm flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <div className="flex-1 flex flex-col gap-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-title text-base font-bold text-light-primary">{p.region}</h3>
                <span
                  className={`px-2.5 py-0.5 rounded-full border border-light-primary font-label text-[11px] font-bold whitespace-nowrap leading-none ${
                    p.method === 'Full Digital'
                      ? 'bg-light-secondary text-light-on-secondary'
                      : 'bg-accent-amber text-light-primary'
                  }`}
                >
                  {p.method}
                </span>
              </div>
              <p className="text-xs text-light-on-surface-variant">{p.province} • {p.date}</p>
              <p className="text-xs sm:text-sm leading-relaxed text-light-on-surface">{p.highlight}</p>
            </div>
            <div className="flex flex-wrap sm:flex-col gap-2 sm:gap-1 sm:items-end text-xs text-light-on-surface-variant sm:min-w-[160px]">
              <span>
                <strong className="text-light-primary tabular-nums">{p.villages}</strong> desa
              </span>
              <span>
                <strong className="text-light-primary tabular-nums">{p.tps}</strong> TPS
              </span>
              <span>
                <strong className="text-light-primary tabular-nums">{p.dpt.toLocaleString('id-ID')}</strong> DPT
              </span>
              <span>
                <strong className="text-light-primary tabular-nums">{p.hadir.toLocaleString('id-ID')}</strong> hadir
              </span>
              <span>
                <strong className="text-light-primary tabular-nums">{p.participation.toFixed(2).replace('.', ',')}%</strong> partisipasi
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
