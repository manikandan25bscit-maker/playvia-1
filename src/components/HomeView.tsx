import { useState } from 'react'
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  Flame,
  Gamepad2,
  Gavel,
  HelpCircle,
  Landmark,
  Play,
  Scale,
  ShieldCheck,
  Sparkles,
  Swords,
  Trophy,
  Vote,
  Zap,
} from 'lucide-react'
import { getCivicRank, useProgress } from '../context/ProgressContext'
import { CIVIC_MODULES } from '../data/modules'
import { CIVIC_SCENARIOS } from '../data/scenarios'
import { getCurrentSession } from '../utils/auth'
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

const DAILY_CHALLENGES = [
  {
    prompt: 'Which tool lets citizens vote directly on a specific local bond or policy question?',
    options: ['Ballot referendum', 'Executive veto', 'Judicial filibuster'],
    correct: 0,
    note: 'A referendum puts a policy or funding measure directly to voters on Election Day.',
  },
  {
    prompt: 'Which branch of government holds the "power of the purse" to approve public budgets?',
    options: ['Legislative branch', 'Judicial branch', 'Executive branch'],
    correct: 0,
    note: 'Legislatures control appropriations and oversee how executive agencies spend public funds.',
  },
  {
    prompt: 'What is the smartest first step when a shocking political claim goes viral with no source?',
    options: ['Check primary sources first', 'Repost asking if it is true', 'Trust the top comment'],
    correct: 0,
    note: 'Lateral reading — checking official primary sources — stops misinformation from spreading.',
  },
  {
    prompt: 'What do local zoning rules primarily decide in a city or town?',
    options: ['Where homes, shops & parks go', 'National income tax brackets', 'Supreme Court terms'],
    correct: 0,
    note: 'Zoning shapes land use, building heights, walkability, and green space in your neighborhood.',
  },
  {
    prompt: 'What legal principle guarantees fair notice and an impartial hearing before penalties?',
    options: ['Due process', 'Gerrymandering', 'Quorum'],
    correct: 0,
    note: 'Due process ensures the government follows transparent, fair rules for everyone.',
  },
  {
    prompt: 'In ranked-choice voting, what happens if no candidate wins over 50% in round one?',
    options: ['Lowest candidate’s votes transfer', 'Election is cancelled', 'Incumbent wins automatically'],
    correct: 0,
    note: 'Instant runoffs redistribute ballots to voters’ next choices until someone earns a majority.',
  },
  {
    prompt: 'What is "participatory budgeting"?',
    options: ['Residents vote on local spending', 'Secret bank auctions', 'Eliminating public hearings'],
    correct: 0,
    note: 'Participatory budgeting lets neighbors directly propose and vote on community projects.',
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
  const session = getCurrentSession()
  const firstName = session?.user.name.split(' ')[0]
  const [activeBranch, setActiveBranch] = useState(BRANCHES[0].id)
  const [challengeIdx, setChallengeIdx] = useState(() => new Date().getDay() % DAILY_CHALLENGES.length)
  const [challengeAnswer, setChallengeAnswer] = useState<number | null>(null)

  const dailyQuestion = DAILY_CHALLENGES[challengeIdx]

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
      {/* Modern Gaming Hero Stage */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1528] p-7 text-white shadow-2xl sm:p-10 lg:col-span-8">
          {/* Neon Gaming Mesh & Ambient Glows */}
          <div className="gaming-mesh pointer-events-none absolute inset-0 opacity-60" />
          <div className="gaming-glow pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-[#2A9D8F]/35 blur-3xl" />
          <div className="gaming-glow pointer-events-none absolute -right-20 -bottom-24 h-80 w-80 rounded-full bg-[#D95D39]/35 blur-3xl" />
          <div className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E9C46A]/15 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2A9D8F]/40 bg-[#2A9D8F]/15 px-3.5 py-1 text-xs font-extrabold tracking-wider text-[#6EE7D8] uppercase">
                <Gamepad2 className="h-3.5 w-3.5" />
                <span>Season 1 · Civic Arena</span>
              </div>
              {firstName && (
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E9C46A]/35 bg-[#E9C46A]/15 px-3 py-1 text-xs font-bold text-[#E9C46A]">
                  <span>Welcome back, {firstName}</span>
                </div>
              )}
            </div>

            <h1 className="font-display mt-5 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Level up your{' '}
              <span className="bg-gradient-to-r from-[#E9C46A] via-[#F4A261] to-[#FF6B4A] bg-clip-text text-transparent">
                civic power.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Enter playable city hall quests, balance live budgets, battle viral rumors, earn XP
              &amp; badges, and climb from <strong>Civic Observer</strong> to{' '}
              <strong>Constitutional Scholar</strong>.
            </p>

            {/* Primary Gaming CTA Bar */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectTab('scenarios')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-[#D95D39] to-[#FF6B4A] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_30px_-8px_rgba(217,93,57,0.75)] transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Play Now</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('learn')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition hover:border-[#E9C46A]/60 hover:bg-white/15"
              >
                <span>Explore Quests</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Live Player HUD Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#E9C46A] to-[#D95D39] font-extrabold text-[#14213D] shadow-sm">
                  L{rank.level}
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    {rank.title}
                  </div>
                  <div className="text-sm font-extrabold text-white">{state.xp} XP</div>
                </div>
              </div>

              <div className="min-w-[140px] flex-1">
                <div className="mb-1 flex justify-between text-[11px] font-bold text-slate-300">
                  <span>XP Progress</span>
                  <span className="text-[#E9C46A]">{rank.progressPct}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#2A9D8F] via-[#E9C46A] to-[#FF6B4A] transition-all duration-500"
                    style={{ width: `${rank.progressPct}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-1.5 rounded-xl border border-[#FF6B4A]/30 bg-[#FF6B4A]/15 px-3 py-1.5 text-xs font-extrabold text-[#F4A261]">
                <Flame className="h-4 w-4 fill-current" />
                <span>{state.streak}d Streak</span>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Bonus Quest Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#14213D]/12 bg-white p-6 shadow-md lg:col-span-4 dark:border-[#E9C46A]/25 dark:bg-slate-900">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-xs font-extrabold tracking-[0.12em] text-[#D95D39] uppercase">
                <Zap className="h-3.5 w-3.5 fill-current" />
                Daily Side Quest
              </span>
              <span className="rounded-full bg-[#E9C46A]/35 px-2.5 py-0.5 text-[11px] font-extrabold text-[#14213D] dark:text-[#E9C46A]">
                {state.dailyChallengeDone ? 'Cleared ✓' : '+40 XP'}
              </span>
            </div>
            <p className="font-display mt-3 text-lg leading-snug font-bold text-[#14213D] dark:text-white">
              {dailyQuestion.prompt}
            </p>

            <div className="mt-4 space-y-2">
              {dailyQuestion.options.map((opt, idx) => {
                const picked = challengeAnswer === idx
                const isCorrect = idx === dailyQuestion.correct
                let style =
                  'border-[#14213D]/12 bg-[#F7F5F0]/80 text-[#14213D] hover:border-[#D95D39] dark:border-white/10 dark:bg-slate-800 dark:text-slate-200'
                if (challengeAnswer !== null) {
                  if (isCorrect) {
                    style =
                      'border-[#2A9D8F] bg-[#2A9D8F]/15 text-[#14213D] dark:text-white'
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
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm font-bold transition ${style}`}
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

          <div className="mt-3 flex items-center justify-between gap-2">
            <p className="text-xs leading-relaxed text-[#14213D]/60 dark:text-slate-400">
              {challengeAnswer === null
                ? `Challenge ${challengeIdx + 1}/${DAILY_CHALLENGES.length} · Answer to earn XP.`
                : dailyQuestion.note}
            </p>
            <button
              type="button"
              onClick={() => {
                setChallengeIdx((i) => (i + 1) % DAILY_CHALLENGES.length)
                setChallengeAnswer(null)
              }}
              className="shrink-0 cursor-pointer text-[11px] font-bold text-[#D95D39] hover:underline"
            >
              Next →
            </button>
          </div>
        </div>
      </section>

      {/* Game Modes Select Strip */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.14em] text-[#D95D39] uppercase">
              <Swords className="h-3.5 w-3.5" />
              <span>Choose Your Mode</span>
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#14213D] dark:text-white">
              Playvia Arena
            </h2>
          </div>
          <span className="hidden text-xs font-semibold text-[#14213D]/55 sm:inline dark:text-slate-400">
            4 ways to earn XP &amp; master civics
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onOpenScenario('town-budget-crunch')}
            className="group cursor-pointer rounded-2xl border border-[#2A9D8F]/25 bg-gradient-to-br from-[#2A9D8F] to-[#1D6F65] p-5 text-left text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex items-center justify-between">
              <Scale className="h-6 w-6 text-[#E9C46A]" />
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-extrabold uppercase">
                +160 XP
              </span>
            </div>
            <div className="font-display mt-4 text-lg font-bold">Budget Sim</div>
            <p className="mt-1 text-xs leading-relaxed text-white/85">
              Allocate $100M across schools, parks, transit, and safety.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onOpenScenario('community-park-debate')}
            className="group cursor-pointer rounded-2xl border border-[#D95D39]/25 bg-gradient-to-br from-[#D95D39] to-[#A63D20] p-5 text-left text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex items-center justify-between">
              <Landmark className="h-6 w-6 text-[#E9C46A]" />
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-extrabold uppercase">
                +180 XP
              </span>
            </div>
            <div className="font-display mt-4 text-lg font-bold">Town Hall Quest</div>
            <p className="mt-1 text-xs leading-relaxed text-white/85">
              Mediate a 3-round neighborhood conflict with live meters.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('quizzes')}
            className="group cursor-pointer rounded-2xl border border-[#14213D]/25 bg-gradient-to-br from-[#14213D] to-[#273B66] p-5 text-left text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex items-center justify-between">
              <Trophy className="h-6 w-6 text-[#E9C46A]" />
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-extrabold uppercase">
                Trivia Arena
              </span>
            </div>
            <div className="font-display mt-4 text-lg font-bold">Quiz Showdown</div>
            <p className="mt-1 text-xs leading-relaxed text-white/85">
              Test your instincts across 5 civic topics with bonus XP.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('glossary')}
            className="group cursor-pointer rounded-2xl border border-[#E9C46A]/40 bg-gradient-to-br from-[#E9C46A] to-[#D4A23A] p-5 text-left text-[#14213D] shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex items-center justify-between">
              <Award className="h-6 w-6 text-[#14213D]" />
              <span className="rounded-full bg-[#14213D]/15 px-2 py-0.5 text-[10px] font-extrabold uppercase">
                22 Cards
              </span>
            </div>
            <div className="font-display mt-4 text-lg font-bold">Flashcard Deck</div>
            <p className="mt-1 text-xs leading-relaxed text-[#14213D]/80">
              Flip, bookmark, and master core democracy vocabulary.
            </p>
          </button>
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
            Continue quests →
          </button>
        </div>

        <div className="rounded-2xl border border-[#14213D]/10 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-slate-900">
          <div className="text-xs font-semibold text-[#14213D]/55 dark:text-slate-400">
            Simulations Cleared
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
            Active Streak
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
            Play trivia →
          </button>
        </div>
      </section>

      {/* Interactive Three Branches Explorer */}
      <section className="rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm sm:p-7 dark:border-white/10 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#2A9D8F] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Interactive Skill Tree</span>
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
              <div
                className="text-xs font-bold tracking-wider uppercase"
                style={{ color: branch.color }}
              >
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
              Campaign Path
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
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#14213D]/10 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#D95D39]/40 hover:shadow-md dark:border-white/10 dark:bg-slate-900"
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
                        Cleared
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

      {/* Quick Challenge Callout */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm sm:flex-row sm:items-center dark:border-white/10 dark:bg-slate-900">
        <div>
          <h3 className="font-display text-xl font-bold text-[#14213D] dark:text-white">
            Ready to test your civic IQ?
          </h3>
          <p className="mt-1 text-sm text-[#14213D]/70 dark:text-slate-400">
            Jump into a fast 6-question round and score 80%+ to unlock the Sharp Mind badge.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSelectTab('quizzes')}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-2xl bg-[#14213D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#D95D39] dark:bg-[#D95D39]"
        >
          <HelpCircle className="h-4 w-4" />
          <span>Start Trivia Round</span>
        </button>
      </section>
    </div>
  )
}
