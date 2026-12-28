import {
  PORTFOLIO_PROJECTS,
  PORTFOLIO_STATS,
} from '../data/pitchData';

export function PortfolioStatsSlide() {
  const stats = [
    { label: 'Proyek Terlaksana', value: PORTFOLIO_STATS.completedProjects },
    { label: 'Total Desa', value: PORTFOLIO_STATS.totalVillages },
    { label: 'Pemilih Terlayani', value: PORTFOLIO_STATS.totalVoters },
    { label: 'Provinsi', value: PORTFOLIO_STATS.totalProvinces },
  ];
  return (
    <section id="overview" className="flex flex-col gap-6 w-full">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block px-4 py-1 rounded-full bg-accent-amber-soft text-light-primary border border-light-primary font-label text-xs font-semibold">
            02 — PORTOFOLIO PILKADES DIGITAL
          </span>
          <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary mt-2 text-balance">
            Portofolio Pelaksanaan Pilkades Digital 2025–2026
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-light-on-surface-variant max-w-md">
          Ringkasan capaian implementasi VoteNow pada Pemilihan Kepala Desa digital di berbagai kabupaten/kota.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <article
            key={s.label}
            className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-5 card-offset-sm flex flex-col gap-1"
          >
            <span className="font-headline text-3xl sm:text-4xl font-extrabold text-light-secondary tabular-nums">
              {s.value.toLocaleString('id-ID')}
            </span>
            <span className="font-label text-xs font-semibold text-light-on-surface-variant uppercase tracking-wide">
              {s.label}
            </span>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PORTFOLIO_PROJECTS.filter((p) => p.status === 'Terlaksana').map((p) => (
          <article
            key={p.id}
            className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-5 card-offset-sm card-offset-hover flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`px-2.5 py-0.5 rounded-full border border-light-primary font-label text-[10px] font-bold ${
                  p.accent === 'amber'
                    ? 'bg-accent-amber text-light-primary'
                    : p.accent === 'cobalt'
                    ? 'bg-light-secondary text-light-on-secondary'
                    : 'bg-light-primary text-light-on-primary'
                }`}
              >
                {p.year}
              </span>
              <span className="font-label text-[10px] font-semibold text-light-on-surface-variant">
                {p.status}
              </span>
            </div>
            <h3 className="font-title text-base font-bold text-light-primary">{p.region}</h3>
            <p className="text-xs text-light-on-surface-variant">{p.province} • {p.date}</p>
            <p className="text-xs sm:text-sm leading-relaxed text-light-on-surface">{p.highlight}</p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs text-light-on-surface-variant">
              <span>
                <strong className="text-light-primary tabular-nums">{p.villages}</strong> desa
              </span>
              {p.districts > 0 && (
                <span>
                  <strong className="text-light-primary tabular-nums">{p.districts}</strong> kec.
                </span>
              )}
              {p.voters ? (
                <span>
                  <strong className="text-light-primary tabular-nums">{p.voters.toLocaleString('id-ID')}</strong> pemilih
                </span>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      <div className="bg-light-secondary text-light-on-secondary border-2 border-light-primary rounded-[20px] px-6 py-4 flex items-center gap-4">
        <span className="font-extrabold text-accent-amber text-lg tabular-nums">{PORTFOLIO_STATS.totalProjects}</span>
        <p className="font-title text-sm sm:text-base font-semibold leading-snug">
          <strong className="font-extrabold">TOTAL PROYEK:</strong> {PORTFOLIO_STATS.completedProjects} terlaksana &amp; {PORTFOLIO_STATS.inPrepProjects} dalam persiapan, mencakup {PORTFOLIO_STATS.totalVillages} desa di {PORTFOLIO_STATS.totalProvinces} provinsi.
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
          <span className="inline-block px-4 py-1 rounded-full bg-accent-amber-soft text-light-primary border border-light-primary font-label text-xs font-semibold">
            03 — STUDI KASUS &amp; CAPAIAN
          </span>
          <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary mt-2 text-balance">
            Studi Kasus &amp; Capaian Implementasi
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-light-on-surface-variant max-w-md">
          Detail per kabupaten/kota, termasuk skala, tanggal pelaksanaan, dan status.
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
                  className={`px-2.5 py-0.5 rounded-full border border-light-primary font-label text-[10px] font-bold ${
                    p.status === 'Terlaksana'
                      ? 'bg-light-secondary text-light-on-secondary'
                      : 'bg-accent-amber text-light-primary'
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <p className="text-xs text-light-on-surface-variant">{p.province} • {p.date}</p>
              <p className="text-xs sm:text-sm leading-relaxed text-light-on-surface">{p.highlight}</p>
            </div>
            <div className="flex flex-wrap sm:flex-col gap-2 sm:gap-1 sm:items-end text-xs text-light-on-surface-variant sm:min-w-[140px]">
              <span>
                <strong className="text-light-primary tabular-nums">{p.villages}</strong> desa
              </span>
              {p.districts > 0 && (
                <span>
                  <strong className="text-light-primary tabular-nums">{p.districts}</strong> kecamatan
                </span>
              )}
              {p.candidates ? (
                <span>
                  <strong className="text-light-primary tabular-nums">{p.candidates}</strong> calon
                </span>
              ) : null}
              {p.voters ? (
                <span>
                  <strong className="text-light-primary tabular-nums">{p.voters.toLocaleString('id-ID')}</strong> pemilih
                </span>
              ) : null}
              {p.tps ? (
                <span>
                  <strong className="text-light-primary tabular-nums">{p.tps}</strong> TPS
                </span>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
