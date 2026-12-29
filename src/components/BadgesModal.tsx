import {
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Landmark,
  Lock,
  RotateCcw,
  Scale,
  X,
} from 'lucide-react'
import { BADGE_DEFS, getCivicRank, useProgress } from '../context/ProgressContext'

interface BadgesModalProps {
  open: boolean
  onClose: () => void
}

const ICON_MAP: Record<string, typeof Award> = {
  BookOpen,
  GraduationCap,
  Scale,
  Landmark,
  Award,
  Bookmark,
}

export function BadgesModal({ open, onClose }: BadgesModalProps) {
  const { state, unlockedBadges, resetProgress } = useProgress()

  if (!open) return null

  const rank = getCivicRank(state.xp)
  const unlockedIds = new Set(unlockedBadges.map((b) => b.id))

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14213D]/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="animate-fade-in-up max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#14213D]/10 bg-[#F7F5F0] p-6 shadow-2xl sm:p-7 dark:border-white/10 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-[#D95D39] uppercase">
              Your Civic Record
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#14213D] dark:text-white">
              {rank.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#14213D]/10 bg-white text-[#14213D] transition hover:bg-[#14213D]/5 dark:border-white/10 dark:bg-slate-800 dark:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Rank Progress Card */}
        <div className="mb-6 rounded-2xl bg-[#14213D] p-5 text-white shadow-sm dark:bg-slate-800">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold text-[#E9C46A]">Level {rank.level}</span>
              <div className="mt-0.5 text-2xl font-extrabold">{state.xp} XP</div>
            </div>
            <div className="text-right text-xs text-white/75">
              <div>Next tier at</div>
              <div className="font-bold text-white">{rank.nextXp} XP</div>
            </div>
          </div>
          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-[#E9C46A] transition-all duration-500"
              style={{ width: `${rank.progressPct}%` }}
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-center text-xs">
            <div>
              <div className="text-lg font-extrabold">{state.completedModules.length}/5</div>
              <div className="text-white/70">Modules</div>
            </div>
            <div>
              <div className="text-lg font-extrabold">{state.completedScenarios.length}/3</div>
              <div className="text-white/70">Scenarios</div>
            </div>
            <div>
              <div className="text-lg font-extrabold">{state.quizHistory.length}</div>
              <div className="text-white/70">Quizzes Taken</div>
            </div>
          </div>
        </div>

        {/* Badges Grid */}
        <h3 className="font-display mb-3 text-lg font-bold text-[#14213D] dark:text-white">
          Badges ({unlockedBadges.length} / {BADGE_DEFS.length})
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {BADGE_DEFS.map((badge) => {
            const Icon = ICON_MAP[badge.icon] ?? Award
            const unlocked = unlockedIds.has(badge.id)
            return (
              <div
                key={badge.id}
                className={`flex items-start gap-3 rounded-2xl border p-3.5 transition ${
                  unlocked
                    ? 'border-[#2A9D8F]/35 bg-white shadow-xs dark:border-[#2A9D8F]/40 dark:bg-slate-800/90'
                    : 'border-[#14213D]/10 bg-white/50 opacity-65 dark:border-white/5 dark:bg-slate-800/40'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    unlocked
                      ? 'bg-[#2A9D8F]/15 text-[#2A9D8F]'
                      : 'bg-[#14213D]/10 text-[#14213D]/45 dark:bg-white/10 dark:text-slate-400'
                  }`}
                >
                  {unlocked ? <Icon className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-[#14213D] dark:text-white">
                      {badge.title}
                    </span>
                    {unlocked && <CheckCircle2 className="h-3.5 w-3.5 text-[#2A9D8F]" />}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#14213D]/65 dark:text-slate-400">
                    {badge.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Recent Quiz Scores */}
        {state.quizHistory.length > 0 && (
          <div className="mt-6">
            <h3 className="font-display mb-2.5 text-lg font-bold text-[#14213D] dark:text-white">
              Recent Quizzes
            </h3>
            <div className="space-y-2">
              {state.quizHistory.slice(0, 4).map((q) => (
                <div
                  key={q.id}
                  className="flex items-center justify-between rounded-xl border border-[#14213D]/10 bg-white px-3.5 py-2.5 text-sm dark:border-white/10 dark:bg-slate-800"
                >
                  <div>
                    <span className="font-semibold text-[#14213D] dark:text-white">{q.topic}</span>
                    <span className="ml-2 text-xs text-[#14213D]/50 dark:text-slate-400">
                      {q.date}
                    </span>
                  </div>
                  <span className="font-bold text-[#2A9D8F]">
                    {q.score}/{q.total} ({Math.round((q.score / q.total) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Reset */}
        <div className="mt-6 flex items-center justify-between border-t border-[#14213D]/10 pt-4 dark:border-white/10">
          <span className="text-xs text-[#14213D]/55 dark:text-slate-400">
            Progress is saved locally in your browser.
          </span>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all local Playvia XP, modules, and quiz progress?')) {
                resetProgress()
              }
            }}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-red-300 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Progress</span>
          </button>
        </div>
      </div>
    </div>
  )
}
