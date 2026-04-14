import {
  ArrowRight,
  BriefcaseBusiness,
  GraduationCap,
  KeyRound,
  Mail,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'

import {
  buildDemoRedirect,
  demoAccounts,
  getDemoDefaults,
  saveDemoSession,
  validateDemoLogin,
  type DemoRole,
} from '../../app/demo-auth'
import { Page } from '../../components/layout/AppLayout'
import { InputField, SurfaceCard } from '../../components/ui/primitives'

function roleTitle(role: DemoRole) {
  return role === 'student' ? 'Student Demo' : 'Staff Demo'
}

function PrimaryButton({
  label,
  type = 'button',
  onClick,
}: {
  label: string
  type?: 'button' | 'submit'
  onClick?: () => void
}) {
  return (
    <button
      className="flex min-h-[3.5rem] w-full items-center justify-center rounded-[20px] bg-[#2563eb] px-5 py-4 text-[15px] font-semibold text-white shadow-[0_14px_28px_rgba(37,99,235,0.22)] transition-all duration-200 hover:bg-[#1d4ed8] active:scale-[0.985]"
      type={type}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

function SecondaryButton({
  label,
  onClick,
}: {
  label: string
  onClick: () => void
}) {
  return (
    <button
      className="flex min-h-[3.35rem] w-full items-center justify-center rounded-[20px] border border-slate-200 bg-white px-5 py-3.5 text-[15px] font-semibold text-slate-800 shadow-[0_8px_18px_rgba(15,23,42,0.04)] transition-all duration-200 hover:border-slate-300 active:scale-[0.985]"
      type="button"
      onClick={onClick}
    >
      {label}
    </button>
  )
}

function RoleTabs({
  value,
  onChange,
}: {
  value: DemoRole
  onChange: (value: DemoRole) => void
}) {
  return (
    <div className="rounded-[18px] bg-slate-100 p-1">
      <div className="grid grid-cols-2 gap-1">
        {[
          { label: 'Student', value: 'student' as const },
          { label: 'Staff', value: 'staff' as const },
        ].map((option) => (
          <button
            key={option.value}
            className={`min-h-11 rounded-[14px] px-4 py-2.5 text-[15px] font-medium transition-all ${
              value === option.value
                ? 'bg-white text-[#2563eb] shadow-[0_8px_18px_rgba(15,23,42,0.06)]'
                : 'text-slate-500'
            }`}
            type="button"
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function AuthScreen({ mode }: { mode: 'login' | 'signup' }) {
  const isSignup = mode === 'signup'
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const requestedRole = searchParams.get('role') === 'staff' ? 'staff' : 'student'
  const [audience, setAudience] = useState<DemoRole>(requestedRole)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    setAudience(requestedRole)
  }, [requestedRole])

  useEffect(() => {
    const defaults = getDemoDefaults(audience, mode)
    const account = demoAccounts[audience]

    setName(defaults.name || account.name)
    setEmail(defaults.email)
    setPassword(defaults.password)
    setError('')
  }, [audience, mode])

  const applyDemoCredentials = (role: DemoRole) => {
    const defaults = getDemoDefaults(role, mode)
    const account = demoAccounts[role]

    setAudience(role)
    setName(defaults.name || account.name)
    setEmail(defaults.email)
    setPassword(defaults.password)
    setError('')
  }

  const finishAuth = (role: DemoRole, provider: 'password' | 'google', displayName?: string) => {
    const account = demoAccounts[role]

    saveDemoSession({
      role,
      name: displayName?.trim() || account.name,
      email: email.trim() || account.email,
      provider,
    })

    navigate(buildDemoRedirect(role, mode))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    if (isSignup) {
      if (!name.trim() || !email.trim() || !password.trim()) {
        setError('Name, email, and password are required.')
        return
      }

      finishAuth(audience, 'password', name)
      return
    }

    if (!validateDemoLogin(audience, email, password)) {
      setError(
        `Use ${demoAccounts[audience].email} and password meridian123 for the ${audience} demo.`,
      )
      return
    }

    finishAuth(audience, 'password')
  }

  const account = demoAccounts[audience]

  return (
    <Page className="flex h-full flex-col justify-center bg-[linear-gradient(180deg,#f6f9ff_0%,#ffffff_100%)]" withBottomNav={false}>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-[5.25rem] w-[5.25rem] items-center justify-center rounded-[26px] bg-[linear-gradient(135deg,#2563eb,#1d4ed8)] text-white shadow-[0_18px_32px_rgba(37,99,235,0.2)]">
            <GraduationCap size={30} strokeWidth={2.1} />
          </div>
          <div className="space-y-2.5">
            <h1 className="font-display text-[1.95rem] font-semibold tracking-[-0.05em] text-slate-950">
              {isSignup ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="mx-auto max-w-[18.5rem] text-[15px] leading-7 text-slate-500">
              {isSignup ? 'Create your account and continue your admission journey.' : 'Sign in to continue your journey.'}
            </p>
          </div>
        </div>

        <SurfaceCard className="space-y-5 rounded-[26px] border-slate-200 bg-white p-5 shadow-[0_14px_30px_rgba(15,23,42,0.06)]" interactive={false}>
          <RoleTabs value={audience} onChange={applyDemoCredentials} />

          <div className="rounded-[20px] bg-[#f8fbff] px-4 py-3.5 text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2563eb]">Demo credentials</p>
            <p className="mt-1.5 text-[15px] font-medium text-slate-800">{roleTitle(audience)}</p>
            <p className="mt-1 text-[15px] leading-6 text-slate-500">
              {account.email} / <span className="font-semibold text-slate-700">meridian123</span>
            </p>
          </div>

          <div className="space-y-4">
            {isSignup ? (
              <InputField
                autoComplete="name"
                icon={<UserRound size={18} />}
                name="fullName"
                onChange={setName}
                placeholder="Full name"
                readOnly={false}
                value={name}
              />
            ) : null}

            <InputField
              autoComplete="email"
              icon={<Mail size={18} />}
              name="email"
              onChange={setEmail}
              placeholder="Email address"
              readOnly={false}
              type="email"
              value={email}
            />

            <InputField
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              icon={<KeyRound size={18} />}
              name="password"
              onChange={setPassword}
              placeholder="Password"
              readOnly={false}
              type="password"
              value={password}
            />
          </div>

          {!isSignup ? (
            <div className="text-left">
              <Link className="text-[15px] font-medium text-[#2563eb]" to="/auth/recovery">
                Forgot Password?
              </Link>
            </div>
          ) : null}

          {error ? (
            <div className="rounded-[18px] border border-rose-200 bg-rose-50 px-4 py-3.5 text-[14px] leading-6 text-rose-700">
              {error}
            </div>
          ) : null}

          <PrimaryButton label={isSignup ? 'Create Account' : 'Sign In'} type="submit" />

          <div className="space-y-4">
            <div className="relative text-center text-[14px] text-slate-400">
              <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-slate-200" />
              <span className="relative bg-white px-3">Or continue with</span>
            </div>

            <SecondaryButton label="Sign in with Google" onClick={() => finishAuth(audience, 'google')} />
          </div>

          <p className="text-center text-[15px] leading-6 text-slate-500">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <Link className="font-semibold text-[#2563eb]" to={isSignup ? '/auth/login' : '/auth/signup'}>
              {isSignup ? 'Sign In' : 'Sign Up'}
            </Link>
          </p>
        </SurfaceCard>

        <div className="grid grid-cols-2 gap-3">
          <SecondaryButton label="Back" onClick={() => navigate('/')} />
          <button
            className="flex min-h-13 w-full items-center justify-center gap-2 rounded-[18px] border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 shadow-[0_8px_18px_rgba(15,23,42,0.04)] transition-all duration-200 hover:border-slate-300 active:scale-[0.985]"
            type="button"
            onClick={() => navigate('/role-select')}
          >
            <span>Role Select</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </form>
    </Page>
  )
}

export function ForgotPasswordScreen() {
  const navigate = useNavigate()
  const [email, setEmail] = useState(demoAccounts.student.email)
  const [sent, setSent] = useState(false)

  return (
    <Page className="flex h-full flex-col justify-center bg-[linear-gradient(180deg,#f6f9ff_0%,#ffffff_100%)]" withBottomNav={false}>
      <div className="space-y-6">
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-[5.25rem] w-[5.25rem] items-center justify-center rounded-[26px] bg-[linear-gradient(135deg,#2563eb,#1d4ed8)] text-white shadow-[0_18px_32px_rgba(37,99,235,0.2)]">
            <Sparkles size={30} strokeWidth={2.1} />
          </div>
          <div className="space-y-2.5">
            <h1 className="font-display text-[1.95rem] font-semibold tracking-[-0.05em] text-slate-950">
              Reset Demo Access
            </h1>
            <p className="mx-auto max-w-[18.5rem] text-[15px] leading-7 text-slate-500">
              This prototype does not send real emails. Use the demo password or return to sign in.
            </p>
          </div>
        </div>

        <SurfaceCard className="space-y-5 rounded-[26px] border-slate-200 bg-white p-5 shadow-[0_14px_30px_rgba(15,23,42,0.06)]" interactive={false}>
          <InputField
            autoComplete="email"
            icon={<Mail size={18} />}
            name="recoveryEmail"
            onChange={setEmail}
            placeholder="Email address"
            readOnly={false}
            type="email"
            value={email}
          />

          {sent ? (
            <div className="rounded-[18px] border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-[14px] leading-6 text-emerald-800">
              Reset guidance sent to <span className="font-semibold">{email}</span>. Demo password: <span className="font-semibold">meridian123</span>.
            </div>
          ) : null}

          <PrimaryButton label="Send Reset Guidance" onClick={() => setSent(true)} />
          <SecondaryButton label="Back to Sign In" onClick={() => navigate('/auth/login')} />
        </SurfaceCard>
      </div>
    </Page>
  )
}

export function RoleSelectScreen() {
  const navigate = useNavigate()
  const [role, setRole] = useState<DemoRole>('student')

  return (
    <Page className="flex h-full flex-col justify-center bg-[linear-gradient(180deg,#f6f9ff_0%,#ffffff_100%)]" withBottomNav={false}>
      <div className="space-y-5">
        <div className="space-y-2.5 text-center">
          <h1 className="font-display text-[1.95rem] font-semibold tracking-[-0.05em] text-slate-950">Choose Your Role</h1>
          <p className="mx-auto max-w-[18.5rem] text-[15px] leading-7 text-slate-500">
            Preview either the student experience or the staff operations side.
          </p>
        </div>

        <div className="space-y-4">
          {[
            {
              key: 'student',
              icon: GraduationCap,
              title: 'Student',
              description: 'AI counselling, recommendations, documents, and progress tracking.',
            },
            {
              key: 'staff',
              icon: BriefcaseBusiness,
              title: 'Staff',
              description: 'Dashboard, applications, documents review, and student management.',
            },
          ].map((option) => {
            const Icon = option.icon
            const active = role === option.key

            return (
              <button
                key={option.key}
                className={`w-full rounded-[22px] border px-4 py-4 text-left transition-all ${
                  active
                    ? 'border-[#93c5fd] bg-white shadow-[0_14px_28px_rgba(37,99,235,0.08)]'
                    : 'border-slate-200 bg-white'
                }`}
                type="button"
                onClick={() => setRole(option.key as DemoRole)}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-[#eff6ff] text-[#2563eb]">
                    <Icon size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[15px] font-semibold text-slate-950">{option.title}</p>
                    <p className="text-[14px] leading-6 text-slate-500">{option.description}</p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        <SurfaceCard className="rounded-[22px] border-slate-200 bg-[#f8fbff] p-4 shadow-none" interactive={false}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2563eb]">Selected demo</p>
          <p className="mt-1.5 text-[15px] font-medium text-slate-800">{roleTitle(role)}</p>
          <p className="mt-1 text-[15px] leading-6 text-slate-500">
            {demoAccounts[role].email} / <span className="font-semibold text-slate-700">meridian123</span>
          </p>
        </SurfaceCard>

        <PrimaryButton label="Continue" onClick={() => navigate(`/auth/login?role=${role}`)} />
        <button
          className="flex min-h-11 w-full items-center justify-center py-2 text-[15px] font-medium text-slate-500 transition-colors duration-200 hover:text-slate-700"
          type="button"
          onClick={() => navigate('/auth/login')}
        >
          Back to Login
        </button>
      </div>
    </Page>
  )
}
