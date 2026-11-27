import { useState } from 'react'
import {
  ArrowRight,
  Check,
  Database,
  Globe,
  Mail,
  MessageCircle,
  Play,
  ShieldCheck,
} from 'lucide-react'
import { ArchitectureSection } from './components/ArchitectureSection'
import { OrderSection } from './components/OrderSection'
import { StyleShowcase } from './components/StyleShowcase'
import {
  DOMAIN_ADDONS,
  PACKAGES,
  REAL_STATS,
  STUDIO_CONTACT,
  buildWhatsAppUrl,
  type PackageId,
  type UiStyleName,
} from './data/sheetapp'

const CURRENT_YEAR = new Date().getFullYear()

export function App() {
  const [selectedPackage, setSelectedPackage] = useState<PackageId>('SheetApp Finance')
  const [selectedStyle, setSelectedStyle] = useState<UiStyleName>('Aurora Gradient')

  const scrollToOrder = () => {
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleChoosePackage = (pkgId: PackageId) => {
    setSelectedPackage(pkgId)
    scrollToOrder()
  }

  const handleChooseStyle = (styleName: UiStyleName) => {
    setSelectedStyle(styleName)
    scrollToOrder()
  }

  const directWaUrl = buildWhatsAppUrl(
    'Halo SheetApp Studio, saya tertarik konsultasi pembuatan aplikasi web serverless berbasis Google Sheets.'
  )

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Sticky Minimal Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 min-w-0">
            <img
              src="/logo-sheetapp.jpeg"
              alt="Logo SheetApp Studio"
              className="h-9 w-auto object-contain mix-blend-multiply shrink-0"
            />
            <div className="min-w-0">
              <span className="block font-display text-base font-bold tracking-tight text-slate-900 truncate">
                {STUDIO_CONTACT.brand}
              </span>
              <span className="hidden sm:block text-xs text-slate-500">
                {STUDIO_CONTACT.tagline}
              </span>
            </div>
          </a>

          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#paket" className="hover:text-slate-900 transition-colors">
              Paket Layanan
            </a>
            <a href="#styles" className="hover:text-slate-900 transition-colors">
              10 Gaya UI
            </a>
            <a href="#arsitektur" className="hover:text-slate-900 transition-colors">
              Arsitektur &amp; Tim
            </a>
            <a href="#order" className="hover:text-slate-900 transition-colors">
              Pesan Demo
            </a>
          </nav>

          <a
            href={directWaUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] transition-transform shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Chat WhatsApp</span>
          </a>
        </div>
      </header>

      <main>
        {/* 1. Aurora Hero Section */}
        <section className="aurora-mesh border-b border-slate-200/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/85 px-3.5 py-2 shadow-xs">
                  <img
                    src="/logo-sheetapp.jpeg"
                    alt="SheetApp Studio"
                    className="h-8 w-auto object-contain mix-blend-multiply"
                  />
                  <span className="text-xs font-semibold text-slate-700">
                    {STUDIO_CONTACT.tagline}
                  </span>
                </div>

                <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.05] text-slate-950">
                  Aplikasi Web Kustom dari Google Sheets, Beli Putus Tanpa Biaya Server.
                </h1>

                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  100% serverless berbasis Google Sheets dan Google Apps Script. Cukup sekali bayar
                  untuk sistem keuangan, inventaris, atau portal instansi yang cepat, rapi, dan
                  langsung jadi milik Anda.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 active:scale-[0.98] transition-transform"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Konsultasi WhatsApp ({STUDIO_CONTACT.whatsappDisplay})</span>
                  </a>
                  <a
                    href="#order"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 active:scale-[0.98] transition-transform"
                  >
                    <span>Request Live Demo</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                {/* Real Production Stats */}
                <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-200/80">
                  {REAL_STATS.map((stat) => (
                    <div key={stat.label} className="rounded-xl bg-white/80 border border-slate-200/80 px-4 py-3.5">
                      <dt className="text-xs font-medium text-slate-600">{stat.label}</dt>
                      <dd className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums">
                        {stat.value}
                      </dd>
                      <p className="mt-0.5 text-xs text-slate-600">{stat.breakdown}</p>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Demo Video Stage */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-3 sm:p-4 shadow-xl shadow-slate-900/5">
                  <div className="flex items-center justify-between px-2 pb-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <Play className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Demo Alur Kerja SheetApp Studio</span>
                    </div>
                    <span className="font-mono text-[11px] text-slate-500">demo-sheetapp.mp4</span>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
                    <video
                      src="/demo-sheetapp.mp4#t=0.1"
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full aspect-video object-cover"
                    >
                      Browser Anda belum mendukung pemutar video HTML5.
                    </video>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5 text-cyan-600" aria-hidden="true" />
                      Sinkron real-time ke Google Sheets
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      Sistem Beli Putus (Sekali Bayar)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Katalog 3 Paket Layanan Beli Putus */}
        <section id="paket" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-slate-900">
                3 Paket Layanan Beli Putus
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Harga pembuatan mulai <span className="font-semibold text-slate-900 tabular-nums">Rp 350.000 - Rp 1.500.000</span>{' '}
                (sekali bayar sesuai kompleksitas alur) tanpa biaya langganan bulanan.
              </p>
            </div>
            <span className="inline-flex items-center self-start rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
              Kepemilikan penuh atas web &amp; spreadsheet
            </span>
          </div>

          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    {pkg.idealFor}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-bold text-slate-900">{pkg.id}</h3>
                  <p className="mt-1 text-sm font-medium text-slate-600">{pkg.subtitle}</p>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{pkg.description}</p>
                  <ul className="mt-4 space-y-2">
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                        <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 flex flex-col lg:items-end justify-between gap-4">
                  <div className="lg:text-right">
                    <span className="block text-xs text-slate-500">Beli Putus (Sekali Bayar)</span>
                    <span className="font-display text-lg font-bold text-slate-900 tabular-nums">
                      {pkg.priceRange}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleChoosePackage(pkg.id)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-900 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 active:scale-[0.98] transition-transform cursor-pointer"
                  >
                    <span>Pilih {pkg.id}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Domain Add-on Bar */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-cyan-700 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Add-on Domain Profesional (Opsional)
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">
                  Ingin alamat web lebih ringkas untuk publik? Tersedia pilihan ekstensi domain tambahan.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {DOMAIN_ADDONS.map((addon) => (
                <div
                  key={addon.ext}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 flex items-center gap-3"
                >
                  <span className="font-mono text-sm font-bold text-slate-900">{addon.ext}</span>
                  <span className="text-sm font-semibold text-emerald-700 tabular-nums">
                    {addon.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Interactive UI Style Showcase */}
        <StyleShowcase selectedStyle={selectedStyle} onSelectForOrder={handleChooseStyle} />

        {/* 4. Arsitektur Serverless & Portofolio + Tim */}
        <ArchitectureSection />

        {/* 5. Formulir Pemesanan & Request Live Demo */}
        <OrderSection
          selectedPackage={selectedPackage}
          selectedStyle={selectedStyle}
          onChangePackage={setSelectedPackage}
          onChangeStyle={setSelectedStyle}
        />
      </main>

      {/* Official Footer */}
      <footer className="border-t border-slate-200 bg-slate-50/70 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/logo-sheetapp.jpeg"
                alt="Logo SheetApp Studio"
                className="h-10 w-auto object-contain mix-blend-multiply"
              />
              <div>
                <p className="font-display text-base font-bold text-slate-900">
                  {STUDIO_CONTACT.brand}
                </p>
                <p className="text-xs text-slate-600">{STUDIO_CONTACT.tagline}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600 max-w-sm">
              Jasa pembuatan aplikasi web kustom 100% serverless berbasis Google Sheets &amp; Google
              Apps Script dengan skema Beli Putus.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="font-semibold text-slate-900">WhatsApp Resmi</p>
              <a
                href={directWaUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1.5 inline-flex items-center gap-1.5 text-slate-600 hover:text-emerald-700 tabular-nums"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{STUDIO_CONTACT.whatsappDisplay}</span>
              </a>
            </div>

            <div>
              <p className="font-semibold text-slate-900">Email</p>
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="mt-1.5 inline-flex items-center gap-1.5 text-slate-600 hover:text-emerald-700 break-all"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{STUDIO_CONTACT.email}</span>
              </a>
            </div>

            <div>
              <p className="font-semibold text-slate-900">Instagram &amp; TikTok</p>
              <p className="mt-1.5 text-slate-600 font-medium">{STUDIO_CONTACT.socialHandle}</p>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <p>&copy; {CURRENT_YEAR} {STUDIO_CONTACT.brand}. Data to Design. Serverless.</p>
          <p>Google Sheets + Google Apps Script Architecture</p>
        </div>
      </footer>
    </div>
  )
}

export default App
