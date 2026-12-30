import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Landmark,
  Lock,
  LogIn,
  LogOut,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react'
import {
  getCurrentSession,
  loginAccount,
  loginWithGoogleDemo,
  logoutSession,
  registerAccount,
  resetPassword,
} from '../utils/auth'
import type { AuthSession } from '../utils/auth'

interface RegisterViewProps {
  onComplete: () => void
}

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
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [session, setSession] = useState<AuthSession | null>(() => getCurrentSession())

  const strength = getPasswordStrength(password)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccessMsg(null)
    const trimmedEmail = email.trim()

    if (mode === 'register' && name.trim().length < 2) {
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

    setSubmitting(true)
    try {
      if (mode === 'forgot') {
        const res = await resetPassword(trimmedEmail, password)
        if (!res.ok) {
          setError(res.error)
        } else {
          setSuccessMsg('Password updated! You can now log in with your new password.')
          setMode('login')
          setPassword('')
        }
        return
      }

      const result =
        mode === 'register'
          ? await registerAccount(name, trimmedEmail, password)
          : await loginAccount(trimmedEmail, password)

      if (!result.ok) {
        setError(result.error)
      } else {
        setSession(result.session)
        setPassword('')
        onComplete()
      }
    } finally {
      setSubmitting(false)
    }
  }

  const handleLogout = () => {
    logoutSession()
    setSession(null)
    setName('')
    setEmail('')
    setPassword('')
    setError(null)
  }

  if (session) {
    return (
      <div className="mx-auto max-w-md animate-fade-in-up py-6">
        <div className="rounded-3xl border border-[#2A9D8F]/35 bg-white p-8 text-center shadow-lg dark:border-[#2A9D8F]/30 dark:bg-slate-900">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2A9D8F]/15 text-[#2A9D8F]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="font-display mt-4 text-2xl font-bold text-[#14213D] dark:text-white">
            Signed in as {session.user.name}
          </h1>
          <p className="mt-1.5 text-sm text-[#14213D]/70 dark:text-slate-400">
            {session.user.email}
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#2A9D8F]/10 px-3 py-1 text-[11px] font-bold text-[#2A9D8F]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Active encrypted session</span>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#D95D39] to-[#FF6B4A] px-5 py-3 text-sm font-extrabold text-white shadow-md hover:brightness-110"
            >
              <span>Continue to Playvia Arena</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-red-300 bg-red-50 px-5 py-2.5 text-xs font-bold text-red-700 hover:bg-red-100 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Log Out Securely</span>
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
              {mode === 'login' ? 'Welcome back.' : 'Join the Civic Arena.'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {mode === 'login'
                ? 'Log in to pick up your XP, badges, and civic simulations right where you left off.'
                : 'Create your free Playvia profile with salted SHA-256 password hashing.'}
            </p>
          </div>

          <div className="relative z-10 mt-8 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs text-slate-300">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#2A9D8F]" />
            <span>
              Passwords are salted &amp; hashed with Web Crypto SHA-256 — never stored in plain
              text.
            </span>
          </div>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-7 sm:p-9 md:col-span-7" noValidate>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold tracking-[0.14em] text-[#D95D39] uppercase">
                {mode === 'login' ? 'Account Access' : 'Create Account'}
              </p>
              <h1 className="font-display mt-1 text-2xl font-bold text-[#14213D] sm:text-3xl dark:text-white">
                {mode === 'login' ? 'Log In' : 'Sign Up'}
              </h1>
            </div>

            <div className="inline-flex rounded-full border border-[#14213D]/10 bg-[#F7F5F0] p-1 dark:border-white/10 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMode('login')
                  setError(null)
                }}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition ${
                  mode === 'login'
                    ? 'bg-[#14213D] text-white dark:bg-[#D95D39]'
                    : 'text-[#14213D]/65 dark:text-slate-300'
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register')
                  setError(null)
                }}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition ${
                  mode === 'register'
                    ? 'bg-[#14213D] text-white dark:bg-[#D95D39]'
                    : 'text-[#14213D]/65 dark:text-slate-300'
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-300">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="rounded-xl border border-[#2A9D8F]/40 bg-[#2A9D8F]/10 px-4 py-2.5 text-xs font-semibold text-[#1B6B61] dark:text-[#6EE7D8]">
              {successMsg}
            </div>
          )}

          {/* Full Name (Register only) */}
          {mode === 'register' && (
            <div>
              <label
                htmlFor="auth-name"
                className="mb-1.5 block text-xs font-bold text-[#14213D]/80 dark:text-slate-300"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#14213D]/40 dark:text-slate-400" />
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aanya Sharma"
                  className="w-full rounded-2xl border border-[#14213D]/15 bg-[#F7F5F0]/70 py-3 pr-4 pl-10 text-sm text-[#14213D] placeholder:text-[#14213D]/40 focus:border-[#D95D39] focus:outline-none dark:border-white/10 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div>
            <label
              htmlFor="auth-email"
              className="mb-1.5 block text-xs font-bold text-[#14213D]/80 dark:text-slate-300"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#14213D]/40 dark:text-slate-400" />
              <input
                id="auth-email"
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
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="auth-password"
                className="block text-xs font-bold text-[#14213D]/80 dark:text-slate-300"
              >
                {mode === 'forgot' ? 'New Password' : 'Password'}
              </label>
              {mode === 'login' && (
                <button
                  type="button"
                  onClick={() => {
                    setMode('forgot')
                    setError(null)
                    setSuccessMsg(null)
                    setPassword('')
                  }}
                  className="cursor-pointer text-xs font-bold text-[#D95D39] hover:underline"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#14213D]/40 dark:text-slate-400" />
              <input
                id="auth-password"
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

            {mode === 'register' && password.length > 0 && (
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
            disabled={submitting}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#D95D39] to-[#FF6B4A] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_25px_-8px_rgba(217,93,57,0.65)] hover:brightness-110 disabled:opacity-60"
          >
            {mode === 'login' ? (
              <>
                <LogIn className="h-4 w-4" />
                <span>{submitting ? 'Verifying...' : 'Log In'}</span>
              </>
            ) : mode === 'forgot' ? (
              <>
                <Lock className="h-4 w-4" />
                <span>{submitting ? 'Updating...' : 'Reset Password'}</span>
              </>
            ) : (
              <>
                <span>{submitting ? 'Creating account...' : 'Create Free Account'}</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>

          {mode !== 'forgot' && (
            <>
              <div className="flex items-center gap-3 text-[11px] font-bold text-[#14213D]/40 uppercase dark:text-slate-500">
                <div className="h-px flex-1 bg-[#14213D]/10 dark:bg-white/10" />
                <span>or</span>
                <div className="h-px flex-1 bg-[#14213D]/10 dark:bg-white/10" />
              </div>

              <button
                type="button"
                onClick={() => {
                  const gEmail = email.trim() || 'playvia.learner@gmail.com'
                  const gName = name.trim() || 'Google Learner'
                  const nextSession = loginWithGoogleDemo(gName, gEmail)
                  setSession(nextSession)
                  onComplete()
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-[#14213D]/15 bg-white px-6 py-3 text-sm font-bold text-[#14213D] shadow-xs transition hover:bg-[#F7F5F0] dark:border-white/15 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 10.2v3.9h5.5c-.2 1.2-1.5 3.6-5.5 3.6-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 2.8 14.7 1.8 12 1.8 6.4 1.8 1.8 6.4 1.8 12S6.4 22.2 12 22.2c6.9 0 9.6-4.8 9.6-7.3 0-.5-.1-.9-.1-1.3H12z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  )
}
