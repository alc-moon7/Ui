import { ArrowLeft, Bookmark, Bot, BriefcaseBusiness, FileSearch, House, LayoutGrid, Search, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'

import { cn } from '../../utils/cn'

type NavItem = {
  label: string
  to: string
  icon: typeof House
}

const studentNavItems: NavItem[] = [
  { label: 'Home', to: '/student/home', icon: House },
  { label: 'Matches', to: '/student/recommendations', icon: Search },
  { label: 'AI', to: '/student/ai-chat', icon: Bot },
  { label: 'Saved', to: '/student/saved', icon: Bookmark },
  { label: 'Progress', to: '/student/progress', icon: LayoutGrid },
]

const staffNavItems: NavItem[] = [
  { label: 'Dashboard', to: '/staff/dashboard', icon: House },
  { label: 'Apps', to: '/staff/applications', icon: BriefcaseBusiness },
  { label: 'Docs', to: '/staff/documents', icon: FileSearch },
  { label: 'Students', to: '/staff/students', icon: Users },
]

export function DeviceShell() {
  const location = useLocation()

  return (
    <div className="h-dvh overflow-hidden bg-[var(--app-shell-bg)] px-0 md:px-4 md:py-6 lg:px-6 lg:py-8">
      <div className="mx-auto flex h-full items-center justify-center">
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          <div className="absolute left-1/2 top-[42%] h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-200/24 blur-3xl" />
          <div className="absolute left-[52%] top-[58%] h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-100/20 blur-3xl" />
        </div>

        <div className="relative w-full md:max-w-[calc(var(--device-frame-width)+1.5rem)]">
          <div className="pointer-events-none absolute -right-2 top-30 hidden h-20 w-1 rounded-full bg-slate-900/14 md:block" />
          <div className="pointer-events-none absolute -right-2 top-56 hidden h-12 w-1 rounded-full bg-slate-900/14 md:block" />
          <div className="pointer-events-none absolute -left-2 top-36 hidden h-14 w-1 rounded-full bg-slate-900/14 md:block" />

          <div className="relative h-dvh overflow-hidden bg-white md:mx-auto md:h-[var(--device-frame-height)] md:w-[var(--device-frame-width)] md:rounded-[calc(var(--radius-device)+0.4rem)] md:border md:border-white/85 md:bg-[linear-gradient(180deg,#111827,#0f172a)] md:p-1.5 md:shadow-[var(--shadow-device)]">
            <div className="pointer-events-none absolute inset-1.5 hidden rounded-[calc(var(--radius-device)+0.12rem)] bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0))] md:block" />
            <div className="relative h-full overflow-hidden bg-white md:rounded-[var(--radius-device)] md:ring-1 md:ring-black/4">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-30 bg-[radial-gradient(circle_at_top,rgba(18,59,138,0.1),transparent_58%)]" />
              <div className="pointer-events-none absolute inset-x-0 top-0 z-40 hidden justify-center pt-3 md:flex">
                <div className="flex h-7 w-38 items-center justify-center rounded-full border border-white/5 bg-black/92 shadow-[0_10px_24px_rgba(0,0,0,0.24)]">
                  <div className="mr-2 h-1.5 w-10 rounded-full bg-slate-700" />
                  <div className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                </div>
              </div>
              <div className="pointer-events-none absolute inset-x-[4.25rem] top-0 hidden h-14 bg-[linear-gradient(180deg,rgba(255,255,255,0.1),transparent)] md:block" />
              <div key={location.pathname} className="relative z-10 hide-scrollbar h-full overflow-y-auto overscroll-y-contain">
                <Outlet />
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 hidden rounded-[calc(var(--radius-device)+0.4rem)] ring-1 ring-slate-950/8 md:block" />
          </div>

          <div className="pointer-events-none absolute inset-x-8 bottom-[-1.25rem] hidden h-10 rounded-[999px] bg-slate-900/14 blur-2xl md:block" />
        </div>
      </div>
    </div>
  )
}

export function StudentLayout() {
  const location = useLocation()

  return (
    <div className="relative h-full overflow-hidden bg-[linear-gradient(180deg,rgba(241,246,255,0.85),rgba(250,247,241,0.92)_42%,#f8fafc_100%)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,rgba(35,103,240,0.22),transparent_65%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.22))]" />
      <div key={location.pathname} className="relative z-10 hide-scrollbar h-full overflow-y-auto overscroll-y-contain">
        <Outlet />
      </div>
      <BottomNav items={studentNavItems} />
    </div>
  )
}

export function StaffLayout() {
  const location = useLocation()

  return (
    <div className="relative h-full overflow-hidden bg-[linear-gradient(180deg,rgba(232,240,255,0.88),rgba(248,244,238,0.96)_38%,#f8fafc_100%)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.12),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.2))]" />
      <div key={location.pathname} className="relative z-10 hide-scrollbar h-full overflow-y-auto overscroll-y-contain">
        <Outlet />
      </div>
      <BottomNav items={staffNavItems} />
    </div>
  )
}

export function Page({
  children,
  className,
  withBottomNav = true,
}: {
  children: ReactNode
  className?: string
  withBottomNav?: boolean
}) {
  return (
    <motion.main
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'relative z-10 min-h-full px-[var(--space-screen-x)] pt-[calc(var(--safe-top)+var(--space-screen-y))]',
        withBottomNav
          ? 'pb-[calc(var(--safe-bottom)+6.5rem)]'
          : 'pb-[calc(var(--safe-bottom)+2rem)]',
        className,
      )}
      initial={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  )
}

export function TopBar({
  title,
  subtitle,
  back,
  right,
}: {
  title: string
  subtitle?: string
  back?: boolean
  right?: ReactNode
}) {
  const navigate = useNavigate()

  return (
    <div className="mb-8 flex items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        {back ? (
          <button
            className="mt-1 flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-white/90 bg-[var(--surface-glass-strong)] text-slate-700 shadow-[0_12px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-[1px]"
            type="button"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={18} />
          </button>
        ) : null}
        <div className="max-w-[17.5rem] space-y-1.5">
          <h1 className="font-display text-[1.84rem] font-semibold leading-none tracking-[-0.05em] text-slate-950">
            {title}
          </h1>
          {subtitle ? <p className="text-sm leading-6 text-slate-500">{subtitle}</p> : null}
        </div>
      </div>
      {right}
    </div>
  )
}

export function BottomNav({ items }: { items: NavItem[] }) {
  const location = useLocation()

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[calc(var(--safe-bottom)+0.75rem)]">
      <nav className="pointer-events-auto flex w-full items-center justify-between rounded-[var(--radius-card)] border border-white/80 bg-[var(--surface-glass)] px-2 py-2 shadow-[var(--shadow-float)] backdrop-blur-xl">
        {items.map((item) => {
          const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)
          const Icon = item.icon

          return (
            <Link
              key={item.to}
              className={cn(
                'relative flex min-w-0 flex-1 flex-col items-center gap-1 rounded-[22px] px-2 py-2 text-[11px] font-semibold transition-all',
                active ? 'text-brand-900' : 'text-slate-400',
              )}
              to={item.to}
            >
              <div
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-2xl transition-all duration-300',
                  active
                    ? 'bg-brand-950 text-white shadow-[0_12px_24px_rgba(15,23,42,0.22)]'
                    : 'bg-transparent text-slate-400',
                )}
              >
                <Icon size={18} strokeWidth={2.2} />
              </div>
              <span className="truncate">{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
