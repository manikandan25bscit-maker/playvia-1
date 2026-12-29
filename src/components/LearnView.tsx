import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  Lightbulb,
  Scale,
  ShieldCheck,
  Sparkles,
  Vote,
} from 'lucide-react'
import { useProgress } from '../context/ProgressContext'
import { CIVIC_MODULES } from '../data/modules'

interface LearnViewProps {
  selectedModuleId: string | null
  onSelectModule: (id: string | null) => void
}

const ICON_MAP: Record<string, typeof BookOpen> = {
  FileText,
  Scale,
  Vote,
  Building2,
  ShieldCheck,
}

export function LearnView({ selectedModuleId, onSelectModule }: LearnViewProps) {
  const { state, completeModule } = useProgress()
  const [filterCat, setFilterCat] = useState<string>('All')
  const [activeStepIdx, setActiveStepIdx] = useState(0)
  const [checkAnswer, setCheckAnswer] = useState<number | null>(null)
  const [justAwarded, setJustAwarded] = useState(false)

  const categories = ['All', 'Government', 'Elections', 'Local Civics', 'Rights & Law']
  const selected = CIVIC_MODULES.find((m) => m.id === selectedModuleId) ?? null

  const openModule = (id: string) => {
    setActiveStepIdx(0)
    setCheckAnswer(null)
    setJustAwarded(false)
    onSelectModule(id)
  }

  if (selected) {
    const Icon = ICON_MAP[selected.icon] ?? BookOpen
    const isCompleted = state.completedModules.includes(selected.id)
    const step = selected.steps[activeStepIdx] ?? selected.steps[0]
    const isLastStep = activeStepIdx === selected.steps.length - 1

    const handleComplete = () => {
      const awarded = completeModule(selected.id, selected.xp)
      if (awarded) setJustAwarded(true)
    }

    return (
      <div className="space-y-6 animate-fade-in-up">
        <button
          type="button"
          onClick={() => onSelectModule(null)}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#14213D]/70 transition hover:text-[#D95D39] dark:text-slate-300"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All Civic Modules</span>
        </button>

        {/* Module Header */}
        <div className="rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm"
                style={{ backgroundColor: selected.accent }}
              >
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#14213D]/55 uppercase dark:text-slate-400">
                  <span>{selected.category}</span>
                  <span>·</span>
                  <span>{selected.difficulty}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {selected.duration}
                  </span>
                </div>
                <h1 className="font-display mt-0.5 text-2xl font-bold text-[#14213D] sm:text-3xl dark:text-white">
                  {selected.title}
                </h1>
              </div>
            </div>

            {isCompleted ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2A9D8F]/15 px-3.5 py-1.5 text-xs font-bold text-[#2A9D8F]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Completed</span>
              </span>
            ) : (
              <span className="rounded-full bg-[#E9C46A]/35 px-3.5 py-1.5 text-xs font-bold text-[#14213D] dark:text-[#E9C46A]">
                +{selected.xp} XP
              </span>
            )}
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#14213D]/75 sm:text-base dark:text-slate-300">
            {selected.subtitle}
          </p>

          {/* Stepper Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {selected.steps.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                onClick={() => setActiveStepIdx(idx)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  idx === activeStepIdx
                    ? 'bg-[#14213D] text-white dark:bg-[#D95D39]'
                    : idx < activeStepIdx
                      ? 'bg-[#2A9D8F]/15 text-[#2A9D8F]'
                      : 'bg-[#F7F5F0] text-[#14213D]/65 hover:bg-[#14213D]/10 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
        </div>

        {/* Active Lesson Step + Sidebar */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm sm:p-7 lg:col-span-8 dark:border-white/10 dark:bg-slate-900">
            <div className="text-xs font-bold tracking-[0.14em] text-[#D95D39] uppercase">
              Lesson Step {activeStepIdx + 1} of {selected.steps.length}
            </div>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#14213D] dark:text-white">
              {step.title}
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#2A9D8F]">{step.summary}</p>
            <p className="mt-4 text-sm leading-7 text-[#14213D]/85 sm:text-base dark:text-slate-200">
              {step.detail}
            </p>

            <div className="mt-5 rounded-2xl border border-[#14213D]/10 bg-[#F7F5F0] p-4 dark:border-white/10 dark:bg-slate-800/80">
              <div className="text-[11px] font-bold tracking-wider text-[#14213D]/60 uppercase dark:text-slate-400">
                Real-World Example
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#14213D]/85 dark:text-slate-200">
                {step.example}
              </p>
            </div>

            {step.tip && (
              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#E9C46A]/60 bg-[#E9C46A]/20 p-4 text-sm text-[#14213D] dark:border-[#E9C46A]/30 dark:bg-[#E9C46A]/10 dark:text-[#F4E3B2]">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#B97A00] dark:text-[#E9C46A]" />
                <span>
                  <strong>Civic Tip:</strong> {step.tip}
                </span>
              </div>
            )}

            {/* Step Navigation */}
            <div className="mt-7 flex items-center justify-between border-t border-[#14213D]/10 pt-5 dark:border-white/10">
              <button
                type="button"
                disabled={activeStepIdx === 0}
                onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#14213D]/15 px-4 py-2 text-xs font-bold text-[#14213D] transition hover:bg-[#14213D]/5 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </button>

              {isLastStep ? (
                <button
                  type="button"
                  onClick={handleComplete}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#2A9D8F] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#218175]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{isCompleted ? 'Module Completed' : `Complete Module (+${selected.xp} XP)`}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveStepIdx((i) => Math.min(selected.steps.length - 1, i + 1))}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#14213D] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#D95D39] dark:bg-[#D95D39] dark:hover:bg-[#B94828]"
                >
                  <span>Next Step</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {justAwarded && (
              <div className="mt-4 rounded-2xl border border-[#2A9D8F]/40 bg-[#2A9D8F]/10 p-3.5 text-sm font-semibold text-[#1B6B61] dark:text-[#7CE0D3]">
                Awesome work! You earned +{selected.xp} XP and mastered “{selected.title}”.
              </div>
            )}
          </div>

          {/* Right Sidebar: Quick Check + Takeaways */}
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-3xl border border-[#14213D]/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900">
              <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#2A9D8F] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Quick Check</span>
              </div>
              <p className="mt-2.5 text-sm font-bold leading-snug text-[#14213D] dark:text-white">
                {selected.quickCheck.question}
              </p>
              <div className="mt-3 space-y-2">
                {selected.quickCheck.options.map((opt, idx) => {
                  const picked = checkAnswer === idx
                  const correct = idx === selected.quickCheck.correctIndex
                  let cls =
                    'border-[#14213D]/12 bg-[#F7F5F0]/70 text-[#14213D] hover:border-[#2A9D8F] dark:border-white/10 dark:bg-slate-800 dark:text-slate-200'
                  if (checkAnswer !== null) {
                    if (correct) {
                      cls = 'border-[#2A9D8F] bg-[#2A9D8F]/15 text-[#14213D] dark:text-white'
                    } else if (picked) {
                      cls = 'border-red-400 bg-red-50 text-red-900 dark:bg-red-500/15 dark:text-red-200'
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setCheckAnswer(idx)}
                      className={`w-full cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${cls}`}
                    >
                      {opt}
                    </button>
                  )
                })}
              </div>
              {checkAnswer !== null && (
                <p className="mt-3 text-xs leading-relaxed text-[#14213D]/70 dark:text-slate-300">
                  {selected.quickCheck.explanation}
                </p>
              )}
            </div>

            <div className="rounded-3xl border border-[#14213D]/10 bg-[#14213D] p-5 text-white shadow-sm dark:border-white/10 dark:bg-slate-800">
              <div className="text-xs font-bold tracking-wider text-[#E9C46A] uppercase">
                Did You Know?
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/85">{selected.didYouKnow}</p>
            </div>

            <div className="rounded-3xl border border-[#14213D]/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900">
              <div className="text-xs font-bold tracking-wider text-[#14213D]/55 uppercase dark:text-slate-400">
                Key Takeaways
              </div>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#14213D]/80 dark:text-slate-300">
                {selected.keyTakeaways.map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2A9D8F]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const filtered =
    filterCat === 'All'
      ? CIVIC_MODULES
      : CIVIC_MODULES.filter((m) => m.category === filterCat)

  const progressPct = Math.round((state.completedModules.length / CIVIC_MODULES.length) * 100)

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-[#D95D39] uppercase">
            Learning Path
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold text-[#14213D] dark:text-white">
            Interactive Civic Modules
          </h1>
          <p className="mt-1.5 text-sm text-[#14213D]/70 dark:text-slate-400">
            Bite-sized, visual lessons designed to make public systems crystal clear.
          </p>
        </div>

        <div className="w-full max-w-xs rounded-2xl border border-[#14213D]/10 bg-white p-3.5 shadow-xs dark:border-white/10 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#14213D]/65 dark:text-slate-400">Path Completion</span>
            <span className="text-[#2A9D8F]">{progressPct}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#14213D]/10 dark:bg-white/10">
            <div
              className="h-full rounded-full bg-[#2A9D8F] transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCat(cat)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
              filterCat === cat
                ? 'bg-[#14213D] text-white dark:bg-[#D95D39]'
                : 'border border-[#14213D]/12 bg-white text-[#14213D]/75 hover:border-[#14213D]/30 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((mod) => {
          const Icon = ICON_MAP[mod.icon] ?? BookOpen
          const done = state.completedModules.includes(mod.id)
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => openModule(mod.id)}
              className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-[#14213D]/10 bg-white p-6 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#14213D]/25 hover:shadow-md dark:border-white/10 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-xs"
                    style={{ backgroundColor: mod.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  {done ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#2A9D8F]/15 px-2.5 py-1 text-[11px] font-bold text-[#2A9D8F]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Completed
                    </span>
                  ) : (
                    <span className="rounded-full bg-[#F7F5F0] px-2.5 py-1 text-[11px] font-bold text-[#14213D]/70 dark:bg-slate-800 dark:text-slate-300">
                      +{mod.xp} XP
                    </span>
                  )}
                </div>

                <div className="mt-4 text-[11px] font-bold tracking-wider text-[#14213D]/50 uppercase dark:text-slate-400">
                  {mod.category} · {mod.difficulty}
                </div>
                <h2 className="font-display mt-1 text-xl font-bold text-[#14213D] group-hover:text-[#D95D39] dark:text-white dark:group-hover:text-[#E9C46A]">
                  {mod.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#14213D]/70 dark:text-slate-400">
                  {mod.subtitle}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#14213D]/8 pt-3.5 text-xs font-semibold dark:border-white/10">
                <span className="inline-flex items-center gap-1 text-[#14213D]/55 dark:text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  {mod.duration} · {mod.steps.length} steps
                </span>
                <span className="font-bold text-[#D95D39] dark:text-[#E9C46A]">
                  {done ? 'Review →' : 'Start →'}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
