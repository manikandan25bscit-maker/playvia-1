import {
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  Flame,
  Gamepad2,
  Lock,
  Play,
  Target,
  Trophy,
  Zap,
} from 'lucide-react'
import { BADGE_DEFS, getCivicRank, useProgress } from '../context/ProgressContext'
import { CIVIC_MODULES } from '../data/modules'
import { CIVIC_SCENARIOS } from '../data/scenarios'
import type { NavTab } from '../types'

interface DashboardViewProps {
  onSelectTab: (tab: NavTab) => void
  onOpenModule: (moduleId: string) => void
  onOpenScenario: (scenarioId: string) => void
}

function ProgressRow({
  label,
  current,
  total,
  color,
}: {
  label: string
  current: number
  total: number
  color: string
}) {
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
        <span className="text-[#14213D]/80 dark:text-slate-200">{label}</span>
        <span className="text-[#14213D]/60 dark:text-slate-400">
          {current}/{total} ({pct}%)
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#14213D]/10 dark:bg-white/10">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}

const SAMPLE_LEADERS = [
  { name: 'Aanya Sharma', xp: 1480, games: 3, streak: 14 },
  { name: 'Rohan Nair', xp: 1120, games: 3, streak: 9 },
  { name: 'Meera Iyer', xp: 860, games: 2, streak: 7 },
  { name: 'Karthik Rao', xp: 640, games: 2, streak: 5 },
  { name: 'Diya Patel', xp: 410, games: 1, streak: 3 },
]

export function DashboardView({
  onSelectTab,
  onOpenModule,
  onOpenScenario,
}: DashboardViewProps) {
  const { state, unlockedBadges } = useProgress()
  const rank = getCivicRank(state.xp)

  const totalItems = CIVIC_MODULES.length + CIVIC_SCENARIOS.length
  const completedItems = state.completedModules.length + state.completedScenarios.length
  const overallPct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0

  const avgQuizPct =
    state.quizHistory.length > 0
      ? Math.round(
          state.quizHistory.reduce(
            (sum, q) => sum + (q.total > 0 ? (q.score / q.total) * 100 : 0),
            0,
          ) / state.quizHistory.length,
        )
      : 0

  const leaderboard = [
    ...SAMPLE_LEADERS.map((p) => ({ ...p, isYou: false })),
    {
      name: 'You',
      xp: state.xp,
      games: state.completedScenarios.length,
      streak: state.streak,
      isYou: true,
    },
  ].sort((a, b) => b.xp - a.xp)

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.14em] text-[#D95D39] uppercase">
            <Target className="h-3.5 w-3.5" />
            <span>Student Overview</span>
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold text-[#14213D] dark:text-white">
            Student Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#14213D]/70 dark:text-slate-400">
            Track your total points, completed civic games, quiz accuracy, and learning progress.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectTab('scenarios')}
          className="inline-flex self-start cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-[#D95D39] to-[#FF6B4A] px-5 py-2.5 text-xs font-extrabold text-white shadow-md hover:brightness-110 sm:self-auto"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>Play Next Game</span>
        </button>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-3xl bg-[#0D1528] p-5 text-white shadow-md">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Total Points</span>
            <Zap className="h-4 w-4 text-[#E9C46A]" />
          </div>
          <div className="font-display mt-2 text-3xl font-bold text-[#E9C46A]">{state.xp}</div>
          <div className="mt-1 text-[11px] font-semibold text-slate-300">
            Lv.{rank.level} · {rank.title}
          </div>
        </div>

        <div className="rounded-3xl border border-[#14213D]/10 bg-white p-5 shadow-xs dark:border-white/10 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-[#14213D]/55 dark:text-slate-400">
            <span>Completed Games</span>
            <Gamepad2 className="h-4 w-4 text-[#2A9D8F]" />
          </div>
          <div className="font-display mt-2 text-3xl font-bold text-[#14213D] dark:text-white">
            {state.completedScenarios.length}
            <span className="text-base font-semibold text-[#14213D]/40 dark:text-slate-500">
              /{CIVIC_SCENARIOS.length}
            </span>
          </div>
          <div className="mt-1 text-[11px] font-semibold text-[#2A9D8F]">Civic simulations</div>
        </div>

        <div className="rounded-3xl border border-[#14213D]/10 bg-white p-5 shadow-xs dark:border-white/10 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-[#14213D]/55 dark:text-slate-400">
            <span>Overall Progress</span>
            <Trophy className="h-4 w-4 text-[#D95D39]" />
          </div>
          <div className="font-display mt-2 text-3xl font-bold text-[#14213D] dark:text-white">
            {overallPct}%
          </div>
          <div className="mt-1 text-[11px] font-semibold text-[#14213D]/60 dark:text-slate-400">
            {completedItems} of {totalItems} core activities
          </div>
        </div>

        <div className="rounded-3xl border border-[#14213D]/10 bg-white p-5 shadow-xs dark:border-white/10 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-[#14213D]/55 dark:text-slate-400">
            <span>Streak &amp; Badges</span>
            <Flame className="h-4 w-4 fill-[#D95D39] text-[#D95D39]" />
          </div>
          <div className="font-display mt-2 text-3xl font-bold text-[#14213D] dark:text-white">
            {state.streak}d
          </div>
          <div className="mt-1 text-[11px] font-semibold text-[#14213D]/60 dark:text-slate-400">
            {unlockedBadges.length}/{BADGE_DEFS.length} badges unlocked
          </div>
        </div>
      </div>

      {/* Progress Breakdown + Quiz Stats */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm lg:col-span-7 dark:border-white/10 dark:bg-slate-900">
          <h2 className="font-display text-xl font-bold text-[#14213D] dark:text-white">
            Learning Progress Breakdown
          </h2>
          <div className="space-y-4 pt-1">
            <ProgressRow
              label="Civic Games & Simulations"
              current={state.completedScenarios.length}
              total={CIVIC_SCENARIOS.length}
              color="#D95D39"
            />
            <ProgressRow
              label="Learning Modules"
              current={state.completedModules.length}
              total={CIVIC_MODULES.length}
              color="#2A9D8F"
            />
            <ProgressRow
              label="Badges Earned"
              current={unlockedBadges.length}
              total={BADGE_DEFS.length}
              color="#E9C46A"
            />
            <ProgressRow
              label="Rank XP Goal"
              current={state.xp}
              total={rank.nextXp}
              color="#14213D"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm lg:col-span-5 dark:border-white/10 dark:bg-slate-900">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-[#14213D] dark:text-white">
                Quiz Performance
              </h2>
              <span className="rounded-full bg-[#2A9D8F]/15 px-2.5 py-0.5 text-xs font-bold text-[#2A9D8F]">
                Avg {avgQuizPct}%
              </span>
            </div>

            {state.quizHistory.length === 0 ? (
              <p className="mt-4 text-sm leading-relaxed text-[#14213D]/60 dark:text-slate-400">
                No quizzes taken yet. Complete a trivia round to see your score history here.
              </p>
            ) : (
              <div className="mt-4 space-y-2.5">
                {state.quizHistory.slice(0, 4).map((q) => (
                  <div
                    key={q.id}
                    className="flex items-center justify-between rounded-xl border border-[#14213D]/8 bg-[#F7F5F0]/70 px-3.5 py-2.5 text-sm dark:border-white/10 dark:bg-slate-800"
                  >
                    <div>
                      <div className="font-bold text-[#14213D] dark:text-white">{q.topic}</div>
                      <div className="text-[11px] text-[#14213D]/50 dark:text-slate-400">
                        {q.date}
                      </div>
                    </div>
                    <span className="font-extrabold text-[#2A9D8F]">
                      {q.score}/{q.total}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelectTab('quizzes')}
            className="mt-5 w-full cursor-pointer rounded-2xl border border-[#14213D]/15 py-2.5 text-xs font-bold text-[#14213D] hover:bg-[#14213D]/5 dark:border-white/15 dark:text-white dark:hover:bg-white/5"
          >
            Take a Quiz →
          </button>
        </div>
      </div>

      {/* Completed Games & Modules Lists */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Award className="h-5 w-5 text-[#D95D39]" />
            <h2 className="font-display text-xl font-bold text-[#14213D] dark:text-white">
              Civic Games
            </h2>
          </div>
          <div className="space-y-2.5">
            {CIVIC_SCENARIOS.map((sc) => {
              const done = state.completedScenarios.includes(sc.id)
              return (
                <div
                  key={sc.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#14213D]/10 bg-[#F7F5F0]/60 p-3.5 dark:border-white/10 dark:bg-slate-800/70"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2A9D8F]" />
                    ) : (
                      <Circle className="h-5 w-5 shrink-0 text-[#14213D]/25 dark:text-slate-600" />
                    )}
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[#14213D] dark:text-white">
                        {sc.title}
                      </div>
                      <div className="text-[11px] text-[#14213D]/55 dark:text-slate-400">
                        {done ? 'Completed' : `+${sc.xp} XP · ${sc.duration}`}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenScenario(sc.id)}
                    className="shrink-0 cursor-pointer rounded-full bg-[#14213D] px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#D95D39] dark:bg-[#D95D39]"
                  >
                    {done ? 'Replay' : 'Play'}
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#2A9D8F]" />
            <h2 className="font-display text-xl font-bold text-[#14213D] dark:text-white">
              Learning Modules
            </h2>
          </div>
          <div className="space-y-2.5">
            {CIVIC_MODULES.map((mod) => {
              const done = state.completedModules.includes(mod.id)
              return (
                <div
                  key={mod.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#14213D]/10 bg-[#F7F5F0]/60 p-3.5 dark:border-white/10 dark:bg-slate-800/70"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2A9D8F]" />
                    ) : (
                      <Circle className="h-5 w-5 shrink-0 text-[#14213D]/25 dark:text-slate-600" />
                    )}
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[#14213D] dark:text-white">
                        {mod.title}
                      </div>
                      <div className="text-[11px] text-[#14213D]/55 dark:text-slate-400">
                        {done ? 'Completed' : `+${mod.xp} XP · ${mod.duration}`}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenModule(mod.id)}
                    className="shrink-0 cursor-pointer rounded-full border border-[#14213D]/15 bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#14213D] hover:bg-[#14213D]/5 dark:border-white/15 dark:bg-slate-900 dark:text-white"
                  >
                    {done ? 'Review' : 'Start'}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      {/* Achievements & Badges Section */}
      <div className="rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[#E9C46A]" />
            <h2 className="font-display text-xl font-bold text-[#14213D] dark:text-white">
              Achievements &amp; Badges
            </h2>
          </div>
          <span className="rounded-full bg-[#E9C46A]/25 px-3 py-1 text-xs font-extrabold text-[#14213D] dark:text-[#E9C46A]">
            {unlockedBadges.length} / {BADGE_DEFS.length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BADGE_DEFS.map((badge) => {
            const unlocked = unlockedBadges.some((b) => b.id === badge.id)
            return (
              <div
                key={badge.id}
                className={`flex items-start gap-3 rounded-2xl border p-4 transition ${
                  unlocked
                    ? 'border-[#2A9D8F]/35 bg-[#2A9D8F]/8 shadow-xs dark:bg-[#2A9D8F]/12'
                    : 'border-[#14213D]/10 bg-[#F7F5F0]/50 opacity-65 dark:border-white/5 dark:bg-slate-800/40'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    unlocked
                      ? 'bg-[#2A9D8F] text-white'
                      : 'bg-[#14213D]/10 text-[#14213D]/45 dark:bg-white/10 dark:text-slate-400'
                  }`}
                >
                  {unlocked ? <Award className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-sm font-bold text-[#14213D] dark:text-white">
                      {badge.title}
                    </span>
                    {unlocked && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2A9D8F]" />}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#14213D]/65 dark:text-slate-400">
                    {badge.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Leaderboard Section */}
      <div className="rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-[#D95D39]" />
            <h2 className="font-display text-xl font-bold text-[#14213D] dark:text-white">
              Top Civic Players Leaderboard
            </h2>
          </div>
          <span className="text-xs font-semibold text-[#14213D]/55 dark:text-slate-400">
            Ranked by XP
          </span>
        </div>

        <div className="space-y-2.5">
          {leaderboard.map((player, idx) => {
            const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`
            return (
              <div
                key={player.name}
                className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm transition ${
                  player.isYou
                    ? 'border-[#2A9D8F]/50 bg-[#2A9D8F]/10 font-bold dark:bg-[#2A9D8F]/15'
                    : 'border-[#14213D]/8 bg-[#F7F5F0]/60 dark:border-white/10 dark:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 text-center text-base font-extrabold">{medal}</span>
                  <div>
                    <div className="font-bold text-[#14213D] dark:text-white">
                      {player.name}
                      {player.isYou && (
                        <span className="ml-2 rounded-full bg-[#2A9D8F] px-2 py-0.5 text-[10px] font-extrabold text-white">
                          YOU
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#14213D]/55 dark:text-slate-400">
                      {player.games} games · {player.streak}d streak
                    </div>
                  </div>
                </div>
                <div className="font-display text-base font-bold text-[#D95D39] dark:text-[#E9C46A]">
                  {player.xp} XP
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
