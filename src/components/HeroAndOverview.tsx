import { ArrowRight, BadgeCheck, Presentation } from 'lucide-react';
import {
  CAPABILITIES,
  CHALLENGES,
  PITCH_IMAGES,
  PITCH_SECTIONS,
  PitchProfile,
} from '../data/pitchData';
import { PitchImage } from './PitchImage';

interface CoverSlideProps {
  profile: PitchProfile;
  onNavigateSection: (sectionId: string) => void;
  onOpenPresenter?: () => void;
}

export function CoverSlide({ profile, onNavigateSection, onOpenPresenter }: CoverSlideProps) {
  return (
    <section
      id="cover"
      className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[28px] card-offset overflow-hidden w-full"
    >
      <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="inline-flex items-center gap-4 self-start">
            <img
              src="/src/assets/images/logo-bit.png"
              alt="Logo PT Bentang Inspira Teknologi"
              className="h-12 w-auto max-w-[240px] object-contain"
            />
            <img
              src="/src/assets/images/logo-votenow.png"
              alt="VoteNow"
              className="h-12 w-auto max-w-[240px] object-contain"
            />
          </div>

          <div className="inline-flex items-center gap-2 self-start px-4 py-1 rounded-full bg-accent-amber-soft border border-light-primary">
            <span className="w-2.5 h-2.5 rounded-full bg-accent-amber border border-light-primary shrink-0" />
            <span className="font-label text-xs font-semibold whitespace-nowrap leading-none tracking-wide text-light-primary whitespace-nowrap leading-none">
              PT BENTANG INSPIRA TEKNOLOGI
            </span>
          </div>

          <h1 className="font-display text-[30px] leading-[36px] sm:text-[42px] sm:leading-[48px] xl:text-[50px] xl:leading-[56px] tracking-[-0.03em] font-extrabold text-light-primary text-balance">
            SOLUSI PILKADES DIGITAL CEPAT, AMAN, MUDAH DAN EFISIEN
          </h1>

          <p className="font-headline text-lg sm:text-2xl leading-snug font-bold text-light-secondary">
            Penyewaan Perangkat Terintegrasi &amp; Dukungan Teknis untuk Pilkades Digital
          </p>

          <p className="text-sm sm:text-base leading-relaxed text-light-on-surface text-pretty max-w-2xl">
            Mendukung penyelenggaraan Pilkades Digital melalui penyediaan perangkat teknologi yang andal, terintegrasi, dan didukung layanan teknis profesional.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#solusi"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('solusi');
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-light-secondary text-light-on-secondary border-2 border-light-primary font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-light-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Lihat Solusi Kami</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#kontak"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('kontak');
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-light-surface text-light-primary border-2 border-light-primary font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-accent-amber-soft transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Hubungi Kami</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <svg
            className="gsap-starburst hidden md:block absolute -top-4 -right-4 w-14 h-14 text-accent-amber z-20 pointer-events-none"
            viewBox="0 0 100 100"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M50 0L56 32L85 15L66 42L100 50L66 58L85 85L56 68L50 100L44 68L15 85L34 58L0 50L34 42L15 15L44 32Z" />
          </svg>
          <PitchImage
            src="/src/assets/images/pemilihan1.jpg"
            alt="Suasana TPS Pilkades Digital modern dengan perangkat pemungutan suara layar sentuh"
            fallbackLabel="TPS Pilkades Digital"
            className="w-full h-[250px] sm:h-[310px] object-cover rounded-[20px] border-2 border-light-primary card-offset-sm"
          />
        </div>
      </div>

      <div className="bg-light-secondary text-light-on-secondary px-6 sm:px-8 lg:px-10 py-4 border-t-2 border-light-primary flex flex-wrap items-center justify-between gap-4 sm:gap-6">
        <div className="flex flex-wrap items-center gap-6 sm:gap-10">
          <div>
            <span className="text-xs opacity-80 block font-medium">Identitas</span>
            {profile.logoDataUrl ? (
              <div className="mt-1 inline-flex items-center gap-2 bg-white/95 rounded-[6px] px-2 py-1">
                <img
                  src={profile.logoDataUrl}
                  alt="Logo perusahaan"
                  className="h-6 w-auto max-w-[120px] object-contain"
                />
              </div>
            ) : (
              <div className="mt-1 inline-flex items-center gap-2 bg-white/95 rounded-[6px] px-2 py-1">
                <img
                  src="/src/assets/images/logo-bit.png"
                  alt="Logo PT Bentang Inspira Teknologi"
                  className="h-6 w-auto max-w-[120px] object-contain"
                />
                <img
                  src="/src/assets/images/logo-votenow.png"
                  alt="VoteNow"
                  className="h-6 w-auto max-w-[120px] object-contain ml-2"
                />
              </div>
            )}
          </div>
          <div>
            <span className="text-xs opacity-80 block font-medium">Website</span>
            <span className="font-label text-sm font-bold">votenow.id</span>
          </div>
          <div>
            <span className="text-xs opacity-80 block font-medium">Tahun Presentasi</span>
            <span className="font-label text-sm font-bold tabular-nums">2026</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => (onOpenPresenter ? onOpenPresenter() : onNavigateSection('overview'))}
          className="no-print inline-flex items-center gap-2 font-label text-xs font-semibold whitespace-nowrap leading-none px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary border border-light-on-primary/20 hover:bg-accent-amber hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          title="Mulai presentasi ke bagian berikutnya"
        >
          <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{PITCH_SECTIONS.length} BAGIAN LENGKAP</span>
        </button>
      </div>
    </section>
  );
}

export function OverviewSlide({ profile }: { profile: PitchProfile }) {
  return (
    <section id="overview" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
      <div className="lg:col-span-5 relative">
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -left-2 -bottom-2 w-full h-full rounded-[28px] bg-accent-amber border-2 border-light-primary"
        />
        <PitchImage
          src={PITCH_IMAGES.overviewTeam}
          alt="Tim PT Bentang Inspira Teknologi berkolaborasi dalam proyek infrastruktur TI"
          fallbackLabel="Tim PT Bentang Inspira Teknologi"
          className="relative z-10 w-full h-[300px] sm:h-[390px] object-cover rounded-[28px] border-2 border-light-primary card-offset"
        />
      </div>

      <div className="lg:col-span-7 flex flex-col gap-4">
        <span className="self-start px-4 py-1 rounded-full bg-accent-cobalt-soft text-light-primary border border-light-primary font-label text-xs font-semibold whitespace-nowrap leading-none">
          02 — PROFIL PERUSAHAAN
        </span>
        <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary text-balance">
          Tentang PT Bentang Inspira Teknologi
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-light-on-surface text-pretty">
          PT Bentang Inspira Teknologi (PT BIT) merupakan perusahaan yang bergerak di bidang teknologi informasi dan solusi digital. Dengan kompetensi di bidang pengembangan perangkat lunak, integrasi sistem, infrastruktur teknologi, dan konsultasi TI, PT BIT berkomitmen menghadirkan solusi teknologi yang menjawab kebutuhan organisasi dan layanan publik.
        </p>
        <p className="text-sm leading-relaxed text-light-on-surface-variant text-pretty">
          Melalui kapabilitas tersebut, PT BIT mendukung pemanfaatan teknologi dalam proses pemerintahan dan pelayanan masyarakat, termasuk kebutuhan infrastruktur untuk penyelenggaraan Pemilihan Kepala Desa secara digital.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 items-stretch">
          <div className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-5 card-offset-sm">
            <h3 className="font-headline text-lg font-bold text-light-secondary mb-2.5">Fokus Kami</h3>
            <ul className="flex flex-col gap-1.5 text-sm text-light-on-surface leading-relaxed">
              <li>• Solusi teknologi informasi dan transformasi digital.</li>
              <li>• Integrasi sistem dan infrastruktur TI.</li>
              <li>• Penyediaan perangkat teknologi sesuai kebutuhan proyek.</li>
              <li>• Dukungan implementasi dan operasional teknologi.</li>
            </ul>
          </div>

          <div className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-5 card-offset-sm">
            <h3 className="font-headline text-lg font-bold text-light-primary mb-2.5">Data Perusahaan</h3>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs sm:text-sm">
              <dt className="text-light-on-surface-variant">Nama legal:</dt>
              <dd className="font-label font-semibold text-light-primary break-words">{profile.legalName}</dd>
              <dt className="text-light-on-surface-variant">Tahun berdiri:</dt>
              <dd className="font-label font-semibold text-light-primary tabular-nums">{profile.foundedYear}</dd>
              <dt className="text-light-on-surface-variant">Alamat kantor:</dt>
              <dd className="font-label font-semibold text-light-primary break-words">{profile.address}</dd>
              <dt className="text-light-on-surface-variant">Website:</dt>
              <dd className="font-label font-semibold text-light-primary break-words">{profile.website}</dd>
              <dt className="text-light-on-surface-variant">Email:</dt>
              <dd className="font-label font-semibold text-light-primary break-all">{profile.email}</dd>
              <dt className="text-light-on-surface-variant">Telepon:</dt>
              <dd className="font-label font-semibold text-light-primary tabular-nums break-words">{profile.phone}</dd>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesSlide() {
  return (
    <section id="kapabilitas" className="flex flex-col gap-6 w-full">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block px-4 py-1 rounded-full bg-accent-amber-soft text-light-primary border border-light-primary font-label text-xs font-semibold whitespace-nowrap leading-none">
            03 — KEAHLIAN &amp; KAPABILITAS
          </span>
          <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary mt-2 text-balance">
            Kapabilitas Teknologi yang Terintegrasi
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-light-on-surface-variant max-w-md">
          PT BIT menggabungkan kompetensi teknologi dan kemampuan implementasi untuk mendukung kebutuhan proyek digital secara menyeluruh.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CAPABILITIES.map((cap) => (
          <article
            key={cap.number}
            className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[16px] p-6 card-offset-sm card-offset-hover flex flex-col gap-2"
          >
            <span
              className={`w-8 h-8 rounded-full border border-light-primary flex items-center justify-center font-label text-xs font-bold tabular-nums ${
                cap.accent === 'amber'
                  ? 'bg-accent-amber text-light-primary'
                  : 'bg-light-secondary text-light-on-secondary'
              }`}
            >
              {cap.number}
            </span>
            <h3 className="font-title text-base font-bold text-light-primary mt-1">{cap.title}</h3>
            <p className="text-xs sm:text-sm leading-relaxed text-light-on-surface-variant">{cap.description}</p>
          </article>
        ))}
      </div>

      <div className="bg-light-secondary text-light-on-secondary border-2 border-light-primary rounded-[20px] px-6 py-4 flex items-center gap-4">
        <BadgeCheck className="w-7 h-7 text-accent-amber shrink-0" aria-hidden="true" />
        <p className="font-title text-sm sm:text-base font-semibold leading-snug">
          <strong className="font-extrabold">PESAN UTAMA:</strong> PT BIT tidak hanya berfokus pada penyediaan perangkat, tetapi juga memahami kebutuhan integrasi dan kesiapan operasional teknologi.
        </p>
      </div>
    </section>
  );
}

export function ChallengesSlide() {
  return (
    <section id="tantangan" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
      <div className="lg:col-span-7 flex flex-col gap-4">
        <span className="self-start px-4 py-1 rounded-full bg-accent-amber-soft text-light-primary border border-light-primary font-label text-xs font-semibold whitespace-nowrap leading-none">
          03 — LATAR BELAKANG &amp; TANTANGAN
        </span>
        <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[40px] font-extrabold tracking-[-0.02em] text-light-primary text-balance">
          Tantangan Penyelenggaraan Pilkades
        </h2>
        <p className="text-sm leading-relaxed text-light-on-surface-variant">
          Penyelenggaraan Pemilihan Kepala Desa melibatkan banyak tahapan, pemilih, petugas, lokasi pemungutan suara, serta kebutuhan logistik dan koordinasi. Ketika proses pemilihan mulai memanfaatkan teknologi digital, kesiapan perangkat dan dukungan teknis menjadi faktor penting.
        </p>

        <div className="bg-light-surface-container-lowest border-2 border-light-primary rounded-[20px] p-6 card-offset-sm flex flex-col gap-3">
          <h3 className="font-headline text-lg font-bold text-light-secondary">
            Tantangan yang Perlu Diantisipasi
          </h3>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm text-light-on-surface leading-relaxed">
            {CHALLENGES.map((item, idx) => (
              <li key={idx} className={idx === CHALLENGES.length - 1 ? 'md:col-span-2' : ''}>
                <span className="font-mono font-semibold text-light-secondary tabular-nums mr-1.5">
                  {idx + 1}.
                </span>
                {item}
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-light-primary text-light-on-primary border-2 border-light-primary rounded-[16px] px-6 py-4">
          <p className="text-sm leading-relaxed">
            <strong className="text-accent-amber font-bold">KEBUTUHAN UTAMA:</strong> Penyelenggara membutuhkan mitra yang mampu membantu memastikan perangkat tersedia, telah diuji, terdistribusi, dan siap digunakan sesuai rencana pelaksanaan.
          </p>
        </div>
      </div>

      <div className="lg:col-span-5">
        <PitchImage
          src="/src/assets/images/tantangan.jpg"
          alt="Tantangan penyelenggaraan Pilkades digital"
          fallbackLabel="Distribusi Logistik TPS"
          className="w-full h-[300px] lg:h-[420px] object-cover rounded-[28px] border-2 border-light-primary card-offset"
        />
      </div>
    </section>
  );
}
