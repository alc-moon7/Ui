export type DemoRole = 'student' | 'staff'
export type DemoMode = 'login' | 'signup'
export type DemoProvider = 'password' | 'google'

export type DemoSession = {
  role: DemoRole
  name: string
  email: string
  provider: DemoProvider
}

type DemoAccount = {
  name: string
  email: string
  password: string
}

const sessionStorageKey = 'meridian-demo-session'

export const demoAccounts: Record<DemoRole, DemoAccount> = {
  student: {
    name: 'Nusrat Jahan',
    email: 'student@meridian-demo.com',
    password: 'meridian123',
  },
  staff: {
    name: 'Tasnim Chowdhury',
    email: 'staff@meridian-demo.com',
    password: 'meridian123',
  },
}

export function getDemoDefaults(role: DemoRole, mode: DemoMode) {
  const account = demoAccounts[role]

  return {
    name: mode === 'signup' ? account.name : '',
    email: account.email,
    password: account.password,
  }
}

export function validateDemoLogin(role: DemoRole, email: string, password: string) {
  const account = demoAccounts[role]

  return (
    email.trim().toLowerCase() === account.email.toLowerCase() &&
    password.trim() === account.password
  )
}

export function buildDemoRedirect(role: DemoRole, mode: DemoMode) {
  if (role === 'staff') return '/staff/dashboard'
  return mode === 'signup' ? '/student/profile-setup' : '/student/home'
}

export function saveDemoSession(session: DemoSession) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(sessionStorageKey, JSON.stringify(session))
}

export function readDemoSession() {
  if (typeof window === 'undefined') return null

  const raw = window.localStorage.getItem(sessionStorageKey)

  if (!raw) return null

  try {
    return JSON.parse(raw) as DemoSession
  } catch {
    return null
  }
}

export function clearDemoSession() {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(sessionStorageKey)
}
