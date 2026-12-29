import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  Flame,
  Gavel,
  HelpCircle,
  Landmark,
  Play,
  Scale,
  ShieldCheck,
  Sparkles,
  Vote,
} from 'lucide-react'
import { getCivicRank, useProgress } from '../context/ProgressContext'
import { CIVIC_MODULES } from '../data/modules'
import { CIVIC_SCENARIOS } from '../data/scenarios'
import type { NavTab } from '../types'

interface HomeViewProps {
  onSelectTab: (tab: NavTab) => void
  onOpenModule: (moduleId: string) => void
  onOpenScenario: (scenarioId: string) => void
}

const BRANCHES = [
  {
    id: 'legislative',
    name: 'Legislative',
    tagline: 'Makes Laws',
    icon: FileText,
    color: '#D95D39',
    summary:
      'Debates public priorities, drafts statutes, approves the national or local budget, and oversees executive agencies.',
    check: 'Can override vetoes, confirm officials, and hold investigative hearings.',
    example: 'City council or parliament passing an annual school funding bill.',
  },
  {
    id: 'executive',
    name: 'Executive',
    tagline: 'Carries Out Laws',
    icon: Landmark,
    color: '#14213D',
    summary:
      'Enforces enacted laws, operates public services like transit and emergency response, and leads crisis coordination.',
    check: 'Can veto legislation, issue rules within law, and propose budgets.',
    example: 'A mayor directing snow removal, housing permits, and park upgrades.',
  },
  {
    id: 'judicial',
    name: 'Judicial',
    tagline: 'Interprets Laws',
    icon: Gavel,
    color: '#2A9D8F',
    summary:
      'Resolves legal disputes neutrally and reviews whether laws and government actions respect constitutional rights.',
    check: 'Can strike down unlawful rules and protect due process for all citizens.',
    example: 'A court overturning a ban on peaceful public leafleting.',
  },
]

const ICON_MAP: Record<string, typeof BookOpen> = {
  FileText,
  Scale,
  Vote,
  Building2,
  ShieldCheck,
}

export function HomeView({ onSelectTab, onOpenModule, onOpenScenario }: HomeViewProps) {
  const { state, completeDailyChallenge } = useProgress()
  const rank = getCivicRank(state.xp)
  const [activeBranch, setActiveBranch] = useState(BRANCHES[0].id)
  const [challengeAnswer, setChallengeAnswer] = useState<number | null>(null)

  const dailyQuestion = {
    prompt: 'Which tool lets citizens vote directly on a specific local bond or policy question?',
    options: ['Ballot referendum', 'Executive veto', 'Judicial filibuster'],
    correct: 0,
    note: 'A referendum puts a policy or funding measure directly to voters on Election Day.',
  }

  const branch = BRANCHES.find((b) => b.id === activeBranch) ?? BRANCHES[0]
  const BranchIcon = branch.icon

  const handleDailyPick = (idx: number) => {
    setChallengeAnswer(idx)
    if (idx === dailyQuestion.correct) {
      completeDailyChallenge()
    }
  }

  return (
    <div className="space-y-10 animate-fade-in-up">
      {/* Hero Section */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-3xl bg-[#14213D] p-7 text-white shadow-lg sm:p-9 lg:col-span-8 dark:border dark:border-white/10 dark:bg-slate-900">
          {/* Subtle decorative civic arch */}
          <div className="pointer-events-none absolute -right-16 -bottom-20 h-64 w-64 rounded-full bg-[#2A9D8F]/20 blur-3xl" />
          <div className="pointer-events-none absolute -top-12 right-12 h-40 w-40 rounded-full bg-[#D95D39]/25 blur-2xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-[#E9C46A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Interactive Civic Literacy</span>
            </div>

            <h1 className="font-display mt-4 text-3xl leading-[1.12] font-bold tracking-tight sm:text-5xl">
              Learn how democracy works — by playing it.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Step into city hall simulations, master how laws and elections work, test your
              instincts with adaptive quizzes, and build lasting civic confidence in minutes a day.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectTab('scenarios')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D95D39] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#B94828]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Play a Civic Scenario</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('learn')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <span>Browse Learning Path</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Daily Civic Pulse Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm lg:col-span-4 dark:border-white/10 dark:bg-slate-900">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.14em] text-[#D95D39] uppercase">
                Daily Civic Spark
              </span>
              <span className="rounded-full bg-[#E9C46A]/30 px-2.5 py-0.5 text-[11px] font-bold text-[#14213D] dark:text-[#E9C46A]">
                {state.dailyChallengeDone ? 'Done +40 XP' : '+40 XP'}
              </span>
            </div>
            <p className="font-display mt-3 text-lg leading-snug font-semibold text-[#14213D] dark:text-white">
              {dailyQuestion.prompt}
            </p>

            <div className="mt-4 space-y-2">
              {dailyQuestion.options.map((opt, idx) => {
                const picked = challengeAnswer === idx
                const isCorrect = idx === dailyQuestion.correct
                let style =
                  'border-[#14213D]/12 bg-[#F7F5F0]/70 text-[#14213D] hover:border-[#D95D39]/50 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200'
                if (challengeAnswer !== null) {
                  if (isCorrect) {
                    style =
                      'border-[#2A9D8F] bg-[#2A9D8F]/12 text-[#14213D] dark:text-white'
                  } else if (picked && !isCorrect) {
                    style =
                      'border-red-400 bg-red-50 text-red-900 dark:bg-red-500/15 dark:text-red-200'
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleDailyPick(idx)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition ${style}`}
                  >
                    <span>{opt}</span>
                    {challengeAnswer !== null && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2A9D8F]" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#14213D]/60 dark:text-slate-400">
            {challengeAnswer === null
              ? 'Answer today’s quick prompt to keep your learning momentum going.'
              : dailyQuestion.note}
          </p>
        </div>
      </section>

      {/* Progress Strip */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <div className="rounded-2xl border border-[#14213D]/10 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-slate-900">
          <div className="text-xs font-semibold text-[#14213D]/55 dark:text-slate-400">
            Civic Rank
          </div>
          <div className="font-display mt-1 text-lg font-bold text-[#14213D] dark:text-white">
            {rank.title}
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#14213D]/10 dark:bg-white/10">
            <div
              className="h-full rounded-full bg-[#2A9D8F] transition-all duration-500"
              style={{ width: `${rank.progressPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-[#14213D]/10 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-slate-900">
          <div className="text-xs font-semibold text-[#14213D]/55 dark:text-slate-400">
            Modules Mastered
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-bold text-[#14213D] dark:text-white">
              {state.completedModules.length}
            </span>
            <span className="text-sm font-semibold text-[#14213D]/45 dark:text-slate-500">
              / {CIVIC_MODULES.length}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('learn')}
            className="mt-1 cursor-pointer text-xs font-semibold text-[#D95D39] hover:underline"
          >
            Continue learning →
          </button>
        </div>

        <div className="rounded-2xl border border-[#14213D]/10 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-slate-900">
          <div className="text-xs font-semibold text-[#14213D]/55 dark:text-slate-400">
            Simulations Played
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-bold text-[#14213D] dark:text-white">
              {state.completedScenarios.length}
            </span>
            <span className="text-sm font-semibold text-[#14213D]/45 dark:text-slate-500">
              / {CIVIC_SCENARIOS.length}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('scenarios')}
            className="mt-1 cursor-pointer text-xs font-semibold text-[#2A9D8F] hover:underline"
          >
            Enter city hall →
          </button>
        </div>

        <div className="rounded-2xl border border-[#14213D]/10 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-slate-900">
          <div className="text-xs font-semibold text-[#14213D]/55 dark:text-slate-400">
            Current Streak
          </div>
          <div className="mt-1 flex items-center gap-1.5">
            <Flame className="h-5 w-5 fill-[#D95D39] text-[#D95D39]" />
            <span className="font-display text-2xl font-bold text-[#14213D] dark:text-white">
              {state.streak} day{state.streak === 1 ? '' : 's'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('quizzes')}
            className="mt-1 cursor-pointer text-xs font-semibold text-[#14213D]/70 hover:underline dark:text-slate-300"
          >
            Take a quick quiz →
          </button>
        </div>
      </section>

      {/* Interactive Three Branches Explorer */}
      <section className="rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm sm:p-7 dark:border-white/10 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#2A9D8F] uppercase">
              Interactive Primer
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#14213D] dark:text-white">
              Three Branches at a Glance
            </h2>
          </div>
          <div className="inline-flex rounded-full border border-[#14213D]/10 bg-[#F7F5F0] p-1 dark:border-white/10 dark:bg-slate-800">
            {BRANCHES.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setActiveBranch(b.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  activeBranch === b.id
                    ? 'bg-[#14213D] text-white shadow-xs dark:bg-[#D95D39]'
                    : 'text-[#14213D]/70 hover:text-[#14213D] dark:text-slate-300'
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 rounded-2xl border border-[#14213D]/8 bg-[#F7F5F0]/75 p-5 md:grid-cols-12 dark:border-white/10 dark:bg-slate-800/70">
          <div className="flex items-start gap-4 md:col-span-7">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
              style={{ backgroundColor: branch.color }}
            >
              <BranchIcon className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-bold tracking-wider uppercase" style={{ color: branch.color }}>
                {branch.tagline}
              </div>
              <h3 className="font-display text-xl font-bold text-[#14213D] dark:text-white">
                {branch.name} Branch
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#14213D]/80 dark:text-slate-300">
                {branch.summary}
              </p>
            </div>
          </div>
          <div className="grid gap-3 md:col-span-5">
            <div className="rounded-xl bg-white p-3.5 shadow-2xs dark:bg-slate-900/80">
              <div className="text-[11px] font-bold tracking-wide text-[#D95D39] uppercase">
                Key Check
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#14213D]/80 dark:text-slate-300">
                {branch.check}
              </p>
            </div>
            <div className="rounded-xl bg-white p-3.5 shadow-2xs dark:bg-slate-900/80">
              <div className="text-[11px] font-bold tracking-wide text-[#2A9D8F] uppercase">
                Real Example
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#14213D]/80 dark:text-slate-300">
                {branch.example}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Learning Modules */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#D95D39] uppercase">
              Structured Path
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#14213D] dark:text-white">
              Core Civic Modules
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('learn')}
            className="cursor-pointer text-sm font-semibold text-[#14213D]/75 transition hover:text-[#D95D39] dark:text-slate-300"
          >
            View all 5 →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CIVIC_MODULES.slice(0, 3).map((mod) => {
            const Icon = ICON_MAP[mod.icon] ?? BookOpen
            const done = state.completedModules.includes(mod.id)
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onOpenModule(mod.id)}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#14213D]/10 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#14213D]/25 hover:shadow-md dark:border-white/10 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                      style={{ backgroundColor: mod.accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    {done ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#2A9D8F]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#2A9D8F]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Done
                      </span>
                    ) : (
                      <span className="rounded-full bg-[#F7F5F0] px-2.5 py-0.5 text-[11px] font-bold text-[#14213D]/70 dark:bg-slate-800 dark:text-slate-300">
                        +{mod.xp} XP
                      </span>
                    )}
                  </div>
                  <h3 className="font-display mt-4 text-lg font-bold text-[#14213D] group-hover:text-[#D95D39] dark:text-white dark:group-hover:text-[#E9C46A]">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#14213D]/68 dark:text-slate-400">
                    {mod.subtitle}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#14213D]/8 pt-3 text-xs font-semibold text-[#14213D]/55 dark:border-white/10 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {mod.duration}
                  </span>
                  <span>{mod.difficulty}</span>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Featured Scenarios */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#2A9D8F] uppercase">
              Learn by Deciding
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#14213D] dark:text-white">
              Playable Civic Simulations
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('scenarios')}
            className="cursor-pointer text-sm font-semibold text-[#14213D]/75 transition hover:text-[#2A9D8F] dark:text-slate-300"
          >
            All scenarios →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {CIVIC_SCENARIOS.slice(0, 2).map((sc) => {
            const done = state.completedScenarios.includes(sc.id)
            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-2xl border border-[#14213D]/10 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                      style={{ backgroundColor: sc.accent }}
                    >
                      {sc.role}
                    </span>
                    <span className="text-xs font-bold text-[#14213D]/55 dark:text-slate-400">
                      {done ? 'Completed ✓' : `+${sc.xp} XP · ${sc.duration}`}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-xl font-bold text-[#14213D] dark:text-white">
                    {sc.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#14213D]/70 dark:text-slate-400">
                    {sc.tagline}
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenScenario(sc.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#14213D] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#D95D39] dark:bg-[#D95D39] dark:hover:bg-[#B94828]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{done ? 'Replay Simulation' : 'Start Simulation'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectTab('quizzes')}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#14213D]/65 hover:text-[#14213D] dark:text-slate-400 dark:hover:text-white"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>Or test knowledge</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
