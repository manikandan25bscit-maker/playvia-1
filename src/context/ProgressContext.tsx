import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { BadgeDef, ProgressState, QuizRecord } from '../types'

const STORAGE_KEY = 'playvia_civic_progress_v1'

const getToday = () => new Date().toISOString().slice(0, 10)

const DEFAULT_STATE: ProgressState = {
  xp: 120,
  streak: 1,
  lastActiveDate: getToday(),
  completedModules: [],
  completedScenarios: [],
  quizHistory: [],
  bookmarkedTerms: ['checks-and-balances', 'referendum'],
  darkMode: false,
  dailyChallengeDone: false,
}

export const BADGE_DEFS: BadgeDef[] = [
  {
    id: 'first-lesson',
    title: 'First Step',
    description: 'Complete your first civic learning module.',
    icon: 'BookOpen',
    condition: (s) => s.completedModules.length >= 1,
  },
  {
    id: 'module-scholar',
    title: 'Civic Scholar',
    description: 'Complete 3 or more learning modules.',
    icon: 'GraduationCap',
    condition: (s) => s.completedModules.length >= 3,
  },
  {
    id: 'decision-maker',
    title: 'Decision Maker',
    description: 'Finish your first interactive civic scenario.',
    icon: 'Scale',
    condition: (s) => s.completedScenarios.length >= 1,
  },
  {
    id: 'scenario-veteran',
    title: 'Town Steward',
    description: 'Complete all 3 civic simulations.',
    icon: 'Landmark',
    condition: (s) => s.completedScenarios.length >= 3,
  },
  {
    id: 'quiz-ace',
    title: 'Sharp Mind',
    description: 'Score 80% or higher on any civic quiz.',
    icon: 'Award',
    condition: (s) => s.quizHistory.some((q) => q.total > 0 && q.score / q.total >= 0.8),
  },
  {
    id: 'term-collector',
    title: 'Wordsmith',
    description: 'Bookmark 4 or more civic glossary terms.',
    icon: 'Bookmark',
    condition: (s) => s.bookmarkedTerms.length >= 4,
  },
]

export function getCivicRank(xp: number): {
  title: string
  level: number
  nextXp: number
  progressPct: number
} {
  const tiers = [
    { level: 1, title: 'Civic Observer', min: 0, max: 250 },
    { level: 2, title: 'Informed Neighbor', min: 250, max: 550 },
    { level: 3, title: 'Town Steward', min: 550, max: 950 },
    { level: 4, title: 'Policy Fellow', min: 950, max: 1450 },
    { level: 5, title: 'Constitutional Scholar', min: 1450, max: 2200 },
  ]
  const current = tiers.find((t) => xp < t.max) ?? tiers[tiers.length - 1]
  const span = current.max - current.min
  const progressPct = Math.min(100, Math.max(0, Math.round(((xp - current.min) / span) * 100)))
  return {
    title: current.title,
    level: current.level,
    nextXp: current.max,
    progressPct,
  }
}

interface ProgressContextValue {
  state: ProgressState
  addXp: (amount: number) => void
  completeModule: (id: string, xp: number) => boolean
  completeScenario: (id: string, xp: number) => boolean
  recordQuiz: (record: Omit<QuizRecord, 'id' | 'date'>, xp: number) => void
  toggleBookmark: (termId: string) => void
  completeDailyChallenge: () => void
  toggleDarkMode: () => void
  resetProgress: () => void
  unlockedBadges: BadgeDef[]
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    const today = getToday()
    let streak = parsed.streak ?? 1
    if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
      const prev = new Date(parsed.lastActiveDate).getTime()
      const curr = new Date(today).getTime()
      const diffDays = Math.round((curr - prev) / 86400000)
      streak = diffDays === 1 ? streak + 1 : 1
    }
    return {
      ...DEFAULT_STATE,
      ...parsed,
      streak,
      lastActiveDate: today,
      dailyChallengeDone: parsed.lastActiveDate === today ? Boolean(parsed.dailyChallengeDone) : false,
    }
  } catch {
    return DEFAULT_STATE
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(loadState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage quota errors
    }
  }, [state])

  useEffect(() => {
    const root = document.documentElement
    if (state.darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [state.darkMode])

  const addXp = (amount: number) => {
    setState((prev) => ({ ...prev, xp: prev.xp + amount }))
  }

  const completeModule = (id: string, xp: number): boolean => {
    let awarded = false
    setState((prev) => {
      if (prev.completedModules.includes(id)) return prev
      awarded = true
      return {
        ...prev,
        xp: prev.xp + xp,
        completedModules: [...prev.completedModules, id],
      }
    })
    return awarded
  }

  const completeScenario = (id: string, xp: number): boolean => {
    let awarded = false
    setState((prev) => {
      const alreadyDone = prev.completedScenarios.includes(id)
      awarded = !alreadyDone
      return {
        ...prev,
        xp: prev.xp + (alreadyDone ? Math.round(xp * 0.25) : xp),
        completedScenarios: alreadyDone
          ? prev.completedScenarios
          : [...prev.completedScenarios, id],
      }
    })
    return awarded
  }

  const recordQuiz = (record: Omit<QuizRecord, 'id' | 'date'>, xp: number) => {
    const entry: QuizRecord = {
      ...record,
      id: `${Date.now()}`,
      date: getToday(),
    }
    setState((prev) => ({
      ...prev,
      xp: prev.xp + xp,
      quizHistory: [entry, ...prev.quizHistory].slice(0, 12),
    }))
  }

  const toggleBookmark = (termId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedTerms.includes(termId)
      return {
        ...prev,
        bookmarkedTerms: exists
          ? prev.bookmarkedTerms.filter((t) => t !== termId)
          : [...prev.bookmarkedTerms, termId],
      }
    })
  }

  const completeDailyChallenge = () => {
    setState((prev) => {
      if (prev.dailyChallengeDone) return prev
      return { ...prev, xp: prev.xp + 40, dailyChallengeDone: true }
    })
  }

  const toggleDarkMode = () => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }))
  }

  const resetProgress = () => {
    setState({ ...DEFAULT_STATE, darkMode: state.darkMode })
  }

  const unlockedBadges = BADGE_DEFS.filter((b) => b.condition(state))

  return (
    <ProgressContext.Provider
      value={{
        state,
        addXp,
        completeModule,
        completeScenario,
        recordQuiz,
        toggleBookmark,
        completeDailyChallenge,
        toggleDarkMode,
        resetProgress,
        unlockedBadges,
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider')
  return ctx
}
