import { FormEvent, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  Presentation,
  Printer,
  Send,
  X,
} from 'lucide-react';
import {
  LAMPIRAN_CARDS,
  PARTNERSHIP_PACKAGES,
  PITCH_IMAGES,
  PitchProfile,
  PORTFOLIO_STATS,
  WHY_CHOOSE_ITEMS,
} from '../data/pitchData';
import { PitchImage } from './PitchImage';

const EXPERIENCE_DATA = [
  {
    region: 'Kabupaten Indramayu (2025)',
    villages: 139,
    percentage: 93.9,
    barColor: 'bg-light-secondary',
  },
  {
    region: 'Kabupaten Karawang (2025)',
    villages: 9,
    percentage: 6.1,
    barColor: 'bg-accent-amber',
  },
];

export function ExperienceSlide({ profile }: { profile: PitchProfile }) {
  const [chartMode, setChartMode] = useState<'count' | 'percent'>('count');

  return (
    <section id="pengalaman" className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch w-full">
      <div className="lg:col-span-6 bg-light-surface-container-lowest border-2 border-light-primary rounded-[20px] p-6 card-offset-sm flex flex-col justify-between gap-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-accent-cobalt-soft text-light-primary border border-light-primary font-label text-xs font-semibold">
              10 — PENGALAMAN &amp; REKAM JEJAK PROYEK
            </span>
            <div className="no-print inline-flex items-center p-0.5 rounded-full border border-light-primary bg-light-surface">
              <button
                type="button"
                onClick={() => setChartMode('count')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-label font-semibold transition-colors cursor-pointer ${
                  chartMode === 'count'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-primary hover:bg-accent-cobalt-soft/60'
                }`}
              >
                Desa
              </button>
              <button
                type="button"
                onClick={() => setChartMode('percent')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-label font-semibold transition-colors cursor-pointer ${
                  chartMode === 'percent'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-primary hover:bg-accent-cobalt-soft/60'
                }`}
              >
                Porsi %
              </button>
            </div>
          </div>

          <h2 className="font-headline text-2xl font-bold tracking-[-0.015em] text-light-primary mt-3">
            Pengalaman Implementasi Pilkades Digital
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-light-on-surface-variant mt-1.5">
            Berdasarkan informasi publik Pemprov Jawa Barat, pelaksanaan Pilkades Digital tahun 2025 mencakup{' '}
            <strong className="text-light-primary">139 desa</strong> di Kabupaten Indramayu dan{' '}
            <strong className="text-light-primary">9 desa</strong> di Kabupaten Karawang (total{' '}
            <strong className="text-light-primary">148 desa</strong>).
          </p>

          <div className="mt-5 flex flex-col gap-3.5">
            {EXPERIENCE_DATA.map((row) => (
              <div key={row.region}>
                <div className="flex justify-between text-xs font-label font-semibold text-light-primary mb-1.5">
                  <span>{row.region}</span>
                  <span className="font-mono tabular-nums">
                    {chartMode === 'count' ? `${row.villages} Desa` : `${row.percentage.toFixed(1)}%`}
                  </span>
                </div>
                <div className="w-full h-5 rounded-full bg-light-surface-container border border-light-primary overflow-hidden">
                  <div
                    className={`h-full ${row.barColor} transition-all duration-300`}
                    style={{ width: `${Math.max(row.percentage, 8)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-accent-amber-soft border border-light-primary rounded-[16px] p-4 text-xs sm:text-sm leading-relaxed text-light-primary">
          <strong>PENTING:</strong> Angka tersebut adalah cakupan program pemda. Jelaskan secara spesifik peran PT BIT berdasarkan kontrak/berita acara. Format Portofolio: Nama proyek, Klien, Lokasi, Periode, Cakupan pekerjaan, Jumlah desa/TPS/perangkat, Dokumentasi.
        </div>
      </div>

      <div className="lg:col-span-6 bg-light-surface-container-lowest border-2 border-light-primary rounded-[20px] p-6 card-offset-sm flex flex-col justify-between gap-5">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-accent-amber-soft text-light-primary border border-light-primary font-label text-xs font-semibold">
            11 — KAPASITAS &amp; SKALABILITAS PROYEK
          </span>
          <h2 className="font-headline text-2xl font-bold tracking-[-0.015em] text-light-primary mt-3">
            Kapasitas Penyewaan dan Distribusi
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-light-on-surface-variant mt-1.5">
            Perencanaan kebutuhan berdasarkan jumlah TPS, pengelolaan inventaris, koordinasi pemasok, QC sebelum distribusi, pengemasan, serah terima, dan perangkat cadangan.
          </p>

          <div className="grid grid-cols-2 gap-3 mt-5 text-xs sm:text-sm">
            <div className="p-3.5 rounded-[6px] bg-light-surface border border-light-outline-variant">
              <span className="text-light-on-surface-variant block text-xs">Penyewaan/bulan</span>
              <strong className="font-label font-bold text-light-primary tabular-nums block mt-0.5">
                {profile.monthlyProcurement}
              </strong>
            </div>
            <div className="p-3.5 rounded-[6px] bg-light-surface border border-light-outline-variant">
              <span className="text-light-on-surface-variant block text-xs">Distribusi/hari-minggu</span>
              <strong className="font-label font-bold text-light-primary tabular-nums block mt-0.5">
                {profile.weeklyDistribution}
              </strong>
            </div>
            <div className="p-3.5 rounded-[6px] bg-light-surface border border-light-outline-variant">
              <span className="text-light-on-surface-variant block text-xs">Personel teknis</span>
              <strong className="font-label font-bold text-light-primary tabular-nums block mt-0.5">
                {profile.technicalStaff}
              </strong>
            </div>
            <div className="p-3.5 rounded-[6px] bg-light-surface border border-light-outline-variant">
              <span className="text-light-on-surface-variant block text-xs">Wilayah layanan</span>
              <strong className="font-label font-bold text-light-primary block mt-0.5 break-words">
                {profile.serviceRegion}
              </strong>
            </div>
          </div>
        </div>

        <div className="bg-light-secondary text-light-on-secondary rounded-[16px] p-4 text-xs sm:text-sm leading-relaxed">
          <strong>PESAN UTAMA:</strong> Proses penyewaan dapat disesuaikan dari beberapa TPS hingga banyak lokasi secara bersamaan sesuai kapasitas terverifikasi.
        </div>
      </div>
    </section>
  );
}

export function QualitySlide() {
  return (
    <section id="kualitas" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
      <div className="lg:col-span-7 flex flex-col gap-4">
        <span className="self-start px-4 py-1 rounded-full bg-accent-cobalt-soft text-light-primary border border-light-primary font-label text-xs font-semibold">
          08 — KUALITAS, KEAMANAN &amp; MANAJEMEN RISIKO
        </span>
        <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary text-balance">
          Kualitas, Keamanan, dan Mitigasi Risiko
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
          <div className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-4 card-offset-sm">
            <h3 className="font-title text-base font-bold text-light-secondary mb-1.5">Penjaminan Kualitas (QA)</h3>
            <p className="text-xs leading-relaxed text-light-on-surface-variant">
              Pemeriksaan fisik &amp; kelengkapan, verifikasi spesifikasi, uji fungsi, pencatatan nomor seri, dokumentasi, dan pemeriksaan ulang saat serah terima.
            </p>
          </div>
          <div className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-4 card-offset-sm">
            <h3 className="font-title text-base font-bold text-light-primary mb-1.5">Manajemen Risiko</h3>
            <p className="text-xs leading-relaxed text-light-on-surface-variant">
              Mitigasi gangguan listrik (Power Pack), kerusakan perangkat (unit pengganti), keterlambatan logistik, kendala penggunaan (pelatihan), dan konektivitas.
            </p>
          </div>
          <div className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-4 card-offset-sm">
            <h3 className="font-title text-base font-bold text-light-secondary mb-1.5">Keamanan &amp; Tata Kelola</h3>
            <p className="text-xs leading-relaxed text-light-on-surface-variant">
              Hak akses sesuai peran, kepatuhan prosedur penyelenggara, dokumentasi insiden, dan koordinasi penyedia aplikasi.
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm leading-relaxed text-light-on-surface-variant">
          <strong className="text-light-primary">Catatan:</strong> Hindari klaim “100% aman” atau jaminan hasil pemilihan; jelaskan kontrol yang diterapkan dan batas tanggung jawab PT BIT.
        </p>
      </div>

      <div className="lg:col-span-5">
        <PitchImage
          src={PITCH_IMAGES.qaTesting}
          alt="Pemeriksaan nomor seri dan pengujian kualitas perangkat sebelum serah terima"
          fallbackLabel="Pemeriksaan Kualitas & Nomor Seri"
          className="w-full h-[300px] sm:h-[340px] object-cover rounded-[28px] border-2 border-light-primary card-offset"
        />
      </div>
    </section>
  );
}

export function WhyChooseSlide() {
  return (
    <section id="keunggulan" className="flex flex-col gap-5 w-full">
      <div>
        <span className="inline-block px-4 py-1 rounded-full bg-accent-amber-soft text-light-primary border border-light-primary font-label text-xs font-semibold">
          09 — MENGAPA MEMILIH PT BIT?
        </span>
        <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary mt-2 text-balance">
          Mengapa Memilih PT Bentang Inspira Teknologi?
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {WHY_CHOOSE_ITEMS.map((item) => (
          <div
            key={item.number}
            className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-5 card-offset-sm card-offset-hover"
          >
            <h3 className="font-title text-base font-bold text-light-primary">
              {item.number}. {item.title}
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-light-on-surface-variant mt-1.5">
              {item.description}
            </p>
          </div>
        ))}
        <div className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-5 card-offset-sm card-offset-hover">
          <h3 className="font-title text-base font-bold text-light-primary">
            7. Pengalaman Pelaksanaan
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-light-on-surface-variant mt-1.5">
            Rekam jejak VoteNow: {PORTFOLIO_STATS.totalProjects} pelaksanaan di {PORTFOLIO_STATS.totalVillages} desa,
            {PORTFOLIO_STATS.totalTps} TPS, dan {PORTFOLIO_STATS.totalDpt.toLocaleString('id-ID')} DPT terlayani
            (partisipasi gabungan {PORTFOLIO_STATS.participation}%).
          </p>
        </div>
      </div>
    </section>
  );
}

interface PackagesSlideProps {
  selectedPackageId: string;
  onSelectPackage: (pkgId: string, openForm?: boolean) => void;
}

export function PackagesSlide({ selectedPackageId, onSelectPackage }: PackagesSlideProps) {
  return (
    <section id="penawaran" className="flex flex-col gap-6 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <PitchImage
            src={PITCH_IMAGES.partnershipMeeting}
            alt="Pertemuan kemitraan antara pemerintah daerah dan tim infrastruktur teknologi"
            fallbackLabel="Pertemuan Kemitraan Pemda"
            className="w-full h-[210px] sm:h-[240px] object-cover rounded-[20px] border-2 border-light-primary card-offset-sm"
          />
        </div>
        <div className="lg:col-span-7">
          <span className="inline-block px-4 py-1 rounded-full bg-accent-cobalt-soft text-light-primary border border-light-primary font-label text-xs font-semibold">
            10 — PENAWARAN &amp; KEMITRAAN
          </span>
          <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary mt-2 text-balance">
            Penawaran Kerja Sama
          </h2>
          <p className="text-sm leading-relaxed text-light-on-surface-variant mt-2">
            PT BIT membuka peluang kerja sama untuk mendukung kebutuhan infrastruktur Pilkades Digital melalui 3 opsi lingkup kerja sama yang disesuaikan dengan kebutuhan dan regulasi penyelenggara.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {PARTNERSHIP_PACKAGES.map((pkg) => {
          const isSelected = selectedPackageId === pkg.id;
          const isNavy = pkg.variant === 'navy';
          const badgeClasses =
            pkg.variant === 'amber'
              ? 'bg-accent-amber-soft border border-light-primary text-light-primary'
              : pkg.variant === 'cobalt'
              ? 'bg-light-secondary text-light-on-secondary'
              : 'bg-accent-amber text-light-primary';

          return (
            <article
              key={pkg.id}
              onClick={() => onSelectPackage(pkg.id, false)}
              className={`border-2 border-light-primary rounded-[16px] p-6 card-offset-sm card-offset-hover flex flex-col justify-between gap-4 cursor-pointer transition-all ${
                isNavy
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-primary'
              } ${isSelected ? 'ring-2 ring-accent-amber ring-offset-2 ring-offset-light-background' : ''}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-3 py-0.5 rounded-full font-label text-xs font-semibold ${badgeClasses}`}>
                    {pkg.badge}
                  </span>
                  {isSelected && (
                    <span
                      className={`text-xs font-label font-semibold inline-flex items-center gap-1 ${
                        isNavy ? 'text-accent-amber' : 'text-light-secondary'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Dipilih
                    </span>
                  )}
                </div>
                <h3
                  className={`font-title text-lg font-bold mt-3 ${
                    isNavy ? 'text-light-on-primary' : 'text-light-primary'
                  }`}
                >
                  {pkg.title}
                </h3>
                <ul
                  className={`text-xs sm:text-sm mt-2.5 flex flex-col gap-1.5 leading-relaxed ${
                    isNavy ? 'opacity-95' : 'text-light-on-surface'
                  }`}
                >
                  {pkg.features.map((feat, idx) => (
                    <li key={idx}>• {feat}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPackage(pkg.id, true);
                }}
                className={`no-print w-full py-2 px-4 rounded-full font-label text-xs font-semibold border-2 transition-colors cursor-pointer whitespace-nowrap ${
                  isNavy
                    ? 'bg-accent-amber text-light-primary border-accent-amber hover:bg-accent-amber-soft'
                    : 'bg-light-surface text-light-primary border-light-primary hover:bg-light-secondary hover:text-light-on-secondary'
                }`}
              >
                Diskusikan {pkg.badge}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

interface ClosingSlideProps {
  profile: PitchProfile;
  selectedPackageId: string;
  onSelectPackage: (pkgId: string) => void;
  inquiryOpen: boolean;
  onToggleInquiry: (open: boolean) => void;
}

export function ClosingSlide({
  profile,
  selectedPackageId,
  onSelectPackage,
  inquiryOpen,
  onToggleInquiry,
}: ClosingSlideProps) {
  const [orgName, setOrgName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [tpsEstimate, setTpsEstimate] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmitInquiry = (e: FormEvent) => {
    e.preventDefault();
    const trimmedOrg = orgName.trim();
    const trimmedName = contactName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedOrg || !trimmedName) {
      setFormError('Mohon lengkapi nama instansi/daerah dan nama kontak.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Mohon masukkan alamat email resmi yang valid.');
      return;
    }

    setFormError('');
    const pkgLabel =
      PARTNERSHIP_PACKAGES.find((p) => p.id === selectedPackageId)?.title || 'Dukungan Teknis Terintegrasi';
    const refId = `BIT-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(`${refId} (${pkgLabel})`);
  };

  return (
    <section
      id="kontak"
      className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[28px] card-offset overflow-hidden w-full"
    >
      <div className="p-6 sm:p-10 text-center max-w-3xl mx-auto flex flex-col items-center gap-4">
        <span className="px-4 py-1 rounded-full bg-accent-amber-soft border border-light-primary font-label text-xs font-semibold text-light-primary">
          11 — PENUTUP &amp; KONTAK
        </span>
        <h2 className="font-display text-[26px] leading-[32px] sm:text-[38px] sm:leading-[44px] font-extrabold tracking-[-0.025em] text-light-primary text-balance">
          MARI WUJUDKAN PILKADES DIGITAL YANG LEBIH SIAP
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-light-on-surface text-pretty">
          PT Bentang Inspira Teknologi berkomitmen mendukung penyelenggaraan Pilkades Digital melalui penyewaan perangkat yang terencana, proses implementasi yang terstruktur, serta dukungan teknis sesuai kebutuhan proyek.
        </p>

        <div className="no-print flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              onToggleInquiry(!inquiryOpen);
              setSubmittedRef(null);
            }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-light-secondary text-light-on-secondary border-2 border-light-primary font-label text-sm font-semibold hover:bg-light-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            {inquiryOpen ? <X className="w-4 h-4" /> : <Send className="w-4 h-4" />}
            <span>{inquiryOpen ? 'Tutup Formulir' : 'Ajukan Diskusi Kerja Sama'}</span>
          </button>
        </div>
      </div>

      {inquiryOpen && (
        <div className="no-print border-t-2 border-light-primary bg-light-surface-container-low px-6 sm:px-10 py-6">
          <div className="max-w-3xl mx-auto">
            {submittedRef ? (
              <div className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-6 card-offset-sm text-center flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent-amber border-2 border-light-primary flex items-center justify-center text-light-primary">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-headline text-xl font-bold text-light-primary">
                  Draf Permintaan Kerja Sama Siap
                </h3>
                <p className="text-sm text-light-on-surface-variant max-w-lg leading-relaxed">
                  Terima kasih, <strong className="text-light-primary">{contactName}</strong> dari{' '}
                  <strong className="text-light-primary">{orgName}</strong>. Referensi lokal Anda:{' '}
                  <span className="font-mono font-semibold text-light-secondary">{submittedRef}</span>.
                  Catatan: formulir ini menyimpan draf di sisi peramban untuk demo presentasi.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setOrgName('');
                    setContactName('');
                    setEmail('');
                    setTpsEstimate('');
                    setMessage('');
                  }}
                  className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-xs font-semibold hover:bg-light-secondary transition-colors cursor-pointer"
                >
                  Buat Permintaan Baru
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitInquiry}
                noValidate
                className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-5 card-offset-sm flex flex-col gap-3 text-left"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-headline text-base sm:text-lg font-bold text-light-primary">
                    Formulir Permintaan Informasi &amp; Diskusi
                  </h3>
                  <span className="text-xs font-label text-light-on-surface-variant">
                    Simulasi pengiriman klien
                  </span>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="px-4 py-2 rounded-[10px] border border-light-error bg-light-error-container text-light-on-error-container text-xs font-semibold"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1 text-xs font-label font-semibold text-light-primary">
                    <span>Nama Instansi / Kabupaten *</span>
                    <input
                      type="text"
                      required
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="Contoh: Dinas PMD Kab. ..."
                      className="rounded-[10px] border-2 border-light-primary/30 bg-light-surface px-3 py-1.5 text-sm font-body font-normal text-light-on-surface focus:border-light-secondary focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-label font-semibold text-light-primary">
                    <span>Nama Lengkap &amp; Jabatan *</span>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Contoh: Budi Santoso — Kabid ..."
                      className="rounded-[10px] border-2 border-light-primary/30 bg-light-surface px-3 py-1.5 text-sm font-body font-normal text-light-on-surface focus:border-light-secondary focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-label font-semibold text-light-primary">
                    <span>Email Resmi *</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@instansi.go.id"
                      className="rounded-[10px] border-2 border-light-primary/30 bg-light-surface px-3 py-1.5 text-sm font-body font-normal text-light-on-surface focus:border-light-secondary focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-label font-semibold text-light-primary">
                    <span>Estimasi Jumlah Desa / TPS</span>
                    <input
                      type="text"
                      value={tpsEstimate}
                      onChange={(e) => setTpsEstimate(e.target.value)}
                      placeholder="Contoh: 24 Desa / 72 TPS"
                      className="rounded-[10px] border-2 border-light-primary/30 bg-light-surface px-3 py-1.5 text-sm font-body font-normal text-light-on-surface focus:border-light-secondary focus:outline-none"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-xs font-label font-semibold text-light-primary">
                    Opsi Paket Kerja Sama
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {PARTNERSHIP_PACKAGES.map((pkg) => {
                      const active = selectedPackageId === pkg.id;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => onSelectPackage(pkg.id)}
                          className={`px-3 py-1 rounded-full border-2 font-label text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-light-primary text-light-on-primary border-light-primary'
                              : 'bg-light-surface text-light-primary border-light-outline-variant hover:border-light-primary'
                          }`}
                        >
                          {pkg.badge}: {pkg.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="flex flex-col gap-1 text-xs font-label font-semibold text-light-primary">
                  <span>Catatan Kebutuhan &amp; Jadwal</span>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan target jadwal pelaksanaan atau pertanyaan spesifikasi perangkat..."
                    className="rounded-[10px] border-2 border-light-primary/30 bg-light-surface px-3 py-1.5 text-sm font-body font-normal text-light-on-surface focus:border-light-secondary focus:outline-none"
                  />
                </label>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onToggleInquiry(false)}
                    className="px-4 py-1.5 rounded-full border border-light-primary text-xs font-label font-semibold text-light-primary hover:bg-light-surface-container cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-light-secondary text-light-on-secondary border-2 border-light-primary text-xs font-label font-semibold hover:bg-light-primary transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Kirim Permintaan</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <div className="bg-light-secondary text-light-on-secondary px-6 sm:px-10 py-5 border-t-2 border-light-primary grid grid-cols-2 md:grid-cols-5 gap-4">
        <div>
          <span className="text-xs opacity-80 block font-medium">Perusahaan</span>
          <strong className="font-label text-xs sm:text-sm font-bold">
            PT BENTANG INSPIRA TEKNOLOGI
          </strong>
        </div>
        <div>
          <span className="text-xs opacity-80 block font-medium">Website</span>
          <strong className="font-label text-xs sm:text-sm font-bold break-words">
            {profile.website}
          </strong>
        </div>
        <div>
          <span className="text-xs opacity-80 block font-medium">Email</span>
          <strong className="font-label text-xs sm:text-sm font-bold break-all">
            {profile.email}
          </strong>
        </div>
        <div>
          <span className="text-xs opacity-80 block font-medium">Telepon/WA</span>
          <strong className="font-label text-xs sm:text-sm font-bold tabular-nums break-words">
            {profile.phone}
          </strong>
        </div>
        <div className="col-span-2 md:col-span-1">
          <span className="text-xs opacity-80 block font-medium">Alamat &amp; Logo</span>
          {profile.logoDataUrl ? (
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center bg-white/95 rounded-[6px] px-2 py-0.5">
                <img
                  src={profile.logoDataUrl}
                  alt="Logo perusahaan"
                  className="h-5 w-auto max-w-[100px] object-contain"
                />
              </div>
              <strong className="font-label text-xs sm:text-sm font-bold break-words">
                {profile.address}
              </strong>
            </div>
          ) : (
            <strong className="font-label text-xs sm:text-sm font-bold break-words">
              {profile.address} • {profile.logoText}
            </strong>
          )}
        </div>
      </div>
    </section>
  );
}

interface LampiranSlideProps {
  profile: PitchProfile;
  viewMode: 'slide' | 'scroll';
  onToggleViewMode: (mode: 'slide' | 'scroll') => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenEditor: () => void;
}

export function LampiranSlide({
  profile,
  viewMode,
  onToggleViewMode,
  onNavigateSection,
  onOpenEditor,
}: LampiranSlideProps) {
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleCopySummary = async () => {
    const text = [
      'PT Bentang Inspira Teknologi — Solusi Infrastruktur Pilkades Digital',
      `Perusahaan: ${profile.legalName} | Website: ${profile.website} | Email: ${profile.email} | Telp/WA: ${profile.phone}`,
      'Aplikasi E-Voting: VoteNow (votenow.id) — 100% offline di TPS, absensi digital & QR Code, resi fisik, dan rekapitulasi otomatis.',
      'Fokus: Penyewaan perangkat Pilkades Digital, konfigurasi, pengujian kualitas, distribusi, dan dukungan teknis lapangan.',
      'Referensi Publik Pemprov Jabar 2025: 139 desa (Indramayu) + 9 desa (Karawang) = 148 desa.',
      'Opsi Kerja Sama: Paket 1 (Penyewaan Perangkat), Paket 2 (Penyewaan & Implementasi), Paket 3 (Dukungan Teknis Terintegrasi).',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section
      id="lampiran"
      className="bg-light-surface-container-low border-2 border-light-primary rounded-[28px] p-6 sm:p-8 lg:p-10 flex flex-col gap-5 w-full"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-label text-xs font-semibold text-light-secondary block">
            LAMPIRAN &amp; CATATAN EDITORIAL
          </span>
          <h2 className="font-headline text-2xl font-bold text-light-primary mt-0.5">
            Data dan Dokumen yang Perlu Disiapkan
          </h2>
        </div>

        <a
          href="#cover"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('cover');
          }}
          className="no-print font-label text-sm font-semibold text-light-secondary hover:underline whitespace-nowrap"
        >
          Kembali ke Awal ↑
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
        {LAMPIRAN_CARDS.map((card) => (
          <div
            key={card.title}
            className="bg-light-surface-container-lowest border border-light-primary rounded-[16px] p-5"
          >
            <h3 className="font-title text-base font-bold text-light-primary mb-1.5">
              {card.title}
            </h3>
            <p className="text-light-on-surface-variant leading-relaxed">{card.description}</p>
          </div>
        ))}
      </div>

      <div className="no-print pt-3 border-t border-light-primary/15 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-light-on-surface-variant">
          Gunakan kontrol di samping untuk menyesuaikan placeholder dokumen, beralih mode tampilan, atau mencetak PDF.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-light-primary bg-accent-amber-soft text-light-primary font-label text-xs font-semibold hover:bg-accent-amber transition-colors cursor-pointer whitespace-nowrap"
          >
            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Lengkapi Data Presentasi</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleViewMode(viewMode === 'slide' ? 'scroll' : 'slide')}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-light-primary bg-light-surface-container-lowest text-light-primary font-label text-xs font-semibold hover:bg-accent-cobalt-soft transition-colors cursor-pointer whitespace-nowrap"
          >
            <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{viewMode === 'slide' ? 'Lihat Semua Halaman' : 'Mode Slide'}</span>
          </button>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-light-primary bg-light-surface-container-lowest text-light-primary font-label text-xs font-semibold hover:bg-accent-cobalt-soft transition-colors cursor-pointer whitespace-nowrap"
          >
            {copiedSummary ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSummary ? 'Ringkasan Disalin' : 'Salin Ringkasan'}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-light-primary bg-light-primary text-light-on-primary font-label text-xs font-semibold hover:bg-light-secondary transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Cetak PDF</span>
          </button>
        </div>
      </div>
    </section>
  );
}
