import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Award,
  CheckCircle2,
  Flame,
  LogOut,
  MapPin,
  Save,
  User,
  UserPlus,
} from 'lucide-react'
import { BADGE_DEFS, getCivicRank, useProgress } from '../context/ProgressContext'
import { getCurrentSession, logoutSession } from '../utils/auth'
import type { NavTab } from '../types'

interface ProfileViewProps {
  onSelectTab: (tab: NavTab) => void
}

interface UserProfileInfo {
  displayName: string
  bio: string
  location: string
  ageGroup: string
  favoriteTopic: string
}

const AGE_GROUPS = ['Under 18', '18–24', '25–34', '35–49', '50+']
const CIVIC_TOPICS = ['Government', 'Elections', 'Rights & Law', 'Local Civics', 'Media Literacy']

function getProfileKey(email?: string): string {
  return email ? `playvia_profile_v1_${email.toLowerCase()}` : 'playvia_profile_guest_v1'
}

function loadProfile(email?: string, fallbackName?: string): UserProfileInfo {
  try {
    const raw = localStorage.getItem(getProfileKey(email))
    if (raw) return JSON.parse(raw) as UserProfileInfo
  } catch {
    // Ignore storage errors
  }
  return {
    displayName: fallbackName ?? 'Civic Explorer',
    bio: '',
    location: '',
    ageGroup: '18–24',
    favoriteTopic: 'Local Civics',
  }
}

export function ProfileView({ onSelectTab }: ProfileViewProps) {
  const { state, unlockedBadges } = useProgress()
  const session = getCurrentSession()
  const rank = getCivicRank(state.xp)

  const [profile, setProfile] = useState<UserProfileInfo>(() =>
    loadProfile(session?.user.email, session?.user.name),
  )
  const [savedNotice, setSavedNotice] = useState(false)

  const initials = (profile.displayName || 'CE')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('')

  const handleSave = (e: FormEvent) => {
    e.preventDefault()
    try {
      localStorage.setItem(getProfileKey(session?.user.email), JSON.stringify(profile))
    } catch {
      // Ignore storage errors
    }
    setSavedNotice(true)
    window.setTimeout(() => setSavedNotice(false), 2500)
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 animate-fade-in-up">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1528] p-7 text-white shadow-lg sm:p-8">
        <div className="gaming-mesh pointer-events-none absolute inset-0 opacity-45" />
        <div className="gaming-glow pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-[#2A9D8F]/30 blur-3xl" />

        <div className="relative z-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E9C46A] to-[#D95D39] text-2xl font-extrabold text-[#14213D] shadow-md">
              {initials}
            </div>
            <div>
              <span className="text-xs font-bold tracking-wider text-[#E9C46A] uppercase">
                Level {rank.level} · {rank.title}
              </span>
              <h1 className="font-display text-2xl font-bold sm:text-3xl">
                {profile.displayName || 'Civic Explorer'}
              </h1>
              <p className="mt-0.5 text-xs text-slate-300">
                {session ? session.user.email : 'Guest profile (saved locally)'}
                {profile.location ? ` · ${profile.location}` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {session ? (
              <button
                type="button"
                onClick={() => {
                  logoutSession()
                  onSelectTab('home')
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-red-500/80"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Log Out</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSelectTab('register')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#D95D39] px-4 py-2 text-xs font-bold text-white hover:bg-[#B94828]"
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>Log In / Sign Up</span>
              </button>
            )}
          </div>
        </div>

        {/* Mini Stats */}
        <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 sm:grid-cols-4">
          <div className="rounded-2xl bg-white/5 p-3">
            <div className="text-[11px] font-semibold text-slate-400">Total XP</div>
            <div className="mt-0.5 text-xl font-extrabold text-[#E9C46A]">{state.xp}</div>
          </div>
          <div className="rounded-2xl bg-white/5 p-3">
            <div className="text-[11px] font-semibold text-slate-400">Streak</div>
            <div className="mt-0.5 flex items-center gap-1 text-xl font-extrabold">
              <Flame className="h-4 w-4 fill-[#FF6B4A] text-[#FF6B4A]" />
              {state.streak}d
            </div>
          </div>
          <div className="rounded-2xl bg-white/5 p-3">
            <div className="text-[11px] font-semibold text-slate-400">Modules</div>
            <div className="mt-0.5 text-xl font-extrabold">{state.completedModules.length}/5</div>
          </div>
          <div className="rounded-2xl bg-white/5 p-3">
            <div className="text-[11px] font-semibold text-slate-400">Badges</div>
            <div className="mt-0.5 flex items-center gap-1 text-xl font-extrabold">
              <Award className="h-4 w-4 text-[#2A9D8F]" />
              {unlockedBadges.length}/{BADGE_DEFS.length}
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information Form */}
      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold tracking-[0.14em] text-[#2A9D8F] uppercase">
              Personal Information
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#14213D] dark:text-white">
              Edit Your Profile
            </h2>
          </div>
          {savedNotice && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#2A9D8F]/15 px-3 py-1 text-xs font-bold text-[#2A9D8F]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Profile saved!
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="profile-name"
              className="mb-1.5 block text-xs font-bold text-[#14213D]/80 dark:text-slate-300"
            >
              Display Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#14213D]/40 dark:text-slate-400" />
              <input
                id="profile-name"
                type="text"
                value={profile.displayName}
                onChange={(e) => setProfile((p) => ({ ...p, displayName: e.target.value }))}
                placeholder="Your name"
                className="w-full rounded-2xl border border-[#14213D]/15 bg-[#F7F5F0]/70 py-2.5 pr-4 pl-10 text-sm text-[#14213D] focus:border-[#D95D39] focus:outline-none dark:border-white/10 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="profile-location"
              className="mb-1.5 block text-xs font-bold text-[#14213D]/80 dark:text-slate-300"
            >
              City / Region
            </label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#14213D]/40 dark:text-slate-400" />
              <input
                id="profile-location"
                type="text"
                value={profile.location}
                onChange={(e) => setProfile((p) => ({ ...p, location: e.target.value }))}
                placeholder="e.g. Bengaluru, India"
                className="w-full rounded-2xl border border-[#14213D]/15 bg-[#F7F5F0]/70 py-2.5 pr-4 pl-10 text-sm text-[#14213D] focus:border-[#D95D39] focus:outline-none dark:border-white/10 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="profile-age"
              className="mb-1.5 block text-xs font-bold text-[#14213D]/80 dark:text-slate-300"
            >
              Age Group
            </label>
            <select
              id="profile-age"
              value={profile.ageGroup}
              onChange={(e) => setProfile((p) => ({ ...p, ageGroup: e.target.value }))}
              className="w-full rounded-2xl border border-[#14213D]/15 bg-[#F7F5F0]/70 px-4 py-2.5 text-sm text-[#14213D] focus:border-[#D95D39] focus:outline-none dark:border-white/10 dark:bg-slate-800 dark:text-white"
            >
              {AGE_GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="profile-topic"
              className="mb-1.5 block text-xs font-bold text-[#14213D]/80 dark:text-slate-300"
            >
              Favorite Civic Topic
            </label>
            <select
              id="profile-topic"
              value={profile.favoriteTopic}
              onChange={(e) => setProfile((p) => ({ ...p, favoriteTopic: e.target.value }))}
              className="w-full rounded-2xl border border-[#14213D]/15 bg-[#F7F5F0]/70 px-4 py-2.5 text-sm text-[#14213D] focus:border-[#D95D39] focus:outline-none dark:border-white/10 dark:bg-slate-800 dark:text-white"
            >
              {CIVIC_TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="profile-bio"
            className="mb-1.5 block text-xs font-bold text-[#14213D]/80 dark:text-slate-300"
          >
            Short Bio / Civic Goal
          </label>
          <textarea
            id="profile-bio"
            rows={3}
            value={profile.bio}
            onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
            placeholder="What local or global civic issue excites you most?"
            className="w-full rounded-2xl border border-[#14213D]/15 bg-[#F7F5F0]/70 px-4 py-3 text-sm text-[#14213D] focus:border-[#D95D39] focus:outline-none dark:border-white/10 dark:bg-slate-800 dark:text-white"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#14213D] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#D95D39] dark:bg-[#D95D39] dark:hover:bg-[#B94828]"
          >
            <Save className="h-4 w-4" />
            <span>Save Profile</span>
          </button>
        </div>
      </form>
    </div>
  )
}
