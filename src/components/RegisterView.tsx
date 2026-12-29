import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Landmark,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react'

interface RegisterViewProps {
  onComplete: () => void
}

interface StoredUser {
  name: string
  email: string
  createdAt: string
}

const USER_STORAGE_KEY = 'playvia_user_v1'

function getPasswordStrength(password: string): { label: string; color: string; pct: number } {
  if (!password) return { label: '', color: '#94A3B8', pct: 0 }
  let score = 0
  if (password.length >= 6) score += 1
  if (password.length >= 10) score += 1
  if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score += 1
  if (/[^A-Za-z0-9]/.test(password)) score += 1

  if (score <= 1) return { label: 'Weak', color: '#EF4444', pct: 25 }
  if (score === 2) return { label: 'Fair', color: '#F59E0B', pct: 50 }
  if (score === 3) return { label: 'Good', color: '#2A9D8F', pct: 75 }
  return { label: 'Strong', color: '#10B981', pct: 100 }
}

export function RegisterView({ onComplete }: RegisterViewProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [registeredUser, setRegisteredUser] = useState<StoredUser | null>(() => {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY)
      return raw ? (JSON.parse(raw) as StoredUser) : null
    } catch {
      return null
    }
  })

  const strength = getPasswordStrength(password)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    if (trimmedName.length < 2) {
      setError('Please enter your full name (at least 2 characters).')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }

    setError(null)
    const user: StoredUser = {
      name: trimmedName,
      email: trimmedEmail,
      createdAt: new Date().toISOString().slice(0, 10),
    }
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
    } catch {
      // Ignore storage errors
    }
    setRegisteredUser(user)
    setPassword('')
  }

  const handleSignOut = () => {
    try {
      localStorage.removeItem(USER_STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
    setRegisteredUser(null)
    setName('')
    setEmail('')
    setPassword('')
  }

  if (registeredUser) {
    return (
      <div className="mx-auto max-w-md animate-fade-in-up py-6">
        <div className="rounded-3xl border border-[#2A9D8F]/35 bg-white p-8 text-center shadow-lg dark:border-[#2A9D8F]/30 dark:bg-slate-900">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2A9D8F]/15 text-[#2A9D8F]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="font-display mt-4 text-2xl font-bold text-[#14213D] dark:text-white">
            Welcome to Playvia, {registeredUser.name}!
          </h1>
          <p className="mt-2 text-sm text-[#14213D]/70 dark:text-slate-400">
            Your learner profile ({registeredUser.email}) is saved locally in your browser.
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#D95D39] to-[#FF6B4A] px-5 py-3 text-sm font-extrabold text-white shadow-md hover:brightness-110"
            >
              <span>Enter Playvia Arena</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="cursor-pointer rounded-2xl border border-[#14213D]/12 px-5 py-2.5 text-xs font-bold text-[#14213D]/70 hover:bg-[#14213D]/5 dark:border-white/15 dark:text-slate-300"
            >
              Switch / Register Different Account
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl animate-fade-in-up py-4">
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#14213D]/10 bg-white shadow-xl md:grid-cols-12 dark:border-white/10 dark:bg-slate-900">
        {/* Left Visual Panel */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-[#0D1528] p-8 text-white md:col-span-5">
          <div className="gaming-mesh pointer-events-none absolute inset-0 opacity-50" />
          <div className="gaming-glow pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-[#2A9D8F]/35 blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D95D39] text-white shadow-md">
              <Landmark className="h-6 w-6" />
            </div>
            <h2 className="font-display mt-5 text-3xl font-bold leading-tight">
              Join the Civic Arena.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Create your free Playvia profile to track XP, unlock civic badges, and save your
              simulation outcomes.
            </p>
          </div>

          <div className="relative z-10 mt-8 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs text-slate-300">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#2A9D8F]" />
            <span>Demo registration — stored locally on your device. No external servers used.</span>
          </div>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-7 sm:p-9 md:col-span-7" noValidate>
          <div>
            <p className="text-xs font-extrabold tracking-[0.14em] text-[#D95D39] uppercase">
              Create Account
            </p>
            <h1 className="font-display mt-1 text-2xl font-bold text-[#14213D] sm:text-3xl dark:text-white">
              Register for Playvia
            </h1>
          </div>

          {error && (
            <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-300">
              {error}
            </div>
          )}

          {/* Full Name */}
          <div>
            <label
              htmlFor="register-name"
              className="mb-1.5 block text-xs font-bold text-[#14213D]/80 dark:text-slate-300"
            >
              Full Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#14213D]/40 dark:text-slate-400" />
              <input
                id="register-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aanya Sharma"
                className="w-full rounded-2xl border border-[#14213D]/15 bg-[#F7F5F0]/70 py-3 pr-4 pl-10 text-sm text-[#14213D] placeholder:text-[#14213D]/40 focus:border-[#D95D39] focus:outline-none dark:border-white/10 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="register-email"
              className="mb-1.5 block text-xs font-bold text-[#14213D]/80 dark:text-slate-300"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#14213D]/40 dark:text-slate-400" />
              <input
                id="register-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-[#14213D]/15 bg-[#F7F5F0]/70 py-3 pr-4 pl-10 text-sm text-[#14213D] placeholder:text-[#14213D]/40 focus:border-[#D95D39] focus:outline-none dark:border-white/10 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="register-password"
              className="mb-1.5 block text-xs font-bold text-[#14213D]/80 dark:text-slate-300"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#14213D]/40 dark:text-slate-400" />
              <input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full rounded-2xl border border-[#14213D]/15 bg-[#F7F5F0]/70 py-3 pr-11 pl-10 text-sm text-[#14213D] placeholder:text-[#14213D]/40 focus:border-[#D95D39] focus:outline-none dark:border-white/10 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((s) => !s)}
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#14213D]/50 hover:text-[#14213D] dark:text-slate-400 dark:hover:text-white"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {password.length > 0 && (
              <div className="mt-2">
                <div className="mb-1 flex justify-between text-[11px] font-bold">
                  <span className="text-[#14213D]/55 dark:text-slate-400">Password strength</span>
                  <span style={{ color: strength.color }}>{strength.label}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#14213D]/10 dark:bg-white/10">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${strength.pct}%`, backgroundColor: strength.color }}
                  />
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#D95D39] to-[#FF6B4A] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_25px_-8px_rgba(217,93,57,0.65)] hover:brightness-110"
          >
            <span>Create Free Account</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  )
}
