import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Scale,
  Sliders,
  Sparkles,
  Users,
} from 'lucide-react'
import { useProgress } from '../context/ProgressContext'
import { CIVIC_SCENARIOS } from '../data/scenarios'
import type { CivicScenario, ScenarioChoice } from '../types'

interface ScenariosViewProps {
  selectedScenarioId: string | null
  onSelectScenario: (id: string | null) => void
}

function MeterBar({ label, value, color }: { label: string; value: number; color: string }) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)))
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs font-bold">
        <span className="text-[#14213D]/75 dark:text-slate-300">{label}</span>
        <span style={{ color }}>{clamped}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#14213D]/10 dark:bg-white/10">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${clamped}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}

function BudgetSimulator({ scenario, onBack }: { scenario: CivicScenario; onBack: () => void }) {
  const { state, completeScenario } = useProgress()
  const items = useMemo(() => scenario.budgetItems ?? [], [scenario.budgetItems])
  const totalBudget = scenario.totalBudget ?? 100

  const [allocations, setAllocations] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {}
    items.forEach((it) => {
      init[it.id] = it.recommended
    })
    return init
  })
  const [submitted, setSubmitted] = useState(false)

  const spent = useMemo(
    () => Object.values(allocations).reduce((sum, v) => sum + v, 0),
    [allocations],
  )
  const remaining = totalBudget - spent

  const metrics = useMemo(() => {
    let trust = 35
    let equity = 35
    let fiscal = 85
    items.forEach((it) => {
      const val = allocations[it.id] ?? 0
      const delta = val - it.recommended
      trust += val * 0.52 * it.trustWeight + (delta < -5 ? delta * 0.8 : 0)
      equity += val * 0.5 * it.equityWeight + (delta < -5 ? delta * 0.9 : 0)
      if (delta > 5) fiscal -= delta * 0.7 * it.fiscalPenalty
    })
    if (remaining < 0) fiscal += remaining * 3.2
    if (remaining > 0) fiscal += Math.min(10, remaining * 0.4)
    return {
      trust: Math.max(10, Math.min(99, Math.round(trust))),
      equity: Math.max(10, Math.min(99, Math.round(equity))),
      fiscal: Math.max(5, Math.min(99, Math.round(fiscal))),
    }
  }, [allocations, items, remaining])

  const average = Math.round((metrics.trust + metrics.equity + metrics.fiscal) / 3)
  const verdict =
    remaining < 0
      ? 'Over budget — trim at least one department to balance the books.'
      : average >= 80
        ? 'Outstanding Balance! Your budget earned broad trust and fiscal credibility.'
        : average >= 65
          ? 'Solid Governance! Some groups want more investment, yet your city stays stable.'
          : 'Tough Trade-offs! Several key priorities are underfunded — consider rebalancing.'

  const handleSubmit = () => {
    setSubmitted(true)
    completeScenario(scenario.id, scenario.xp)
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#14213D]/70 hover:text-[#D95D39] dark:text-slate-300"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All Scenarios</span>
      </button>

      <div className="rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm sm:p-7 dark:border-white/10 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="rounded-full bg-[#2A9D8F]/15 px-3 py-1 text-xs font-bold text-[#2A9D8F]">
              {scenario.role}
            </span>
            <h1 className="font-display mt-2 text-2xl font-bold text-[#14213D] sm:text-3xl dark:text-white">
              {scenario.title}
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-[#14213D]/70 dark:text-slate-400">
              {scenario.description}
            </p>
          </div>
          <div
            className={`rounded-2xl border px-4 py-3 text-right ${
              remaining < 0
                ? 'border-red-300 bg-red-50 text-red-700 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-300'
                : 'border-[#14213D]/12 bg-[#F7F5F0] text-[#14213D] dark:border-white/10 dark:bg-slate-800 dark:text-white'
            }`}
          >
            <div className="text-[11px] font-bold tracking-wider uppercase opacity-70">
              {remaining < 0 ? 'Over Budget' : 'Remaining'}
            </div>
            <div className="font-display text-2xl font-bold">${remaining}M</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Sliders */}
        <div className="space-y-4 rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm lg:col-span-7 dark:border-white/10 dark:bg-slate-900">
          {items.map((it) => {
            const val = allocations[it.id] ?? 0
            return (
              <div
                key={it.id}
                className="rounded-2xl border border-[#14213D]/8 bg-[#F7F5F0]/65 p-4 dark:border-white/10 dark:bg-slate-800/60"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold tracking-wider text-[#D95D39] uppercase">
                      {it.category}
                    </span>
                    <div className="font-bold text-[#14213D] dark:text-white">{it.name}</div>
                    <p className="mt-0.5 text-xs text-[#14213D]/65 dark:text-slate-400">
                      {it.description}
                    </p>
                  </div>
                  <div className="font-display shrink-0 text-xl font-bold text-[#14213D] dark:text-white">
                    ${val}M
                  </div>
                </div>
                <input
                  type="range"
                  min={it.min}
                  max={it.max}
                  step={it.step}
                  value={val}
                  onChange={(e) => {
                    setSubmitted(false)
                    setAllocations((prev) => ({ ...prev, [it.id]: Number(e.target.value) }))
                  }}
                  className="mt-3 h-2 w-full cursor-pointer accent-[#D95D39]"
                />
                <div className="mt-1 flex justify-between text-[10px] font-semibold text-[#14213D]/45 dark:text-slate-500">
                  <span>${it.min}M</span>
                  <span>Baseline: ${it.recommended}M</span>
                  <span>${it.max}M</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Live Civic Impact Panel */}
        <div className="space-y-5 lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#2A9D8F] uppercase">
              <Sliders className="h-3.5 w-3.5" />
              <span>Live Civic Meters</span>
            </div>
            <h2 className="font-display mt-1 text-xl font-bold text-[#14213D] dark:text-white">
              Projected City Outcome
            </h2>

            <div className="mt-5 space-y-4">
              <MeterBar label="Public Trust" value={metrics.trust} color="#2A9D8F" />
              <MeterBar label="Social Equity" value={metrics.equity} color="#D95D39" />
              <MeterBar label="Fiscal Health" value={metrics.fiscal} color="#14213D" />
            </div>

            <div className="mt-5 rounded-2xl border border-[#14213D]/10 bg-[#F7F5F0] p-4 text-xs leading-relaxed text-[#14213D]/80 dark:border-white/10 dark:bg-slate-800 dark:text-slate-300">
              {verdict}
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={remaining < 0}
                onClick={handleSubmit}
                className="flex-1 cursor-pointer rounded-full bg-[#14213D] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#D95D39] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#D95D39] dark:hover:bg-[#B94828]"
              >
                {submitted
                  ? 'Budget Adopted!'
                  : remaining < 0
                    ? 'Balance Budget First'
                    : `Adopt Budget (+${state.completedScenarios.includes(scenario.id) ? Math.round(scenario.xp * 0.25) : scenario.xp} XP)`}
              </button>
              <button
                type="button"
                onClick={() => {
                  const reset: Record<string, number> = {}
                  items.forEach((it) => {
                    reset[it.id] = it.recommended
                  })
                  setAllocations(reset)
                  setSubmitted(false)
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#14213D]/15 px-3.5 py-2 text-xs font-bold text-[#14213D] hover:bg-[#14213D]/5 dark:border-white/15 dark:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {submitted && (
              <div className="mt-4 rounded-2xl border border-[#2A9D8F]/40 bg-[#2A9D8F]/10 p-3.5 text-xs font-semibold text-[#1B6B61] dark:text-[#7CE0D3]">
                Budget adopted with a {average}% civic balance score! Real city budgets always
                involve choosing which needs get funded first.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function BranchingSimulator({ scenario, onBack }: { scenario: CivicScenario; onBack: () => void }) {
  const { completeScenario } = useProgress()
  const rounds = scenario.rounds ?? []
  const [roundIdx, setRoundIdx] = useState(0)
  const [selectedChoice, setSelectedChoice] = useState<ScenarioChoice | null>(null)
  const [scores, setScores] = useState({ trust: 50, equity: 50, fiscal: 50 })
  const [history, setHistory] = useState<{ prompt: string; choice: ScenarioChoice }[]>([])
  const [finished, setFinished] = useState(false)

  const currentRound = rounds[roundIdx]

  const pickChoice = (choice: ScenarioChoice) => {
    if (selectedChoice) return
    setSelectedChoice(choice)
    setScores((prev) => ({
      trust: Math.max(0, Math.min(100, prev.trust + choice.impact.trust)),
      equity: Math.max(0, Math.min(100, prev.equity + choice.impact.equity)),
      fiscal: Math.max(0, Math.min(100, prev.fiscal + choice.impact.fiscal)),
    }))
    setHistory((prev) => [...prev, { prompt: currentRound.prompt, choice }])
  }

  const handleNext = () => {
    if (roundIdx + 1 >= rounds.length) {
      setFinished(true)
      completeScenario(scenario.id, scenario.xp)
    } else {
      setRoundIdx((i) => i + 1)
      setSelectedChoice(null)
    }
  }

  const restart = () => {
    setRoundIdx(0)
    setSelectedChoice(null)
    setScores({ trust: 50, equity: 50, fiscal: 50 })
    setHistory([])
    setFinished(false)
  }

  const avg = Math.round((scores.trust + scores.equity + scores.fiscal) / 3)

  return (
    <div className="space-y-6 animate-fade-in-up">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#14213D]/70 hover:text-[#D95D39] dark:text-slate-300"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All Scenarios</span>
      </button>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm sm:p-7 dark:border-white/10 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="rounded-full px-3 py-1 text-xs font-bold text-white"
                style={{ backgroundColor: scenario.accent }}
              >
                {scenario.role}
              </span>
              <span className="text-xs font-bold text-[#14213D]/55 dark:text-slate-400">
                {finished ? 'Simulation Complete' : `Round ${roundIdx + 1} of ${rounds.length}`}
              </span>
            </div>

            <h1 className="font-display mt-3 text-2xl font-bold text-[#14213D] sm:text-3xl dark:text-white">
              {scenario.title}
            </h1>

            {!finished ? (
              <>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#14213D]/55 dark:text-slate-400">
                    <Users className="h-3.5 w-3.5" />
                    Stakeholders:
                  </span>
                  {currentRound.stakeholders.map((st) => (
                    <span
                      key={st}
                      className="rounded-full bg-[#F7F5F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#14213D] dark:bg-slate-800 dark:text-slate-300"
                    >
                      {st}
                    </span>
                  ))}
                </div>

                <p className="font-display mt-5 text-lg leading-snug font-semibold text-[#14213D] sm:text-xl dark:text-white">
                  {currentRound.prompt}
                </p>

                <div className="mt-5 space-y-3">
                  {currentRound.choices.map((ch) => {
                    const isPicked = selectedChoice?.label === ch.label
                    return (
                      <button
                        key={ch.label}
                        type="button"
                        disabled={selectedChoice !== null}
                        onClick={() => pickChoice(ch)}
                        className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition ${
                          isPicked
                            ? 'border-[#2A9D8F] bg-[#2A9D8F]/10 shadow-xs dark:bg-[#2A9D8F]/15'
                            : selectedChoice
                              ? 'border-[#14213D]/8 bg-[#F7F5F0]/40 opacity-55 dark:border-white/5 dark:bg-slate-800/40'
                              : 'border-[#14213D]/12 bg-[#F7F5F0]/65 hover:border-[#D95D39] hover:bg-white dark:border-white/10 dark:bg-slate-800/70 dark:hover:border-[#E9C46A]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="font-bold text-[#14213D] dark:text-white">
                            {ch.label}
                          </span>
                          <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#14213D]/60 shadow-2xs dark:bg-slate-900 dark:text-slate-300">
                            {ch.civicPrinciple}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#14213D]/70 dark:text-slate-400">
                          {ch.description}
                        </p>
                      </button>
                    )
                  })}
                </div>

                {selectedChoice && (
                  <div className="mt-5 space-y-4 rounded-2xl border border-[#2A9D8F]/35 bg-[#2A9D8F]/8 p-4 dark:bg-[#2A9D8F]/12">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#2A9D8F] uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Outcome · {selectedChoice.civicPrinciple}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#14213D] dark:text-slate-200">
                      {selectedChoice.feedback}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2 text-xs font-bold">
                        <span className="rounded-full bg-white px-2.5 py-1 text-[#14213D] dark:bg-slate-900 dark:text-white">
                          Trust {selectedChoice.impact.trust >= 0 ? '+' : ''}
                          {selectedChoice.impact.trust}
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-1 text-[#14213D] dark:bg-slate-900 dark:text-white">
                          Equity {selectedChoice.impact.equity >= 0 ? '+' : ''}
                          {selectedChoice.impact.equity}
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-1 text-[#14213D] dark:bg-slate-900 dark:text-white">
                          Fiscal {selectedChoice.impact.fiscal >= 0 ? '+' : ''}
                          {selectedChoice.impact.fiscal}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#14213D] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#D95D39] dark:bg-[#D95D39]"
                      >
                        <span>
                          {roundIdx + 1 >= rounds.length ? 'See Final Outcome' : 'Next Round'}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="mt-5 space-y-5">
                <div className="rounded-2xl bg-[#14213D] p-6 text-white dark:bg-slate-800">
                  <div className="text-xs font-bold tracking-wider text-[#E9C46A] uppercase">
                    Final Civic Leadership Rating
                  </div>
                  <div className="font-display mt-1 text-3xl font-bold">{avg}% Overall</div>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {avg >= 72
                      ? 'Strong democratic leadership! You balanced competing stakeholders, listened early, and protected public trust.'
                      : avg >= 52
                        ? 'Measured leadership. You made tough compromises — replay to explore how different civic principles change the outcome.'
                        : 'Challenging outcome. Short-term shortcuts eroded community trust — try inviting stakeholders into the process earlier.'}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-bold tracking-wider text-[#14213D]/55 uppercase dark:text-slate-400">
                    Your Decision Log
                  </div>
                  {history.map((h, i) => (
                    <div
                      key={h.choice.label}
                      className="rounded-2xl border border-[#14213D]/10 bg-[#F7F5F0]/70 p-4 text-sm dark:border-white/10 dark:bg-slate-800/70"
                    >
                      <div className="text-xs font-bold text-[#D95D39]">
                        Round {i + 1} · {h.choice.civicPrinciple}
                      </div>
                      <div className="mt-0.5 font-bold text-[#14213D] dark:text-white">
                        {h.choice.label}
                      </div>
                      <p className="mt-1 text-xs text-[#14213D]/70 dark:text-slate-400">
                        {h.choice.feedback}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={restart}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#D95D39] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#B94828]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Replay Scenario</span>
                  </button>
                  <button
                    type="button"
                    onClick={onBack}
                    className="cursor-pointer rounded-full border border-[#14213D]/15 px-5 py-2.5 text-xs font-bold text-[#14213D] hover:bg-[#14213D]/5 dark:border-white/15 dark:text-white"
                  >
                    Try Another Scenario
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Live Meters Sidebar */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#2A9D8F] uppercase">
              <Scale className="h-3.5 w-3.5" />
              <span>Civic Impact</span>
            </div>
            <h2 className="font-display mt-1 text-xl font-bold text-[#14213D] dark:text-white">
              Community Meters
            </h2>
            <div className="mt-5 space-y-4">
              <MeterBar label="Public Trust" value={scores.trust} color="#2A9D8F" />
              <MeterBar label="Equity & Inclusion" value={scores.equity} color="#D95D39" />
              <MeterBar label="Fiscal Stability" value={scores.fiscal} color="#14213D" />
            </div>
            <p className="mt-5 text-xs leading-relaxed text-[#14213D]/60 dark:text-slate-400">
              Every civic choice carries real trade-offs. Aim to keep all three meters balanced
              rather than maximizing just one.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ScenariosView({ selectedScenarioId, onSelectScenario }: ScenariosViewProps) {
  const { state } = useProgress()
  const active = CIVIC_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? null

  if (active) {
    if (active.type === 'budget') {
      return <BudgetSimulator scenario={active} onBack={() => onSelectScenario(null)} />
    }
    return <BranchingSimulator scenario={active} onBack={() => onSelectScenario(null)} />
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <p className="text-xs font-bold tracking-[0.14em] text-[#2A9D8F] uppercase">
          Civic Simulations
        </p>
        <h1 className="font-display mt-1 text-3xl font-bold text-[#14213D] dark:text-white">
          Step Into Decision-Making
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#14213D]/70 dark:text-slate-400">
          Practice real-world trade-offs across budgets, town halls, and viral election rumors.
          There is no single “magic” answer — only thoughtful public stewardship.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {CIVIC_SCENARIOS.map((sc) => {
          const done = state.completedScenarios.includes(sc.id)
          return (
            <div
              key={sc.id}
              className="flex flex-col justify-between rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-bold text-white"
                    style={{ backgroundColor: sc.accent }}
                  >
                    {sc.difficulty}
                  </span>
                  {done ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#2A9D8F]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#2A9D8F]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Completed
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-[#14213D]/55 dark:text-slate-400">
                      +{sc.xp} XP
                    </span>
                  )}
                </div>

                <div className="mt-4 text-[11px] font-bold tracking-wider text-[#14213D]/50 uppercase dark:text-slate-400">
                  Role: {sc.role}
                </div>
                <h2 className="font-display mt-1 text-2xl font-bold text-[#14213D] dark:text-white">
                  {sc.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#14213D]/72 dark:text-slate-400">
                  {sc.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#14213D]/8 pt-4 dark:border-white/10">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#14213D]/55 dark:text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  {sc.duration}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectScenario(sc.id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#14213D] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#D95D39] dark:bg-[#D95D39] dark:hover:bg-[#B94828]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{done ? 'Replay' : 'Play'}</span>
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
