import { useEffect, useState } from 'react'
import {
  Award,
  BookOpen,
  Compass,
  Flame,
  HelpCircle,
  Home,
  Landmark,
  LayoutDashboard,
  LogOut,
  Moon,
  Scale,
  Sun,
  UserPlus,
} from 'lucide-react'
import { getCivicRank, useProgress } from '../context/ProgressContext'
import { getCurrentSession, logoutSession } from '../utils/auth'
import type { AuthSession } from '../utils/auth'
import type { NavTab } from '../types'

interface NavbarProps {
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  onOpenBadges: () => void
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'scenarios', label: 'Scenarios', icon: Scale },
  { id: 'quizzes', label: 'Quizzes', icon: HelpCircle },
  { id: 'glossary', label: 'Glossary', icon: Compass },
]

export function Navbar({ activeTab, onSelectTab, onOpenBadges }: NavbarProps) {
  const { state, toggleDarkMode, unlockedBadges } = useProgress()
  const rank = getCivicRank(state.xp)
  const [session, setSession] = useState<AuthSession | null>(() => getCurrentSession())

  useEffect(() => {
    const sync = () => setSession(getCurrentSession())
    window.addEventListener('playvia-auth-change', sync)
    return () => window.removeEventListener('playvia-auth-change', sync)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#14213D]/10 bg-[#F7F5F0]/88 backdrop-blur-md dark:border-white/10 dark:bg-[#0B1220]/88">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex cursor-pointer items-center gap-2.5 text-left transition hover:opacity-90"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#14213D] text-[#E9C46A] shadow-sm dark:bg-[#D95D39] dark:text-white">
              <Landmark className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-xl font-bold leading-none tracking-tight text-[#14213D] dark:text-white">
                Playvia
              </div>
              <div className="text-[10px] font-semibold tracking-[0.14em] text-[#14213D]/55 uppercase dark:text-slate-400">
                Civic Learning
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 rounded-full border border-[#14213D]/10 bg-white/75 p-1 shadow-xs md:flex dark:border-white/10 dark:bg-slate-900/75">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                    active
                      ? 'bg-[#14213D] text-white shadow-sm dark:bg-[#D95D39]'
                      : 'text-[#14213D]/70 hover:bg-[#14213D]/5 hover:text-[#14213D] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <div
              className="hidden items-center gap-1 rounded-full border border-[#D95D39]/25 bg-[#D95D39]/10 px-2.5 py-1 text-xs font-bold text-[#B94828] sm:flex dark:border-[#D95D39]/40 dark:bg-[#D95D39]/15 dark:text-[#F4A261]"
              title="Daily learning streak"
            >
              <Flame className="h-3.5 w-3.5 fill-current" />
              <span>{state.streak}d</span>
            </div>

            <button
              type="button"
              onClick={onOpenBadges}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-[#14213D]/12 bg-white px-3 py-1.5 text-xs font-bold text-[#14213D] shadow-xs transition hover:border-[#2A9D8F]/50 hover:bg-[#2A9D8F]/5 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
              title="View rank, badges, and progress"
            >
              <Award className="h-3.5 w-3.5 text-[#2A9D8F]" />
              <span>{state.xp} XP</span>
              <span className="hidden text-[#14213D]/40 lg:inline dark:text-slate-500">·</span>
              <span className="hidden text-[#14213D]/70 lg:inline dark:text-slate-300">
                Lv.{rank.level}
              </span>
              {unlockedBadges.length > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E9C46A] px-1 text-[10px] font-extrabold text-[#14213D]">
                  {unlockedBadges.length}
                </span>
              )}
            </button>

            {session ? (
              <div className="hidden items-center gap-1.5 sm:flex">
                <button
                  type="button"
                  onClick={() => onSelectTab('profile')}
                  className="cursor-pointer rounded-full border border-[#2A9D8F]/35 bg-[#2A9D8F]/10 px-3 py-1.5 text-xs font-bold text-[#1B6B61] hover:bg-[#2A9D8F]/20 dark:text-[#6EE7D8]"
                  title="Open your user profile"
                >
                  {session.user.name.split(' ')[0]}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    logoutSession()
                    onSelectTab('home')
                  }}
                  aria-label="Log out"
                  title="Log out"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-red-300/70 bg-red-50 text-red-600 hover:bg-red-100 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div className="hidden items-center gap-1.5 sm:flex">
                <button
                  type="button"
                  onClick={() => onSelectTab('profile')}
                  className="cursor-pointer rounded-full border border-[#14213D]/12 bg-white px-3 py-1.5 text-xs font-bold text-[#14213D] hover:bg-[#14213D]/5 dark:border-white/10 dark:bg-slate-900 dark:text-white"
                >
                  Profile
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTab('register')}
                  className="flex cursor-pointer items-center gap-1.5 rounded-full bg-[#D95D39] px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-[#B94828]"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>Log In</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle color theme"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#14213D]/12 bg-white text-[#14213D] shadow-xs transition hover:bg-[#14213D]/5 dark:border-white/10 dark:bg-slate-900 dark:text-[#E9C46A] dark:hover:bg-slate-800"
            >
              {state.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#14213D]/10 bg-[#F7F5F0]/95 backdrop-blur-md md:hidden dark:border-white/10 dark:bg-[#0B1220]/95">
        <div className="mx-auto grid max-w-md grid-cols-6 px-1 py-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = activeTab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`flex cursor-pointer flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold transition ${
                  active
                    ? 'text-[#D95D39] dark:text-[#E9C46A]'
                    : 'text-[#14213D]/60 dark:text-slate-400'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
