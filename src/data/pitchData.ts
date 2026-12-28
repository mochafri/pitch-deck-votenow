export interface PitchProfile {
  logoText: string;
  logoDataUrl: string;
  website: string;
  presentationYear: string;
  legalName: string;
  foundedYear: string;
  address: string;
  email: string;
  phone: string;
  slaResponse: string;
  slaHours: string;
  slaChannel: string;
  slaCoverage: string;
  slaTechnicians: string;
  monthlyProcurement: string;
  weeklyDistribution: string;
  technicalStaff: string;
  serviceRegion: string;
}

export const DEFAULT_PITCH_PROFILE: PitchProfile = {
  logoText: '[Logo Perusahaan]',
  logoDataUrl: '',
  website: '[Website Perusahaan]',
  presentationYear: '[Tahun Presentasi]',
  legalName: '[Nama sesuai akta]',
  foundedYear: '[Tahun]',
  address: '[Alamat]',
  email: '[Email]',
  phone: '[Nomor telepon]',
  slaResponse: '[Isi SLA]',
  slaHours: '[Isi]',
  slaChannel: '[Telepon/WA/Email/Helpdesk]',
  slaCoverage: '[Isi]',
  slaTechnicians: '[Isi]',
  monthlyProcurement: '[Angka]',
  weeklyDistribution: '[Angka]',
  technicalStaff: '[Angka]',
  serviceRegion: '[Wilayah]',
};

export interface HardwareSpecOverride {
  brand: string;
  model: string;
  processor: string;
  ramStorage: string;
  screenSize: string;
  os: string;
  connectivity: string;
  warranty: string;
  qtyPerTps: string;
}

export const DEFAULT_HARDWARE_SPECS: HardwareSpecOverride = {
  brand: '[Isi]',
  model: '[Isi]',
  processor: '[Isi]',
  ramStorage: '[Isi]',
  screenSize: '[Isi]',
  os: '[Isi]',
  connectivity: '[Isi]',
  warranty: '[Isi]',
  qtyPerTps: '[Isi konfigurasi]',
};

export const PITCH_IMAGES = {
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrDIVZodPg_MuHC_au3DixP8HOtbVkIcsgbGYpvJs31fiLvW25344OiceNC_zQ0aucD6bquh8IIj52KxKytcMGxwmrV-C6T4KrnBo_F7f_ZeC6thdLoErZTcqbSoQOykZCJqynRvo7aReEgt_muIhqaSNfZJbML9-XzhWj_-c7QuH7HkE9pLNsIIgzUr95XpA2iKL5hsV_2BDBYXCEXA97zEAmUwEDXLHVyQLkFWP1kaWWma1giNbqfzYfr-yW7r',
  overviewTeam:
    'https://lh3.googleusercontent.com/aida/ALJJyrC8afzqVIThTz3LimhoZ_bWsqMflmCoqASX17cOCkdEAx8fyBBs4AQKbTuDqDuABfIh4MLPZ757zvnkyk4JyZtzZqO8JrOPs563yjsVk1OCMRrF_4hcbAw4n7qFEYmpm3ojAK8ojrmBxyyEYuaKZZ0ChUAUhm7GLd4DmXBhyT-7yxXOR655FlATBCuU81OoEIYIPRt8f3RC8XrcYg0LN7FROvdic70NJobkbrQd5xq8Ll1oBNQvHrnbmyTjHOQ',
  challengesLogistics:
    'https://lh3.googleusercontent.com/aida/ALJJyrB1oCLj2r28T1mSblvnWh9tA0t4X5XisOMBr8H7B8b6wIesHxfyMLwucO1aSVP9K6Uoy6zS7zcL4yOP1vL-Qw2PPp8mZ4bGG8o9724Uunwk_TPX5zwef5eA2_MhmfGDhW26sSrHAoCiIJeLlZLnpqaDelsLAfLLMM-FvZUsE1S5HoYevXCCUvkvQRL7-YhkNlrodZgRuP04J8ox0rRWyl90P3FMVUZ2C5UTrzm4gsLsAjXn9M0gMAbHECs_FeHwji4b_HZ7',
  digitalKiosk:
    'https://lh3.googleusercontent.com/aida/ALJJyrBvE-CJ2h0gEnC3s0_SQydqJr0Q9-4VVUy1jeFDLZV8nEvXgBYJXhGljRjtAkfUDhaIJE_XLF5cgXdK7K4uLHGnutXTaxY7JigWkUjJ6qvP9NcBJ_FdZPeMfomyxm7m3aPeReu1FzTQw63dG3As8VSulimVYBCMsuj7vUaKXjBK30WsBpwG9JLIlhrNGon7YdQKw1Kt719AR7UBwPACWbixEUgpIuJ8CdoejWQ_JZY8YMFeng87JzmnZznjuN4',
  fieldDeployment:
    'https://lh3.googleusercontent.com/aida/ALJJyrCX30vSNWHzTfe86ohk4D6aIXOHNqBH7ht3xBC3iWY2_TbO6sNAtqrqA3WROKiUTHe29K_FNV1HbnPXm5K3Dm3TmYzeeYsjjY4aYyLZRJpMH9wHdpw4OW1J2QIGuCm1W0Ps5FBUOrQB4FOHMKNA3x6yUbnnpDIRqY9BN1TNQ5iQbMXdTKUWJ-fimTW-xFkVbink2fYwmGD493xKRqBE59WDE9QAtsyxrDFhA-rWd-FPFSpKMR0ss934Gum8uDrzwA',
  supportHelpdesk:
    'https://lh3.googleusercontent.com/aida/ALJJyrDhGOzKPo-RBDxrOqfIxgYraxTC8rI3CW4OWYRkBIWl-Ifo5mxtSdHjS5aVWy2Ts0t0uDDoeaCK-LJ91Oz2RP1pmIgdoASc2CTA9fI-KTLeGMNE9SVOtfOMzL7Ku7UMK9mD2yHLDYU6zhneoNme_yE7jxRZAvsOyqH5BEkOAbKIPDEkQkjhz-5jbiX895EDYnE1rJ3C87gLylYFOK4BuTp9pDLXT_sISRPdmMKmyXVp4Pq7gFPb8Undcn7pWZRJfyE',
  qaTesting:
    'https://lh3.googleusercontent.com/aida/ALJJyrBbFrvn67EOt_-IFw2AtzrYdalrFHDcSwUiAQdMUZM_vmiQrK9hheIfszij6iw9kDrKhnij28sEYB76EcjLw3nAUcCVgHI-gggWRlVPBIgXSfD_U6aR__SnsJUWpAs-9uBzgb4We7RzbPVQ-Rc09oj1Qq1yd5K9Cix96W-I7hSeuiUFboBC9uL_kn29slIHnknD3zukzVognMFChYUwX-lqBRR6lHKzj5XtjyIMU5lQx_hoj8zIQkzWci5F',
  partnershipMeeting:
    'https://lh3.googleusercontent.com/aida/ALJJyrCiX6yr6MEVqam9GulVKsdbBQzaCGD-q7psb70TdUfN5B-a1L0D_Jm8ZM6i7KGGKAHvUCtP69lv5MX9oNSCHvr2tO5eeHvi-qARWD95pqCO4zfWE7Mk02a54mCRqZi7lthuVH2l2gBYuYJnGXgTJ8d3cF9kHvrhaM-QHru4SpiTWYHYSuU0sd7lF-eXV12z81_G8n7MC66WL7GCEoXRq66b9DYeGwK0cUF6-yt3laL9tsIUItJpyxqoWKhjXD4KF8AqajoE',
  votenowBooth: '/src/assets/images/votenow_booth_showcase_1798427505369.jpg',
  logoBit: '/src/assets/images/logo-bit.png',
  logoVotenow: '/src/assets/images/logo-votenow.png',
} as const;

export interface PortfolioProject {
  id: string;
  no: number;
  region: string;
  province: string;
  date: string;
  year: '2025' | '2026';
  status: 'Terlaksana';
  method: 'Full Digital' | 'Digital Hybrid';
  participation: number;
  villages: number;
  tps: number;
  dpt: number;
  hadir: number;
  highlight: string;
  accent: 'amber' | 'cobalt' | 'navy';
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  { id: 'indramayu-2025', no: 1, region: 'Kab. Indramayu', province: 'Jawa Barat', date: '10 Desember 2025', year: '2025', status: 'Terlaksana', method: 'Digital Hybrid', participation: 73.89, villages: 139, tps: 139, dpt: 53940, hadir: 39855, highlight: 'Pilkades digital hybrid pertama. 139 desa, 139 TPS, partisipasi 73,89%.', accent: 'amber' },
  { id: 'karawang-2025', no: 2, region: 'Kab. Karawang', province: 'Jawa Barat', date: '28 Desember 2025', year: '2025', status: 'Terlaksana', method: 'Full Digital', participation: 68.52, villages: 9, tps: 60, dpt: 56750, hadir: 38887, highlight: 'Pilot full digital. 9 desa, 60 TPS, partisipasi 68,52%.', accent: 'cobalt' },
  { id: 'bekasi-2026', no: 3, region: 'Kab. Bekasi', province: 'Jawa Barat', date: '20 September 2026', year: '2026', status: 'Terlaksana', method: 'Digital Hybrid', participation: 82.33, villages: 154, tps: 154, dpt: 71275, hadir: 58683, highlight: 'Partisipasi tertinggi. 154 desa, 154 TPS, partisipasi 82,33%.', accent: 'cobalt' },
  { id: 'sumedang-2026', no: 4, region: 'Kab. Sumedang', province: 'Jawa Barat', date: '28 Oktober 2026', year: '2026', status: 'Terlaksana', method: 'Full Digital', participation: 70.65, villages: 92, tps: 423, dpt: 279437, hadir: 197412, highlight: 'Full digital 92 desa, 423 TPS, partisipasi 70,65%.', accent: 'navy' },
  { id: 'cianjur-2026', no: 5, region: 'Kab. Cianjur', province: 'Jawa Barat', date: '8 November 2026', year: '2026', status: 'Terlaksana', method: 'Full Digital', participation: 54.44, villages: 47, tps: 215, dpt: 201787, hadir: 109852, highlight: 'Full digital 47 desa, 215 TPS, partisipasi 54,44%.', accent: 'amber' },
  { id: 'lebong-2026', no: 6, region: 'Kab. Lebong', province: 'Bengkulu', date: '16 November 2026', year: '2026', status: 'Terlaksana', method: 'Digital Hybrid', participation: 80.96, villages: 5, tps: 5, dpt: 2768, hadir: 2241, highlight: 'Pertama di Bengkulu. 5 desa, partisipasi 80,96%.', accent: 'cobalt' },
  { id: 'karawang-2026', no: 7, region: 'Kab. Karawang', province: 'Jawa Barat', date: '22 November 2026', year: '2026', status: 'Terlaksana', method: 'Full Digital', participation: 75.96, villages: 67, tps: 477, dpt: 417475, hadir: 317116, highlight: 'Full digital 67 desa, 477 TPS, partisipasi 75,96%.', accent: 'amber' },
  { id: 'subang-2026', no: 8, region: 'Kab. Subang', province: 'Jawa Barat', date: '6 Desember 2026', year: '2026', status: 'Terlaksana', method: 'Full Digital', participation: 75.39, villages: 165, tps: 620, dpt: 736258, hadir: 555050, highlight: 'Skala terbesar. 165 desa, 620 TPS, partisipasi 75,39%.', accent: 'navy' },
  { id: 'ciamis-2026', no: 9, region: 'Kab. Ciamis', province: 'Jawa Barat', date: '13 Desember 2026', year: '2026', status: 'Terlaksana', method: 'Full Digital', participation: 67.43, villages: 40, tps: 176, dpt: 137759, hadir: 92896, highlight: 'Full digital 40 desa, 176 TPS, partisipasi 67,43%.', accent: 'amber' },
];

export const PORTFOLIO_STATS = {
  totalProjects: PORTFOLIO_PROJECTS.length,
  completedProjects: PORTFOLIO_PROJECTS.filter((p) => p.status === 'Terlaksana').length,
  totalVillages: PORTFOLIO_PROJECTS.reduce((a, p) => a + p.villages, 0),
  totalTps: PORTFOLIO_PROJECTS.reduce((a, p) => a + p.tps, 0),
  totalDpt: PORTFOLIO_PROJECTS.reduce((a, p) => a + p.dpt, 0),
  totalHadir: PORTFOLIO_PROJECTS.reduce((a, p) => a + p.hadir, 0),
  totalProvinces: new Set(PORTFOLIO_PROJECTS.map((p) => p.province)).size,
  fullDigitalCount: PORTFOLIO_PROJECTS.filter((p) => p.method === 'Full Digital').length,
  hybridCount: PORTFOLIO_PROJECTS.filter((p) => p.method === 'Digital Hybrid').length,
  participation: 72.13,
  year2025Count: PORTFOLIO_PROJECTS.filter((p) => p.year === '2025').length,
  year2026Count: PORTFOLIO_PROJECTS.filter((p) => p.year === '2026').length,
} as const;

export const NAV_ITEMS = [
  { id: 'overview', label: 'Portofolio' },
  { id: 'solusi', label: 'Solusi' },
  { id: 'perangkat', label: 'Perangkat' },
  { id: 'proses', label: 'Proses' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'penawaran', label: 'Penawaran' },
  { id: 'lampiran', label: 'Lampiran' },
] as const;

export const PITCH_SECTIONS = [
  { id: 'cover', number: '01', title: 'Sampul & Ringkasan Utama' },
  { id: 'overview', number: '02', title: 'Portofolio Pilkades Digital 2025–2026' },
  { id: 'kapabilitas', number: '03', title: 'Studi Kasus & Capaian Implementasi' },
  { id: 'tantangan', number: '04', title: 'Latar Belakang & Tantangan' },
  { id: 'solusi', number: '05', title: 'Solusi Kami: Pilkades Digital' },
  { id: 'votenow', number: '06', title: 'Aplikasi VoteNow (votenow.id)' },
  { id: 'perangkat', number: '07', title: 'Pengadaan Perangkat' },
  { id: 'proses', number: '08', title: 'Proses Pengadaan & Distribusi' },
  { id: 'dukungan', number: '09', title: 'Dukungan Teknis & Kesiapan' },
  { id: 'pengalaman', number: '10–11', title: 'Pengalaman & Kapasitas' },
  { id: 'kualitas', number: '12', title: 'Kualitas, Keamanan & Risiko' },
  { id: 'keunggulan', number: '13', title: 'Mengapa Memilih PT BIT?' },
  { id: 'penawaran', number: '14', title: 'Penawaran & Kemitraan' },
  { id: 'kontak', number: '15', title: 'Penutup & Kontak' },
  { id: 'lampiran', number: 'LP', title: 'Lampiran & Catatan Editorial' },
] as const;

export const CAPABILITIES = [
  {
    number: '1',
    accent: 'amber' as const,
    title: 'Rekayasa Digital & Inovasi Perangkat Lunak',
    description: 'Pengembangan dan penyesuaian solusi perangkat lunak sesuai kebutuhan proses bisnis.',
  },
  {
    number: '2',
    accent: 'cobalt' as const,
    title: 'Integrasi Sistem & Infrastruktur TI',
    description: 'Integrasi sistem, perangkat, jaringan, dan infrastruktur teknologi.',
  },
  {
    number: '3',
    accent: 'amber' as const,
    title: 'Pengadaan Perangkat Keras',
    description: 'Pengadaan perangkat teknologi berdasarkan spesifikasi dan kebutuhan operasional proyek.',
  },
  {
    number: '4',
    accent: 'cobalt' as const,
    title: 'Implementasi & Dukungan Teknis',
    description: 'Persiapan, konfigurasi, pengujian, instalasi, dan dukungan teknis di lapangan.',
  },
  {
    number: '5',
    accent: 'amber' as const,
    title: 'Konsultasi TI & Strategi Digital',
    description: 'Pendampingan dalam mengidentifikasi kebutuhan serta merencanakan implementasi teknologi.',
  },
  {
    number: '6',
    accent: 'cobalt' as const,
    title: 'Pengelolaan & Analisis Data',
    description: 'Dukungan pengelolaan dan pemanfaatan data untuk proses digital yang lebih terstruktur.',
  },
];

export const CHALLENGES = [
  'Ketersediaan perangkat yang sesuai dengan kebutuhan setiap TPS.',
  'Konsistensi spesifikasi dan kesiapan perangkat sebelum hari pemilihan.',
  'Distribusi perangkat ke berbagai lokasi dalam waktu yang terencana.',
  'Ketersediaan sumber daya listrik dan konektivitas sesuai kebutuhan sistem.',
  'Kesiapan operator dan petugas dalam menggunakan perangkat.',
  'Penanganan kendala teknis selama persiapan dan pelaksanaan.',
  'Kebutuhan perangkat cadangan dan prosedur pemulihan operasional.',
];

export const SOLUTION_CHECKLIST = [
  'Pengadaan perangkat sesuai spesifikasi dan jumlah kebutuhan.',
  'Persiapan serta konfigurasi perangkat sebelum digunakan.',
  'Pengujian fungsi dan pemeriksaan kualitas perangkat.',
  'Pengemasan dan distribusi ke lokasi yang ditentukan.',
  'Dukungan instalasi dan persiapan operasional.',
  'Pendampingan teknis sesuai ruang lingkup kerja sama.',
];

export const VOTING_FLOW_STEPS = [
  {
    number: '01',
    title: 'Pemilih datang ke TPS & menjalani verifikasi petugas.',
    actor: 'Petugas Verifikasi TPS',
    device: 'Pemindai QR / Barcode & daftar hadir',
    detail: 'Identitas pemilih diperiksa sesuai prosedur resmi panitia sebelum diberikan akses ke bilik pemungutan suara digital.',
  },
  {
    number: '02',
    title: 'Petugas mengarahkan pemilih menggunakan perangkat.',
    actor: 'Operator TPS',
    device: 'Terminal pemungutan suara (mode siap)',
    detail: 'Petugas memastikan bilik siap digunakan dan memberikan panduan singkat penggunaan layar sentuh tanpa mengintervensi pilihan.',
  },
  {
    number: '03',
    title: 'Pemilih memberikan suara melalui antarmuka digital.',
    actor: 'Pemilih Terdaftar',
    device: 'Komputer layar sentuh / Kiosk TPS',
    detail: 'Pemilih menyentuh pilihan pada layar antarmuka digital secara langsung di bilik yang terjaga kerahasiaannya.',
  },
  {
    number: '04',
    title: 'Sistem memproses pilihan sesuai mekanisme aplikasi.',
    actor: 'Aplikasi Pilkades Digital',
    device: 'Perangkat lokal & jaringan terkonfigurasi',
    detail: 'Pilihan direkam dan diverifikasi sesuai mekanisme, enkripsi, serta tata kelola yang disediakan oleh pemilik/pengembang aplikasi.',
  },
  {
    number: '05',
    title: 'Bukti/resi pemilihan dapat dicetak bila tersedia.',
    actor: 'Perangkat Pencetak',
    device: 'Printer termal (bila masuk lingkup)',
    detail: 'Jika fitur cetak diaktifkan oleh penyelenggara, printer termal mencetak bukti/resi pemilihan sebagai arsip pendukung.',
  },
  {
    number: '06',
    title: 'Hasil pemilihan dikelola melalui rekapitulasi sistem.',
    actor: 'Panitia & Sistem Rekapitulasi',
    device: 'Terminal rekap & dokumentasi berita acara',
    detail: 'Setelah waktu pemungutan ditutup, proses rekapitulasi dijalankan mengikuti prosedur resmi panitia dan aturan penyelenggara.',
  },
];

export interface HardwareItem {
  id: string;
  number: string;
  icon: 'touch' | 'print' | 'qr' | 'battery' | 'router' | 'inventory';
  iconColor: 'cobalt' | 'amber';
  title: string;
  summary: string;
  focusRole: string;
  keyChecks: string[];
  specHighlight: string;
}

export const HARDWARE_ITEMS: HardwareItem[] = [
  {
    id: 'voting-device',
    number: '1',
    icon: 'touch',
    iconColor: 'cobalt',
    title: 'Perangkat Pemungutan Suara',
    summary: 'Contoh: komputer layar sentuh atau terminal pemungutan suara. Fungsi: antarmuka pemilih memberi suara digital.',
    focusRole: 'Antarmuka utama pemilih di bilik TPS',
    keyChecks: ['Responsivitas layar sentuh', 'Kecerahan & sudut pandang', 'Stabilitas OS & aplikasi'],
    specHighlight: 'Terminal layar sentuh / All-in-One',
  },
  {
    id: 'printer',
    number: '2',
    icon: 'print',
    iconColor: 'cobalt',
    title: 'Perangkat Pencetak',
    summary: 'Contoh: printer termal. Fungsi: mencetak resi atau bukti pemilihan apabila dibutuhkan sistem.',
    focusRole: 'Pencetakan resi/bukti pemilihan (opsional)',
    keyChecks: ['Kecepatan cetak & ketajaman', 'Ketersediaan kertas termal cadangan', 'Konektivitas USB/LAN/BT'],
    specHighlight: 'Printer termal 58mm / 80mm',
  },
  {
    id: 'verification',
    number: '3',
    icon: 'qr',
    iconColor: 'cobalt',
    title: 'Perangkat Verifikasi',
    summary: 'Contoh: pemindai QR Code atau barcode. Fungsi: membantu verifikasi identitas atau data pemilih.',
    focusRole: 'Meja registrasi & verifikasi TPS',
    keyChecks: ['Akurasi baca cetak & layar', 'Kecepatan respon pemindaian', 'Panjang kabel / daya tahan baterai'],
    specHighlight: 'Scanner 1D/2D QR & Barcode',
  },
  {
    id: 'power',
    number: '4',
    icon: 'battery',
    iconColor: 'amber',
    title: 'Perangkat Pendukung Daya',
    summary: 'Contoh: UPS atau cadangan daya. Fungsi: menjaga kontinuitas operasional saat gangguan listrik.',
    focusRole: 'Keberlangsungan daya perangkat TPS',
    keyChecks: ['Kapasitas VA & durasi backup', 'Uji alih daya otomatis', 'Pengaman lonjakan tegangan'],
    specHighlight: 'UPS & proteksi tegangan',
  },
  {
    id: 'operational',
    number: '5',
    icon: 'router',
    iconColor: 'amber',
    title: 'Pendukung Operasional',
    summary: 'Contoh: kabel, adaptor, router, pelindung perangkat, perlengkapan instalasi.',
    focusRole: 'Konektivitas, kerapian & proteksi fisik',
    keyChecks: ['Kelengkapan kabel & adaptor', 'Pengujian router/modem', 'Casing & pelindung transportasi'],
    specHighlight: 'Aksesori instalasi & jaringan',
  },
  {
    id: 'backup',
    number: '6',
    icon: 'inventory',
    iconColor: 'amber',
    title: 'Perangkat Cadangan',
    summary: 'Fungsi: mendukung penggantian perangkat apabila ditemukan kendala atau kerusakan.',
    focusRole: 'Pemulihan cepat saat kendala lapangan',
    keyChecks: ['Konfigurasi identik dengan unit utama', 'Label & pencatatan nomor seri', 'Prosedur serah terima unit ganti'],
    specHighlight: 'Unit cadangan siap pakai',
  },
];

export const DEPLOYMENT_STAGES = [
  {
    number: 'TAHAP 1',
    accent: 'amber' as const,
    title: 'Identifikasi Kebutuhan',
    description: 'Mengidentifikasi jumlah TPS, kebutuhan perangkat, spesifikasi teknis, kondisi lokasi, dan jadwal.',
    deliverable: 'Daftar kebutuhan teknis & pemetaan awal lokasi TPS.',
  },
  {
    number: 'TAHAP 2',
    accent: 'amber' as const,
    title: 'Perencanaan Pengadaan',
    description: 'Menyusun rencana pengadaan, jadwal pemenuhan, kebutuhan logistik, serta daftar perangkat.',
    deliverable: 'Jadwal pengadaan, alokasi logistik, dan matriks perangkat per TPS.',
  },
  {
    number: 'TAHAP 3',
    accent: 'amber' as const,
    title: 'Pengadaan & Inventarisasi',
    description: 'Melakukan pengadaan perangkat dan pencatatan inventaris berdasarkan jenis, jumlah, dan identitas.',
    deliverable: 'Register inventaris lengkap dengan pencatatan nomor seri.',
  },
  {
    number: 'TAHAP 4',
    accent: 'cobalt' as const,
    title: 'Kontrol Kualitas (QC)',
    description: 'Memeriksa kondisi fisik, kelengkapan, spesifikasi, dan fungsi perangkat sebelum dikirim.',
    deliverable: 'Lembar hasil pemeriksaan fisik, kelengkapan, dan kesesuaian spesifikasi.',
  },
  {
    number: 'TAHAP 5',
    accent: 'cobalt' as const,
    title: 'Konfigurasi & Pengujian',
    description: 'Melakukan konfigurasi dan pengujian kompatibilitas sesuai kebutuhan sistem dan prosedur teknis.',
    deliverable: 'Perangkat terkonfigurasi dan teruji kompatibilitasnya.',
  },
  {
    number: 'TAHAP 6',
    accent: 'cobalt' as const,
    title: 'Pengemasan & Distribusi',
    description: 'Mengemas perangkat dengan aman dan mendistribusikannya ke lokasi tujuan berdasarkan jadwal.',
    deliverable: 'Pengemasan aman berlabel tujuan & bukti pengiriman bertahap.',
  },
  {
    number: 'TAHAP 7',
    accent: 'navy' as const,
    title: 'Serah Terima & Dokumentasi',
    description:
      'Melakukan serah terima, pencatatan jumlah perangkat, dan dokumentasi kondisi perangkat.',
    deliverable:
      'Perangkat yang telah diperiksa, terdokumentasi, dan didistribusikan sesuai ruang lingkup serta jadwal yang disepakati.',
    spanTwo: true,
  },
];

export const SUPPORT_ITEMS = [
  'Instalasi dan konfigurasi perangkat.',
  'Pemeriksaan kesiapan sebelum operasional.',
  'Pelatihan/pengarahan bagi operator.',
  'Pendampingan teknis di lokasi (sesuai kontrak).',
  'Layanan helpdesk laporan kendala & penanganan teknis.',
  'Penggantian unit cadangan sesuai ketentuan.',
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '1',
    title: 'Pemahaman Teknologi',
    description: 'Kompetensi di bidang TI, integrasi sistem, dan infrastruktur digital.',
  },
  {
    number: '2',
    title: 'Pendekatan Pengadaan Terintegrasi',
    description: 'Memperhatikan spesifikasi, kompatibilitas, dan kebutuhan operasional.',
  },
  {
    number: '3',
    title: 'Dukungan Proyek Menyeluruh',
    description: 'Mendukung persiapan, pengujian, distribusi, instalasi, dan dukungan teknis.',
  },
  {
    number: '4',
    title: 'Kesiapan Operasional',
    description: 'Mengutamakan pemeriksaan, dokumentasi, dan kesiapan perangkat sebelum digunakan.',
  },
  {
    number: '5',
    title: 'Perencanaan Proyek Terukur',
    description: 'Perencanaan pengadaan dan distribusi menyesuaikan skala dan cakupan proyek.',
  },
  {
    number: '6',
    title: 'Kemitraan Kolaboratif',
    description: 'Berkoordinasi dengan pemda, penyelenggara, penyedia aplikasi, dan mitra terkait.',
  },
];

export interface PartnershipPackage {
  id: string;
  badge: string;
  title: string;
  variant: 'amber' | 'cobalt' | 'navy';
  features: string[];
  summary: string;
}

export const PARTNERSHIP_PACKAGES: PartnershipPackage[] = [
  {
    id: 'paket-1',
    badge: 'PAKET 1',
    title: 'Pengadaan Perangkat',
    variant: 'amber',
    features: [
      'Pengadaan perangkat sesuai spesifikasi.',
      'Pemeriksaan dan pengujian perangkat.',
      'Pengemasan dan distribusi.',
      'Dokumentasi serta serah terima.',
    ],
    summary: 'Cocok untuk penyelenggara yang membutuhkan pemenuhan unit teruji dan distribusi terjadwal.',
  },
  {
    id: 'paket-2',
    badge: 'PAKET 2',
    title: 'Pengadaan & Implementasi',
    variant: 'cobalt',
    features: [
      'Seluruh layanan Paket 1, ditambah:',
      'Konfigurasi, instalasi & persiapan di lokasi.',
      'Pengujian kesiapan operasional.',
      'Pendampingan serah terima.',
    ],
    summary: 'Cocok untuk pelaksanaan yang membutuhkan kesiapan teknis hingga instalasi di lokasi TPS.',
  },
  {
    id: 'paket-3',
    badge: 'PAKET 3',
    title: 'Dukungan Teknis Terintegrasi',
    variant: 'navy',
    features: [
      'Pengadaan perangkat & implementasi.',
      'Pelatihan operator.',
      'Dukungan teknis selama pelaksanaan.',
      'Penanganan kendala & penggantian unit.',
    ],
    summary: 'Pendampingan menyeluruh mulai dari pengadaan, pelatihan operator, hingga dukungan hari pelaksanaan.',
  },
];

export interface VoteNowPillar {
  id: string;
  icon: 'offline' | 'qr' | 'receipt' | 'dashboard';
  shortTitle: string;
  title: string;
  context: string;
  description: string;
  points: string[];
}

export const VOTENOW_PILLARS: VoteNowPillar[] = [
  {
    id: 'offline',
    icon: 'offline',
    shortTitle: 'Mode Offline TPS',
    title: 'Operasional 100% Offline di Lokasi TPS',
    context: 'Andal untuk wilayah pedesaan',
    description:
      'VoteNow dirancang untuk berjalan penuh tanpa bergantung pada koneksi internet di bilik suara TPS, sehingga proses pemungutan tetap stabil meski di daerah dengan sinyal terbatas.',
    points: [
      'Pemungutan suara tetap lancar tanpa gangguan jaringan internet.',
      'Data suara tersimpan aman pada perangkat lokal terkonfigurasi.',
      'Mengurangi risiko jeda operasional saat jam sibuk pemilihan.',
      'Terintegrasi erat dengan UPS dan perangkat cadangan TPS.',
    ],
  },
  {
    id: 'qr',
    icon: 'qr',
    shortTitle: 'Verifikasi QR & DPT',
    title: 'Absensi Digital & Anti Pilih Ganda',
    context: 'Integritas Daftar Pemilih Tetap',
    description:
      'Setiap warga dalam Daftar Pemilih Tetap (DPT) diverifikasi secara digital melalui absensi dan pemindaian QR Code untuk memastikan satu hak pilih hanya digunakan satu kali.',
    points: [
      'Pencocokan identitas dan status kehadiran pemilih secara cepat.',
      'Pencegahan otomatis terhadap potensi pemilihan ganda.',
      'Mempercepat alur antrean di meja registrasi hingga bilik suara.',
      'Hak akses terpisah sesuai peran petugas PPKD dan KPPS.',
    ],
  },
  {
    id: 'receipt',
    icon: 'receipt',
    shortTitle: 'Resi & Rekap',
    title: 'Bukti Resi Fisik & Rekapitulasi Otomatis',
    context: 'Transparansi penghitungan suara',
    description:
      'Sistem mendukung pencetakan resi atau bukti pemilihan fisik melalui printer termal serta menyajikan penghitungan dan rekapitulasi suara otomatis begitu pemungutan ditutup.',
    points: [
      'Pencetakan bukti/resi fisik sebagai arsip verifikasi pendukung.',
      'Penghitungan suara jauh lebih cepat dibanding rekap manual.',
      'Meminimalkan risiko kesalahan pencatatan angka rekapitulasi.',
      'Laporan akhir terstruktur siap diekspor (PDF/Excel).',
    ],
  },
  {
    id: 'dashboard',
    icon: 'dashboard',
    shortTitle: 'Pantauan & Audit',
    title: 'Tata Kelola, Pemantauan & Jejak Audit',
    context: 'Kesiapan panitia & pemda',
    description:
      'Menyediakan struktur pemantauan progres pelaksanaan bagi panitia dan instansi terkait, dilengkapi pencatatan aktivitas (jejak audit) guna mendukung validasi dan akuntabilitas.',
    points: [
      'Pemantauan status TPS dan tingkat kehadiran pemilih.',
      'Pengelolaan data DPT, kandidat, dan administrasi pemilihan.',
      'Jejak audit aktivitas sistem untuk kebutuhan verifikasi.',
      'Dokumentasi rapi untuk mendukung laporan pertanggungjawaban.',
    ],
  },
];

export const VOTENOW_HIGHLIGHTS = [
  {
    label: '100% Offline di TPS',
    detail: 'Tetap berjalan optimal tanpa koneksi internet di wilayah pedesaan.',
  },
  {
    label: 'Anti Pilih Ganda',
    detail: 'Absensi digital & verifikasi QR Code berbasis data DPT resmi.',
  },
  {
    label: 'Resi & Rekap Otomatis',
    detail: 'Mendukung resi fisik termal serta penghitungan suara transparan.',
  },
];

export const LAMPIRAN_CARDS = [
  {
    title: '1. Profil & Legalitas + 2. Pengalaman',
    description:
      'Akta, NIB, tahun berdiri, kontak resmi, visi/misi, kontrak proyek, berita acara serah terima, foto kegiatan, dan referensi resmi.',
  },
  {
    title: '3. Data Perangkat + 4. Operasional',
    description:
      'Foto asli perangkat, merek/model/spek, garansi, unit cadangan, SOP pengadaan/QC/distribusi/instalasi/kendala, dan SLA.',
  },
  {
    title: '5. Data Komersial & Editorial',
    description:
      'Daftar harga, biaya logistik/instalasi/pelatihan, skema bayar, konsistensi nama legal, serta keakuratan peran & integrasi aplikasi VoteNow.',
  },
];
