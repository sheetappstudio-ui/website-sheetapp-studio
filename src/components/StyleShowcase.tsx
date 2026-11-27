import { useState } from 'react'
import { ArrowRight, Check, Layers } from 'lucide-react'
import { UI_STYLES, type UiStyleName, type UiStyleSpec } from '../data/sheetapp'

interface StyleShowcaseProps {
  selectedStyle: UiStyleName
  onSelectForOrder: (style: UiStyleName) => void
}

function StylePreviewCard({
  spec,
  rowStates,
  onToggleRow,
}: {
  spec: UiStyleSpec
  rowStates: Record<number, boolean>
  onToggleRow: (index: number) => void
}) {
  const stylesByTheme: Record<
    UiStyleName,
    {
      frame: string
      header: string
      badge: string
      metric: string
      row: string
      button: string
    }
  > = {
    'Liquid Glass': {
      frame:
        'rounded-2xl border border-white/70 bg-gradient-to-br from-emerald-50/90 via-cyan-50/85 to-violet-100/80 p-5 shadow-lg backdrop-blur-xl text-slate-900',
      header: 'border-b border-slate-900/10 pb-3',
      badge: 'rounded-full bg-white/70 px-2.5 py-0.5 text-xs font-medium text-slate-700 border border-white',
      metric: 'text-2xl font-bold tracking-tight text-slate-900',
      row: 'rounded-xl bg-white/65 border border-white/80 px-3.5 py-2.5 backdrop-blur-md',
      button: 'rounded-lg bg-slate-900/90 text-white px-2.5 py-1 text-xs font-medium',
    },
    'Material You': {
      frame: 'rounded-[28px] bg-[#EEF6F2] border border-[#D4E7DD] p-5 text-[#14241D] shadow-sm',
      header: 'pb-3',
      badge: 'rounded-full bg-[#C6EBD8] px-3 py-1 text-xs font-semibold text-[#0B3B24]',
      metric: 'text-2xl font-bold text-[#0F2F20]',
      row: 'rounded-2xl bg-[#FCFEFD] px-4 py-3 border border-[#DCEAE2]',
      button: 'rounded-full bg-[#1B6E47] text-white px-3 py-1 text-xs font-medium',
    },
    Terminal: {
      frame:
        'rounded-lg bg-[#0D1117] border border-emerald-500/40 p-5 text-emerald-300 font-mono shadow-md',
      header: 'border-b border-emerald-500/25 pb-3',
      badge: 'rounded bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-300 border border-emerald-500/30',
      metric: 'text-xl font-semibold text-emerald-400',
      row: 'rounded border border-emerald-500/20 bg-[#131922] px-3 py-2 text-xs',
      button: 'rounded border border-emerald-400/50 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-200',
    },
    'Hand-drawn': {
      frame:
        'rounded-[18px_24px_20px_22px] bg-[#FFFDF7] border-2 border-slate-800 p-5 text-slate-900 shadow-[4px_4px_0px_#1e293b]',
      header: 'border-b-2 border-dashed border-slate-400 pb-3',
      badge: 'rounded-md border border-slate-800 bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-slate-900',
      metric: 'text-2xl font-bold text-slate-900',
      row: 'rounded-[10px_14px_12px_10px] border-2 border-slate-800 bg-white px-3.5 py-2.5',
      button: 'rounded-md border-2 border-slate-800 bg-emerald-200 px-2.5 py-1 text-xs font-bold text-slate-900',
    },
    'Y2K Chrome': {
      frame:
        'rounded-xl border-2 border-slate-400 bg-gradient-to-b from-slate-100 via-slate-200 to-slate-300 p-5 text-slate-900 shadow-[inset_0_2px_0_#ffffff,0_8px_20px_rgba(15,23,42,0.12)]',
      header: 'border-b border-slate-400 pb-3',
      badge:
        'rounded-full border border-cyan-600 bg-gradient-to-b from-cyan-300 to-cyan-500 px-2.5 py-0.5 text-[11px] font-bold text-slate-950',
      metric: 'text-2xl font-extrabold tracking-tight text-slate-900',
      row: 'rounded-lg border border-slate-400 bg-gradient-to-b from-white to-slate-100 px-3.5 py-2.5 shadow-[inset_0_1px_0_#fff]',
      button:
        'rounded-full border border-slate-500 bg-gradient-to-b from-white to-slate-300 px-3 py-1 text-xs font-bold text-slate-900',
    },
    Bauhaus: {
      frame: 'rounded-none border-[3px] border-slate-950 bg-[#FBF9F5] p-5 text-slate-950',
      header: 'border-b-[3px] border-slate-950 pb-3',
      badge: 'rounded-none bg-[#E11D48] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white',
      metric: 'text-2xl font-extrabold tracking-tight text-slate-950',
      row: 'rounded-none border-2 border-slate-950 bg-white px-3.5 py-2.5',
      button: 'rounded-none bg-[#2563EB] px-3 py-1 text-xs font-bold uppercase text-white',
    },
    'Pixel Art': {
      frame:
        'rounded-none border-4 border-slate-900 bg-[#E0F2FE] p-5 font-mono text-slate-950 shadow-[6px_6px_0_#0f172a]',
      header: 'border-b-4 border-slate-900 pb-3',
      badge: 'rounded-none border-2 border-slate-900 bg-[#FACC15] px-2 py-0.5 text-[11px] font-bold text-slate-950',
      metric: 'text-xl font-bold tracking-tight text-slate-950',
      row: 'rounded-none border-2 border-slate-900 bg-white px-3 py-2 text-xs',
      button: 'rounded-none border-2 border-slate-900 bg-[#10B981] px-2.5 py-1 text-xs font-bold text-slate-950',
    },
    'Aurora Gradient': {
      frame:
        'rounded-2xl border border-slate-200/90 bg-white p-5 text-slate-900 shadow-sm aurora-mesh',
      header: 'border-b border-slate-200/80 pb-3',
      badge: 'rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-800',
      metric: 'text-2xl font-bold text-slate-900',
      row: 'rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5',
      button: 'rounded-lg bg-emerald-700 px-3 py-1 text-xs font-semibold text-white',
    },
    Vaporwave: {
      frame:
        'rounded-xl border border-fuchsia-400/50 bg-gradient-to-br from-[#1E1038] via-[#2B124C] to-[#112A46] p-5 text-fuchsia-50 shadow-lg',
      header: 'border-b border-fuchsia-400/30 pb-3',
      badge: 'rounded-sm bg-cyan-400/20 border border-cyan-300/60 px-2.5 py-0.5 text-xs font-semibold text-cyan-200',
      metric: 'text-2xl font-bold tracking-wide text-cyan-300',
      row: 'rounded-lg border border-fuchsia-400/25 bg-white/5 px-3.5 py-2.5',
      button: 'rounded bg-fuchsia-500 px-3 py-1 text-xs font-semibold text-white',
    },
    Manga: {
      frame:
        'rounded-none border-[3px] border-slate-950 bg-white p-5 text-slate-950 shadow-[5px_5px_0_#020617]',
      header: 'border-b-[3px] border-slate-950 pb-3',
      badge: 'rounded-none border-2 border-slate-950 bg-slate-950 px-2.5 py-0.5 text-xs font-extrabold uppercase text-white',
      metric: 'text-2xl font-black uppercase tracking-tight text-slate-950',
      row: 'rounded-none border-2 border-slate-950 bg-slate-50 px-3.5 py-2.5',
      button: 'rounded-none border-2 border-slate-950 bg-white px-2.5 py-1 text-xs font-black uppercase text-slate-950',
    },
  }

  const theme = stylesByTheme[spec.name]

  return (
    <div className={`${theme.frame} transition-opacity duration-200`}>
      <div className={`flex flex-wrap items-center justify-between gap-2 ${theme.header}`}>
        <div>
          <p className="text-xs opacity-75">{spec.category} UI Preview</p>
          <h4 className="text-base font-bold leading-snug">{spec.sampleTitle}</h4>
        </div>
        <span className={theme.badge}>{spec.name}</span>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <span className="text-xs opacity-75">Snapshot Data Sheets</span>
        <span className={`${theme.metric} tabular-nums`}>{spec.sampleMetric}</span>
      </div>

      <div className="mt-3 space-y-2">
        {spec.sampleRows.map((row, idx) => {
          const checked = Boolean(rowStates[idx])
          return (
            <div key={row.label} className={`flex items-center justify-between gap-2 ${theme.row}`}>
              <div className="min-w-0">
                <p className="truncate font-semibold text-sm">{row.label}</p>
                <p className="text-xs opacity-75 tabular-nums">{row.value}</p>
              </div>
              <button
                type="button"
                onClick={() => onToggleRow(idx)}
                className={`${theme.button} shrink-0 cursor-pointer transition-transform active:scale-[0.97]`}
              >
                {checked ? 'Terverifikasi' : row.status}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function StyleShowcase({ selectedStyle, onSelectForOrder }: StyleShowcaseProps) {
  const [activeStyle, setActiveStyle] = useState<UiStyleName>(selectedStyle)
  const [rowStates, setRowStates] = useState<Record<number, boolean>>({})

  const currentSpec = UI_STYLES.find((s) => s.name === activeStyle) ?? UI_STYLES[7]

  const handleStylePick = (name: UiStyleName) => {
    setActiveStyle(name)
    setRowStates({})
  }

  const toggleRow = (index: number) => {
    setRowStates((prev) => ({ ...prev, [index]: !prev[index] }))
  }

  return (
    <section id="styles" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="max-w-2xl">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-slate-900">
          10 Gaya UI Siap Pilih untuk Aplikasi Anda
        </h2>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Database Google Sheets tetap sama di belakang layar, sementara tampilan web dapat disesuaikan
          dengan karakter instansi atau target pengguna Anda. Klik salah satu gaya untuk membandingkan
          komponen interaktifnya.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div
          role="tablist"
          aria-label="Pilihan 10 Gaya UI SheetApp Studio"
          className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5"
        >
          {UI_STYLES.map((style) => {
            const isActive = style.name === activeStyle
            return (
              <button
                key={style.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleStylePick(style.name)}
                className={`text-left rounded-xl px-3.5 py-3 border transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'border-emerald-500 bg-emerald-50/70 text-slate-900 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold truncate">{style.name}</span>
                  {isActive && <Check className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />}
                </div>
                <span className="mt-0.5 block text-xs text-slate-500">{style.category}</span>
              </button>
            )
          })}
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pratinjau Komponen Mini</span>
              </div>
              <h3 className="mt-1 text-xl font-bold text-slate-900">{currentSpec.name}</h3>
              <p className="mt-1 text-sm text-slate-600 max-w-xl">{currentSpec.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => onSelectForOrder(currentSpec.name)}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 active:scale-[0.98] transition-transform cursor-pointer"
            >
              <span>Gunakan Gaya Ini</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <StylePreviewCard
            spec={currentSpec}
            rowStates={rowStates}
            onToggleRow={toggleRow}
          />

          <ul className="mt-4 flex flex-wrap gap-2">
            {currentSpec.traits.map((trait) => (
              <li
                key={trait}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
              >
                {trait}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
