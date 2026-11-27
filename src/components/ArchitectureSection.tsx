import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Code2, ExternalLink, Globe, Send, Table2, Users } from 'lucide-react'
import { ARCHITECTURE_STAGES, CASE_STUDY, TEAM_MEMBERS } from '../data/sheetapp'

const STAGE_ICONS = [Globe, Send, Code2, Table2] as const

export function ArchitectureSection() {
  const flowRef = useRef<HTMLDivElement | null>(null)
  const [flowVisible, setFlowVisible] = useState(false)
  const [activeStage, setActiveStage] = useState(0)

  useEffect(() => {
    const el = flowRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setFlowVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const currentStage = ARCHITECTURE_STAGES[activeStage]

  return (
    <section id="arsitektur" className="aurora-band border-y border-slate-200/80 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-slate-900">
            Arsitektur 100% Serverless & Portofolio Terpasang
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Tidak ada server VPS yang harus dirawat atau dibayar tiap bulan. Setiap aksi di browser
            mengalir langsung melalui Google Apps Script ke spreadsheet milik Anda sendiri.
          </p>
        </div>

        {/* 4-Stage Scroll-Revealed Architecture Pipeline */}
        <div ref={flowRef} className="mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ARCHITECTURE_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx]
              const isSelected = activeStage === idx
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  data-visible={flowVisible}
                  style={{ transitionDelay: flowVisible ? `${idx * 90}ms` : '0ms' }}
                  className={`reveal-step text-left relative rounded-2xl border p-5 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-emerald-500 bg-white shadow-md'
                      : 'border-slate-200/90 bg-white/80 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                      Tahap {stage.step}/4
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900">{stage.title}</h3>
                  <p className="mt-0.5 text-xs font-medium text-cyan-700">{stage.layer}</p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{stage.summary}</p>

                  {idx < ARCHITECTURE_STAGES.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block w-4 h-4 text-slate-400 absolute -right-3 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </button>
              )
            })}
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-sm text-slate-700">
              <span className="font-semibold text-slate-900">
                Tahap {currentStage.step} ({currentStage.title}):
              </span>{' '}
              {currentStage.detail}
            </div>
            <span className="font-mono text-xs text-slate-500 shrink-0">
              Input Web -&gt; Fetch JS -&gt; Apps Script -&gt; Sheets
            </span>
          </div>
        </div>

        {/* Case Study + Team Split */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <article className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-cyan-50 border border-cyan-200 px-3 py-1 text-xs font-semibold text-cyan-800">
                  Studi Kasus Portofolio: {CASE_STUDY.sector}
                </span>
                <span className="font-mono text-xs text-slate-500">Live Production</span>
              </div>
              <h3 className="mt-4 text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-slate-900">
                {CASE_STUDY.title}
              </h3>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">{CASE_STUDY.summary}</p>
              <ul className="mt-5 space-y-2.5">
                {CASE_STUDY.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-medium text-slate-700">
                Bagian dari 14 proyek aktif (8 Organisasi Kampus &amp; 6 Desa/BUMDes)
              </span>
              <a
                href="#order"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                <span>Konsultasikan Sistem Serupa</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 text-slate-900">
              <Users className="w-5 h-5 text-violet-600" aria-hidden="true" />
              <h3 className="text-xl font-bold">Tim Pengembang</h3>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Dikerjakan langsung oleh tim pengembang SheetApp Studio dari tahap arsitektur data
              hingga siap pakai.
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    {member.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{member.name}</p>
                    <p className="truncate text-xs text-slate-600">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
