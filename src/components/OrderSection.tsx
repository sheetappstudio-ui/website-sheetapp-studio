import { useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react'
import {
  PACKAGES,
  UI_STYLES,
  buildWhatsAppUrl,
  type PackageId,
  type UiStyleName,
} from '../data/sheetapp'

interface OrderSectionProps {
  selectedPackage: PackageId
  selectedStyle: UiStyleName
  onChangePackage: (pkg: PackageId) => void
  onChangeStyle: (style: UiStyleName) => void
}

interface OrderResult {
  ticketId: string
  mode: 'sheets' | 'fallback'
  message: string
}

function generateLocalTicketId(): string {
  const now = new Date()
  const yy = String(now.getFullYear()).slice(-2)
  const mm = String(now.getMonth() + 1).padStart(2, '0')
  const dd = String(now.getDate()).padStart(2, '0')
  const seq = String(Math.floor(100 + Math.random() * 900))
  return `SA-${yy}${mm}${dd}-${seq}`
}

export function OrderSection({
  selectedPackage,
  selectedStyle,
  onChangePackage,
  onChangeStyle,
}: OrderSectionProps) {
  const [clientName, setClientName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [needs, setNeeds] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<OrderResult | null>(null)

  const gasWebAppUrl = (import.meta.env.VITE_GAS_WEBAPP_URL as string | undefined)?.trim() ?? ''

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setResult(null)

    const trimmedName = clientName.trim()
    const trimmedWa = whatsapp.trim()
    const trimmedNeeds = needs.trim()

    if (!trimmedName || !trimmedWa || !trimmedNeeds) {
      setError('Mohon lengkapi nama klien/instansi, nomor WhatsApp, dan deskripsi kebutuhan.')
      return
    }

    const payload = {
      namaKlien: trimmedName,
      whatsapp: trimmedWa,
      paketLayanan: selectedPackage,
      gayaUi: selectedStyle,
      kebutuhanSistem: trimmedNeeds,
    }

    if (!gasWebAppUrl) {
      const localTicket = generateLocalTicketId()
      setResult({
        ticketId: localTicket,
        mode: 'fallback',
        message:
          'Endpoint VITE_GAS_WEBAPP_URL belum diatur di konfigurasi aplikasi. Gunakan ID tiket referensi di bawah untuk konfirmasi langsung ke WhatsApp SheetApp Studio.',
      })
      return
    }

    setSubmitting(true)
    try {
      // text/plain avoids CORS preflight OPTIONS rejected by Google Apps Script Web App
      const response = await fetch(gasWebAppUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const data = (await response.json()) as { status?: string; ticketId?: string; message?: string }
      if (data.status === 'error') {
        throw new Error(data.message || 'Gagal mencatat pesanan ke Google Sheets.')
      }

      setResult({
        ticketId: data.ticketId || generateLocalTicketId(),
        mode: 'sheets',
        message: 'Pesanan Anda telah tercatat langsung di Google Sheets kami.',
      })
    } catch {
      const fallbackTicket = generateLocalTicketId()
      setResult({
        ticketId: fallbackTicket,
        mode: 'fallback',
        message:
          'Pengiriman langsung ke server Apps Script gagal atau terblokir jaringan. Data tetap aman: silakan kirim ringkasan pesanan dan ID tiket berikut via WhatsApp.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const whatsAppSummaryUrl = buildWhatsAppUrl(
    [
      'Halo SheetApp Studio, saya ingin memesan / request live demo:',
      `Ticket ID: ${result?.ticketId ?? '-'}`,
      `Nama/Instansi: ${clientName || '-'}`,
      `WhatsApp: ${whatsapp || '-'}`,
      `Paket Layanan: ${selectedPackage}`,
      `Gaya UI: ${selectedStyle}`,
      `Kebutuhan: ${needs || '-'}`,
    ].join('\n')
  )

  return (
    <section id="order" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-slate-900">
            Pesan Aplikasi atau Request Live Demo
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Isi kebutuhan sistem Anda. Formulir ini terhubung langsung dengan skrip backend Google
            Apps Script kami untuk mencatat pesanan ke Google Sheets dan mengeluarkan Ticket ID
            resmi.
          </p>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">Ringkasan Skema Beli Putus</p>
            <p>
              Kisaran biaya pembuatan <span className="font-semibold tabular-nums">Rp 350.000 - Rp 1.500.000</span>{' '}
              (sekali bayar) dengan biaya hosting bulanan{' '}
              <span className="font-semibold text-emerald-700 tabular-nums">Rp 0</span>.
            </p>
            <p className="text-xs text-slate-500">
              Opsional domain profesional: .site (Rp 30.000) atau .net (Rp 80.000).
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="clientName" className="block text-sm font-semibold text-slate-800">
                  Nama Klien / Instansi
                </label>
                <input
                  id="clientName"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Contoh: BUMDes Maju Jaya / HMTMK"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="whatsapp" className="block text-sm font-semibold text-slate-800">
                  Nomor WhatsApp
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="Contoh: 0895338085595"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="packageSelect" className="block text-sm font-semibold text-slate-800">
                  Paket Layanan
                </label>
                <select
                  id="packageSelect"
                  value={selectedPackage}
                  onChange={(e) => onChangePackage(e.target.value as PackageId)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                >
                  {PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.id}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="styleSelect" className="block text-sm font-semibold text-slate-800">
                  Pilihan Gaya UI
                </label>
                <select
                  id="styleSelect"
                  value={selectedStyle}
                  onChange={(e) => onChangeStyle(e.target.value as UiStyleName)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                >
                  {UI_STYLES.map((style) => (
                    <option key={style.name} value={style.name}>
                      {style.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="needs" className="block text-sm font-semibold text-slate-800">
                Deskripsi Kebutuhan
              </label>
              <textarea
                id="needs"
                rows={4}
                required
                value={needs}
                onChange={(e) => setNeeds(e.target.value)}
                placeholder="Ceritakan alur data yang diinginkan, jumlah admin, serta apakah perlu add-on domain .site atau .net."
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
              >
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60 active:scale-[0.98] transition-transform cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Mengirim ke Google Sheets...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Kirim Pesanan &amp; Dapatkan Ticket ID</span>
                </>
              )}
            </button>
          </form>

          {result && (
            <div
              role="status"
              className={`mt-6 rounded-xl border p-4 ${
                result.mode === 'sheets'
                  ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950'
                  : 'border-amber-200 bg-amber-50/80 text-amber-950'
              }`}
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide opacity-80">
                    Ticket ID Pesanan
                  </p>
                  <p className="mt-0.5 font-mono text-lg font-bold tabular-nums">{result.ticketId}</p>
                  <p className="mt-1 text-sm">{result.message}</p>
                  <a
                    href={whatsAppSummaryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Konfirmasi via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
