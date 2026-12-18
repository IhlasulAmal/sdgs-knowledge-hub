export const NAV_MENUS = [
  {
    id: 'pengetahuan',
    labelId: 'Pengetahuan',
    labelEn: 'Knowledge',
    titleId: 'Pengetahuan & Pembelajaran',
    subtitleId: 'Pusat konten editorial, pembelajaran, dan sumber daya untuk memahami SDGs.',
    sections: [
      {
        heading: 'Memahami SDGs',
        items: [
          { label: '17 Goals', desc: 'Jelajahi seluruh Tujuan Pembangunan Berkelanjutan', route: '/17-goals' },
          { label: 'Tentang Tujuan Pembangunan Berkelanjutan', desc: 'Kerangka Agenda 2030 dan 4 pilar di Indonesia', route: '#tentang-tpb' },
        ],
      },
      {
        heading: 'Berita dan wawasan',
        items: [
          { label: 'Berita & Kegiatan', desc: 'Kabar terkini implementasi TPB/SDGs nasional', route: '#berita' },
          { label: 'Beranda Inspirasi', desc: 'Tulisan, gagasan, dan refleksi pembangunan berkelanjutan', route: '#inspirasi' },
          { label: 'Agenda', desc: 'Kalender forum, lokakarya, dan pertemuan SDGs', route: '#agenda' },
        ],
      },
      {
        heading: 'Pustaka dan sumber daya',
        items: [
          { label: 'Dokumen & Publikasi', desc: 'Laporan VNR, Pedoman Teknis, dan RAN/RAD TPB', route: '#dokumen' },
          { label: 'Pustaka Video', desc: 'Dokumentasi pembelajaran dan kampanye SDGs', route: '#video' },
          { label: 'Materi Komunikasi SDGs', desc: 'Aset visual, ikon resmi, dan panduan merek', route: '#materi' },
        ],
      },
    ],
    highlights: [
      { label: 'SDG Academy', desc: 'Program pembelajaran dan penguatan kapasitas' },
      { label: 'Daftar Program Individu', desc: 'sdgs-mlp.bappenas.go.id' },
      { label: 'Daftar Program Kepemimpinan', desc: 'Pengembangan kepemimpinan SDGs nasional' },
    ],
  },
  {
    id: 'data',
    labelId: 'Data',
    labelEn: 'Data',
    titleId: 'Data & Indikator',
    subtitleId: 'Metadata, indikator, metodologi, dan pintu menuju ekosistem data SDGs.',
    sections: [
      {
        heading: 'Metadata SDGs',
        items: [
          { label: 'Jelajahi Keseluruhan Target & Indikator', desc: 'Basis data metadata indikator TPB/SDGs Indonesia', route: '#metadata' },
          { label: 'Jelajahi berdasarkan Goals', desc: 'Telusuri target & indikator per Goal 1–17', route: '/17-goals' },
        ],
      },
      {
        heading: 'Eksplorasi Data',
        items: [
          { label: 'SDGs Dashboard Analitik', desc: 'Visualisasi capaian indikator nasional & provinsi', external: 'https://sdgs.bappenas.go.id/dashboard' },
        ],
      },
    ],
    highlights: [
      { label: 'Metadata SDGs', desc: 'Definisi, rumus perhitungan, dan sumber data resmi' },
      { label: 'SDGs Dashboard Analitik', desc: 'Pantau tren capaian indikator terkini' },
    ],
  },
  {
    id: 'aksi',
    labelId: 'Aksi',
    labelEn: 'Action',
    titleId: 'Aksi & Partisipasi',
    subtitleId: 'Jelajahi, daftarkan, dan kembangkan kontribusi nyata untuk pencapaian SDGs.',
    sections: [
      {
        heading: 'Aksi Nyata',
        items: [
          { label: 'Jelajahi Aksi Nyata', desc: 'Praktik baik dan kolaborasi lintas pemangku kepentingan', route: '#aksi-nyata' },
          { label: 'Kirim Aksi Nyata', desc: 'Laporkan inisiatif dan dampak program organisasi Anda', route: '#kirim-aksi' },
        ],
      },
      {
        heading: 'Beranda Inspirasi',
        items: [
          { label: 'Jelajahi Beranda Inspirasi', desc: 'Kumpulan artikel dan kisah perubahan', route: '#inspirasi' },
          { label: 'Kirim Beranda Inspirasi', desc: 'Bagikan gagasan pembangunan berkelanjutan', route: '#kirim-inspirasi' },
        ],
      },
      {
        heading: 'Aksi Lainnya',
        items: [
          { label: 'SDG Action Register', desc: 'Platform pencatatan komitmen SDGs', external: 'https://sdgs.bappenas.go.id/register/' },
          { label: 'SDG Awards', desc: 'Apresiasi kontribusi terbaik pencapaian SDGs', external: 'https://sdgs-awards.bappenas.go.id/' },
        ],
      },
    ],
    highlights: [
      { label: 'Kirim Aksi Nyata', desc: 'Kontribusi publik untuk Agenda 2030' },
      { label: 'Kirim Beranda Inspirasi', desc: 'Publikasikan refleksi dan praktik baik' },
    ],
  },
  {
    id: 'jejaring',
    labelId: 'Jejaring',
    labelEn: 'Network',
    titleId: 'Jejaring SDGs',
    subtitleId: 'Temukan SDG Center, jejaring nasional, serta rujukan pengetahuan dan kolaborasi global.',
    sections: [
      {
        heading: 'SDG Center',
        items: [
          { label: 'SDG Center', desc: 'Pusat kajian SDGs di perguruan tinggi Indonesia', route: '#sdg-center' },
          { label: 'SDGs Center Terdaftar', desc: 'Direktori resmi SDGs Center seluruh Indonesia', route: '#direktori' },
          { label: 'Daftar Menjadi SDG Center', desc: 'Registrasi pusat studi perguruan tinggi', route: '#daftar-center' },
        ],
      },
      {
        heading: 'Jejaring',
        items: [
          { label: 'Jejaring Nasional', desc: 'Filantropi, bisnis, akademisi, dan CSO', route: '#jejaring-nasional' },
          { label: 'Jejaring Global', desc: 'Kolaborasi internasional dan PBB', route: '#jejaring-global' },
        ],
      },
    ],
    highlights: [
      { label: 'SDGs Center Terdaftar', desc: 'Lebih dari 40 perguruan tinggi mitra' },
      { label: 'Daftar Menjadi SDG Center', desc: 'Bergabung dalam ekosistem pengetahuan nasional' },
    ],
  },
  {
    id: 'tentang',
    labelId: 'Tentang',
    labelEn: 'About',
    titleId: 'Tentang Portal',
    subtitleId: 'Kenali mandat, pengelola, struktur, dan kanal resmi SDGs Knowledge Hub.',
    sections: [
      {
        heading: 'Tentang',
        items: [
          { label: 'Pelaksanaan SDGs di Indonesia', desc: 'Perpres No. 111 Tahun 2022 & tata kelola TPB', route: '#pelaksanaan' },
          { label: 'Tentang SDGs Knowledge Hub', desc: 'Mandat dan peran portal pengetahuan nasional', route: '/' },
        ],
      },
      {
        heading: 'Organisasi',
        items: [
          { label: 'Struktur Organisasi SDGs Nasional', desc: 'Tim Koordinasi Nasional & Sekretariat SDGs', route: '#struktur' },
          { label: 'Tim Ahli Sekretariat SDGs', desc: 'Pakar lintas bidang pendukung Sekretariat Nasional', route: '#tim-ahli' },
        ],
      },
      {
        heading: 'Informasi',
        items: [
          { label: 'Kontak', desc: 'Hubungi Sekretariat Nasional SDGs Bappenas', route: '#kontak' },
        ],
      },
    ],
    highlights: [
      { label: 'Tentang SDGs Knowledge Hub', desc: 'Satu pintu pengetahuan dan data SDGs Indonesia' },
    ],
  },
];

export const PLATFORM_ECOSYSTEM = [
  {
    category: 'Belajar & Memahami',
    items: [
      { name: 'SDG Academy', desc: 'Program pembelajaran dan penguatan kapasitas SDGs Indonesia.', url: 'https://sdgs.bappenas.go.id/ekosistem/sdg-academy' },
      { name: 'SDG Good Practices', desc: 'Repositori praktik baik pencapaian SDGs.', url: 'https://sdgs.bappenas.go.id/repository/' },
    ],
  },
  {
    category: 'Data & Indikator',
    items: [
      { name: 'Metadata Indikator SDGs', desc: 'Repositori target, indikator, definisi, dan metodologi SDGs.', url: 'https://sdgs.bappenas.go.id/metadata-sdgs' },
      { name: 'SDG Dashboard Analitik', desc: 'Dashboard analitik capaian indikator SDGs Indonesia.', url: 'https://sdgs.bappenas.go.id/dashboard' },
    ],
  },
  {
    category: 'Berpartisipasi & Bertindak',
    items: [
      { name: 'Aksi Nyata', desc: 'Praktik, dampak, dan kolaborasi publik untuk SDGs.', url: 'https://sdgs.bappenas.go.id/aksi-nyata' },
      { name: 'Beranda Inspirasi', desc: 'Tulisan, gagasan, dan refleksi pembangunan berkelanjutan.', url: 'https://sdgs.bappenas.go.id/beranda-inspirasi' },
      { name: 'SDG Action Register', desc: 'Platform pencatatan komitmen dan aksi SDGs.', url: 'https://sdgs.bappenas.go.id/register/' },
    ],
  },
  {
    category: 'Jejaring & Apresiasi',
    items: [
      { name: 'SDGs Center', desc: 'Jejaring pusat SDGs pada perguruan tinggi di Indonesia.', url: 'https://sdgs.bappenas.go.id/jejaring/sdgs-center' },
      { name: 'SDG Awards', desc: 'Apresiasi untuk kontribusi terhadap pencapaian SDGs.', url: 'https://sdgs-awards.bappenas.go.id/' },
    ],
  },
];

export const INTEGRITY_LINKS = [
  { label: 'Lapor pelanggaran', short: 'WBS', url: 'https://wbs.bappenas.go.id/' },
  { label: 'Lapor gratifikasi Bappenas', short: 'UPG', url: 'https://link.bappenas.go.id/LaporGratifikasiBappenas' },
  { label: 'Lapor melalui GOL KPK', short: 'GOL', url: 'https://gol.kpk.go.id/' },
  { label: 'Lapor layanan publik', short: 'LAPOR!', url: 'https://lapor.go.id/' },
];

export const ASSISTANT_PROMPTS = [
  'Di mana saya bisa melihat praktik baik?',
  'Jelajahi indikator SDGs',
  'Cari publikasi SDGs',
];
