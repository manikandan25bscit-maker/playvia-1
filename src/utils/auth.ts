export interface AuthUser {
  name: string
  email: string
  createdAt: string
}

interface StoredAccount extends AuthUser {
  salt: string
  passwordHash: string
}

export interface AuthSession {
  token: string
  user: AuthUser
  loggedInAt: string
}

const ACCOUNTS_KEY = 'playvia_accounts_v1'
const SESSION_KEY = 'playvia_session_v1'

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export function generateSalt(): string {
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  return toHex(bytes.buffer)
}

function generateSessionToken(): string {
  const bytes = new Uint8Array(24)
  crypto.getRandomValues(bytes)
  return toHex(bytes.buffer)
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return toHex(digest)
}

function loadAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY)
    return raw ? (JSON.parse(raw) as StoredAccount[]) : []
  } catch {
    return []
  }
}

function saveAccounts(accounts: StoredAccount[]) {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
  } catch {
    // Ignore storage quota errors
  }
}

export function getCurrentSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as AuthSession) : null
  } catch {
    return null
  }
}

export function logoutSession(): void {
  try {
    localStorage.removeItem(SESSION_KEY)
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new Event('playvia-auth-change'))
}

function createSession(account: StoredAccount): AuthSession {
  const session: AuthSession = {
    token: generateSessionToken(),
    user: {
      name: account.name,
      email: account.email,
      createdAt: account.createdAt,
    },
    loggedInAt: new Date().toISOString(),
  }
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new Event('playvia-auth-change'))
  return session
}

export async function registerAccount(
  name: string,
  email: string,
  password: string,
): Promise<{ ok: true; session: AuthSession } | { ok: false; error: string }> {
  const normalizedEmail = email.trim().toLowerCase()
  const accounts = loadAccounts()

  if (accounts.some((a) => a.email === normalizedEmail)) {
    return { ok: false, error: 'An account with this email already exists. Please log in.' }
  }

  const salt = generateSalt()
  const passwordHash = await hashPassword(password, salt)
  const account: StoredAccount = {
    name: name.trim(),
    email: normalizedEmail,
    createdAt: new Date().toISOString().slice(0, 10),
    salt,
    passwordHash,
  }

  saveAccounts([...accounts, account])
  const session = createSession(account)
  return { ok: true, session }
}

export async function loginAccount(
  email: string,
  password: string,
): Promise<{ ok: true; session: AuthSession } | { ok: false; error: string }> {
  const normalizedEmail = email.trim().toLowerCase()
  const accounts = loadAccounts()
  const account = accounts.find((a) => a.email === normalizedEmail)

  if (!account) {
    return { ok: false, error: 'Invalid email or password.' }
  }

  const attemptedHash = await hashPassword(password, account.salt)
  if (attemptedHash !== account.passwordHash) {
    return { ok: false, error: 'Invalid email or password.' }
  }

  const session = createSession(account)
  return { ok: true, session }
}

export async function resetPassword(
  email: string,
  newPassword: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const normalizedEmail = email.trim().toLowerCase()
  const accounts = loadAccounts()
  const idx = accounts.findIndex((a) => a.email === normalizedEmail)

  if (idx === -1) {
    return { ok: false, error: 'No account found with that email address.' }
  }

  const salt = generateSalt()
  const passwordHash = await hashPassword(newPassword, salt)
  const updated = [...accounts]
  updated[idx] = { ...updated[idx], salt, passwordHash }
  saveAccounts(updated)
  return { ok: true }
}

export function loginWithGoogleDemo(name: string, email: string): AuthSession {
  const normalizedEmail = email.trim().toLowerCase()
  const accounts = loadAccounts()
  let account = accounts.find((a) => a.email === normalizedEmail)

  if (!account) {
    account = {
      name: name.trim() || 'Google Learner',
      email: normalizedEmail,
      createdAt: new Date().toISOString().slice(0, 10),
      salt: 'google-oauth-demo',
      passwordHash: 'google-oauth-managed',
    }
    saveAccounts([...accounts, account])
  }

  return createSession(account)
}
