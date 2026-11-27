export type PackageId = 'SheetApp Finance' | 'SheetApp Inventory' | 'SheetApp Portal'

export type UiStyleName =
  | 'Liquid Glass'
  | 'Material You'
  | 'Terminal'
  | 'Hand-drawn'
  | 'Y2K Chrome'
  | 'Bauhaus'
  | 'Pixel Art'
  | 'Aurora Gradient'
  | 'Vaporwave'
  | 'Manga'

export interface ServicePackage {
  id: PackageId
  subtitle: string
  description: string
  priceRange: string
  idealFor: string
  deliverables: string[]
}

export interface UiStyleSpec {
  name: UiStyleName
  category: string
  summary: string
  traits: string[]
  sampleTitle: string
  sampleMetric: string
  sampleRows: { label: string; value: string; status: string }[]
}

export interface ArchitectureStage {
  step: number
  title: string
  layer: string
  summary: string
  detail: string
}

export const STUDIO_CONTACT = {
  brand: 'SheetApp Studio',
  tagline: 'Data to Design. Serverless.',
  whatsappNumber: '62895338085595',
  whatsappDisplay: '+62 895-3380-85595',
  email: 'sheetapp_studio@gmail.com',
  socialHandle: '@sheetapp_studio',
} as const

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const REAL_STATS = [
  {
    value: '14',
    label: 'Proyek Aktif Ter-deploy',
    breakdown: '8 Organisasi Kampus & 6 Desa/BUMDes',
  },
  {
    value: 'Rp 0',
    label: 'Biaya Hosting Bulanan',
    breakdown: '100% Serverless di infrastruktur Google',
  },
] as const

export const PACKAGES: ServicePackage[] = [
  {
    id: 'SheetApp Finance',
    subtitle: 'Arus Kas & Laporan Otomatis',
    description:
      'Sistem pencatatan arus kas masuk/keluar harian dengan grafik laporan otomatis yang langsung tersinkron ke Google Sheets.',
    priceRange: 'Rp 350.000 - Rp 1.500.000',
    idealFor: 'Bendahara organisasi, UKM, kas desa',
    deliverables: [
      'Input pemasukan dan pengeluaran harian dari web',
      'Grafik ringkasan saldo serta rekap kategori otomatis',
      'Riwayat transaksi real-time tersimpan rapi di Google Sheets',
    ],
  },
  {
    id: 'SheetApp Inventory',
    subtitle: 'Stok Gudang & Inventaris Aset',
    description:
      'Sistem pendataan stok gudang, aset BUMDes, atau inventaris alat UKM dengan pelacakan keluar-masuk barang.',
    priceRange: 'Rp 350.000 - Rp 1.500.000',
    idealFor: 'BUMDes, koperasi, gudang UKM, sekretariat',
    deliverables: [
      'Pencatatan stok masuk, keluar, dan kondisi aset',
      'Pencarian cepat barang dan filter status ketersediaan',
      'Log mutasi barang otomatis tercatat di spreadsheet',
    ],
  },
  {
    id: 'SheetApp Portal',
    subtitle: 'Profil, Anggota & Absensi',
    description:
      'Website company profile atau organisasi yang terintegrasi langsung dengan database anggota, pendaftaran, dan absensi.',
    priceRange: 'Rp 350.000 - Rp 1.500.000',
    idealFor: 'Himpunan mahasiswa, komunitas, lembaga desa',
    deliverables: [
      'Halaman profil organisasi dan informasi kegiatan',
      'Formulir pendaftaran serta direktori anggota aktif',
      'Sistem absensi kegiatan langsung masuk ke Google Sheets',
    ],
  },
]

export const DOMAIN_ADDONS = [
  { ext: '.site', price: 'Rp 30.000', note: 'Opsional, domain ringan untuk profil atau acara' },
  { ext: '.net', price: 'Rp 80.000', note: 'Opsional, domain profesional untuk instansi atau usaha' },
] as const

export const UI_STYLES: UiStyleSpec[] = [
  {
    name: 'Liquid Glass',
    category: 'Translucent',
    summary: 'Panel kaca bening berlapis dengan refleksi tepi halus dan kedalaman modern.',
    traits: ['Frosted translucency', 'Highlight tepi 1px', 'Tipografi bersih'],
    sampleTitle: 'Kas Operasional',
    sampleMetric: 'Rp 4.850.000',
    sampleRows: [
      { label: 'Iuran Anggota', value: '+Rp 750.000', status: 'Masuk' },
      { label: 'Cetak Banner', value: '-Rp 185.000', status: 'Keluar' },
    ],
  },
  {
    name: 'Material You',
    category: 'Tonal',
    summary: 'Permukaan tonal hangat dengan tombol pil empuk dan hierarki warna adaptif.',
    traits: ['Sudut membulat besar', 'Permukaan tonal berlapis', 'Kontras ramah mata'],
    sampleTitle: 'Stok Unit BUMDes',
    sampleMetric: '128 Unit',
    sampleRows: [
      { label: 'Tenda Lipat 3x3', value: '12 unit', status: 'Tersedia' },
      { label: 'Sound Portable', value: '4 unit', status: 'Dipinjam' },
    ],
  },
  {
    name: 'Terminal',
    category: 'Monospace',
    summary: 'Antarmuka ala command-line berpresisi tinggi untuk input data super cepat.',
    traits: ['Grid monospace tajam', 'Indikator status teks', 'Fokus keyboard tinggi'],
    sampleTitle: 'sheetapp://sync-log',
    sampleMetric: '200 OK',
    sampleRows: [
      { label: 'POST /leads', value: 'SA-261127-001', status: 'SAVED' },
      { label: 'GET /rekap', value: '14 rows', status: 'SYNCED' },
    ],
  },
  {
    name: 'Hand-drawn',
    category: 'Editorial Sketch',
    summary: 'Garis sketsa organik dan sentuhan kertas catatan yang terasa akrab dan manusiawi.',
    traits: ['Garis tepi asimetris', 'Aksen tinta hangat', 'Nuansa buku catatan'],
    sampleTitle: 'Daftar Hadir Rapat',
    sampleMetric: '32 Hadir',
    sampleRows: [
      { label: 'Divisi Media', value: '10/10', status: 'Lengkap' },
      { label: 'Divisi Acara', value: '12/14', status: 'Aktif' },
    ],
  },
  {
    name: 'Y2K Chrome',
    category: 'Metallic Retro',
    summary: 'Kilau metalik awal 2000-an dengan bevel perak dan panel status futuristik.',
    traits: ['Gradient metalik perak', 'Bevel klasik tajam', 'Aksen sian cerah'],
    sampleTitle: 'PORTAL_V2.NET',
    sampleMetric: 'ONLINE',
    sampleRows: [
      { label: 'Pendaftar Baru', value: '24 Berkas', status: 'VERIFIED' },
      { label: 'Arsip Pengurus', value: '58 Data', status: 'READY' },
    ],
  },
  {
    name: 'Bauhaus',
    category: 'Geometric',
    summary: 'Komposisi geometris tegas dengan warna primer terstruktur dan grid disiplin.',
    traits: ['Bentuk dasar murni', 'Garis batas hitam tegas', 'Blok warna primer'],
    sampleTitle: 'INVENTARIS ALAT',
    sampleMetric: '42 ITEM',
    sampleRows: [
      { label: 'Proyektor Lab', value: '06 Unit', status: 'Baik' },
      { label: 'Tripod Kamera', value: '09 Unit', status: 'Gudang' },
    ],
  },
  {
    name: 'Pixel Art',
    category: '8-Bit Craft',
    summary: 'Tampilan piksel retro yang unik, berkarakter kuat, dan langsung mencuri perhatian.',
    traits: ['Sudut kotak 0px', 'Border bertingkat 8-bit', 'HUD stat klasik'],
    sampleTitle: 'KAS QUEST LOG',
    sampleMetric: 'LV. 14',
    sampleRows: [
      { label: 'DANA MASUK', value: '+500K', status: 'CLEAR' },
      { label: 'ALOKASI EVENT', value: '-220K', status: 'DONE' },
    ],
  },
  {
    name: 'Aurora Gradient',
    category: 'Signature',
    summary: 'Latar putih bersih dengan pendaran zamrud, sian, dan ungu lembut yang tenang.',
    traits: ['Kanvas putih lapang', 'Pendaran mesh lembut', 'Kontras tinggi'],
    sampleTitle: 'Ringkasan Studio',
    sampleMetric: 'Rp 0 / bln',
    sampleRows: [
      { label: 'Status Database', value: 'Google Sheets', status: 'Aktif' },
      { label: 'Latensi Simpan', value: 'Serverless', status: 'Stabil' },
    ],
  },
  {
    name: 'Vaporwave',
    category: 'Synth Grid',
    summary: 'Palet senja magenta dan sian dengan nuansa grid digital era retro-futuristik.',
    traits: ['Horizon neon lembut', 'Palet ungu-magenta', 'Panel malam kontras'],
    sampleTitle: 'DATABASE // 199X',
    sampleMetric: 'SYNC 100%',
    sampleRows: [
      { label: 'Kas Masuk', value: 'Rp 1.200.000', status: 'LOGGED' },
      { label: 'Aset Desa', value: '36 Item', status: 'INDEXED' },
    ],
  },
  {
    name: 'Manga',
    category: 'Ink Panel',
    summary: 'Bingkai panel komik hitam-putih dengan aksen screentone dan kontras tinta kuat.',
    traits: ['Bingkai panel tegas', 'Pola titik halftone', 'Label aksi dinamis'],
    sampleTitle: 'ABSENSI DIVISI!',
    sampleMetric: '96% HADIR',
    sampleRows: [
      { label: 'Sesi Pagi', value: '48 Orang', status: 'CHECK!' },
      { label: 'Sesi Evaluasi', value: '46 Orang', status: 'OK!' },
    ],
  },
]

export const ARCHITECTURE_STAGES: ArchitectureStage[] = [
  {
    step: 1,
    title: 'Input Web',
    layer: 'React + Tailwind UI',
    summary: 'Pengguna mengisi formulir, mencatat kas, atau memperbarui stok melalui antarmuka web.',
    detail: 'Validasi data berjalan langsung di browser sebelum permintaan dikirim.',
  },
  {
    step: 2,
    title: 'Fetch Request JS',
    layer: 'Browser Transport',
    summary: 'Aplikasi mengirim payload JSON ringan lewat fetch POST tanpa server perantara.',
    detail: 'Menggunakan request sederhana bebas preflight sehingga cepat di jaringan seluler.',
  },
  {
    step: 3,
    title: 'Google Apps Script',
    layer: 'Serverless Endpoint',
    summary: 'Fungsi doPost(e) dan doGet(e) memproses data, membuat Ticket ID, dan menjaga keamanan input.',
    detail: 'Berjalan di runtime Google Cloud tanpa sewa VPS dan tanpa pemeliharaan server.',
  },
  {
    step: 4,
    title: 'Google Sheets Database',
    layer: 'Live Spreadsheet',
    summary: 'Data langsung tersimpan sebagai baris baru di Google Sheets dan siap diolah tim Anda.',
    detail: 'Pemilik instansi tetap memegang kendali penuh atas file spreadsheet beserta riwayatnya.',
  },
]

export const CASE_STUDY = {
  title: 'Web HMTMK UNTIDAR',
  sector: 'Organisasi Kampus',
  summary:
    'Portal organisasi terpadu untuk HMTMK UNTIDAR yang menghubungkan profil himpunan, pendataan anggota, dan rekap kegiatan langsung ke Google Sheets tanpa biaya server bulanan.',
  highlights: [
    'Terintegrasi langsung dengan database Google Sheets pengurus',
    'Alur input dan pembaruan data melalui Google Apps Script',
    'Skema Beli Putus dengan biaya operasional server Rp 0/bulan',
  ],
}

export const TEAM_MEMBERS = [
  {
    name: 'Ruben Barichello P.S.',
    initials: 'RB',
    role: 'Tim Pengembang SheetApp Studio',
  },
  {
    name: 'Muhammad Hanif I.',
    initials: 'MH',
    role: 'Tim Pengembang SheetApp Studio',
  },
  {
    name: 'Najma Maghfirati T.',
    initials: 'NM',
    role: 'Tim Pengembang SheetApp Studio',
  },
  {
    name: 'Zumar Robbany',
    initials: 'ZR',
    role: 'Tim Pengembang SheetApp Studio',
  },
] as const
