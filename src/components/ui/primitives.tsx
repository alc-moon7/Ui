import { CheckCircle2, CircleAlert, CloudUpload, FileText } from 'lucide-react'
import { motion } from 'framer-motion'
import type { PropsWithChildren, ReactNode } from 'react'
import { Link } from 'react-router-dom'

import type { Tone } from '../../data/mockData'
import { cn } from '../../utils/cn'

const toneClasses: Record<Tone, string> = {
  brand: 'border border-brand-200/80 bg-brand-50/92 text-brand-800 shadow-[0_8px_20px_rgba(69,107,232,0.08)]',
  emerald: 'border border-emerald-200/80 bg-emerald-50/92 text-emerald-800 shadow-[0_8px_20px_rgba(16,185,129,0.08)]',
  amber: 'border border-amber-200/80 bg-amber-50/95 text-amber-800 shadow-[0_8px_20px_rgba(245,158,11,0.08)]',
  rose: 'border border-rose-200/80 bg-rose-50/95 text-rose-800 shadow-[0_8px_20px_rgba(244,63,94,0.08)]',
  cyan: 'border border-cyan-200/80 bg-cyan-50/92 text-cyan-800 shadow-[0_8px_20px_rgba(6,182,212,0.08)]',
  slate: 'border border-slate-200/85 bg-slate-50/92 text-slate-700 shadow-[0_8px_20px_rgba(15,23,42,0.05)]',
}

const buttonVariants = {
  primary:
    'border border-brand-900/90 bg-[linear-gradient(135deg,#0c1628,#1a3276)] text-white shadow-[0_16px_34px_rgba(15,23,42,0.24)] hover:brightness-[1.03]',
  secondary:
    'border border-slate-200/85 bg-white/90 text-brand-950 shadow-[0_12px_28px_rgba(15,23,42,0.08)] hover:border-brand-200 hover:bg-white',
  ghost: 'border border-transparent bg-transparent text-slate-700 hover:border-white/80 hover:bg-white/78',
  soft: 'border border-brand-100 bg-brand-50/88 text-brand-900 shadow-[0_10px_22px_rgba(69,107,232,0.08)] hover:bg-brand-100',
}

const motionEase = [0.22, 1, 0.36, 1] as const

type ButtonProps = PropsWithChildren<{
  variant?: keyof typeof buttonVariants
  className?: string
  icon?: ReactNode
  fullWidth?: boolean
  to?: string
  disabled?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}>

export function Button({
  children,
  variant = 'primary',
  className,
  icon,
  fullWidth,
  to,
  ...props
}: ButtonProps) {
  const classes = cn(
    'inline-flex min-h-14 transform-gpu items-center justify-center gap-2 rounded-[var(--radius-control)] px-5 py-3.5 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-[1px] active:scale-[0.985] disabled:pointer-events-none disabled:opacity-45',
    buttonVariants[variant],
    fullWidth && 'w-full',
    className,
  )

  if (to) {
    return (
      <Link className={classes} to={to}>
        {icon}
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} type="button" {...props}>
      {icon}
      {children}
    </button>
  )
}

export function SurfaceCard({
  children,
  className,
  interactive = true,
}: PropsWithChildren<{ className?: string; interactive?: boolean }>) {
  const Component = interactive ? motion.div : 'div'

  return (
    <Component
      className={cn(
        'rounded-[var(--radius-card)] border border-white/90 bg-[var(--surface-glass)] p-5 shadow-[var(--shadow-card)] backdrop-blur-xl',
        className,
      )}
      transition={{ duration: 0.3, ease: motionEase }}
      whileHover={interactive ? { y: -2.5 } : undefined}
    >
      {children}
    </Component>
  )
}

export function Badge({
  children,
  tone = 'slate',
  className,
}: PropsWithChildren<{ tone?: Tone; className?: string }>) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur-sm',
        toneClasses[tone],
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {children}
    </span>
  )
}

export function Chip({
  selected,
  children,
  className,
  onClick,
}: PropsWithChildren<{ selected?: boolean; className?: string; onClick?: () => void }>) {
  return (
    <motion.button
      className={cn(
        'rounded-full border px-4 py-2.5 text-[14px] font-medium transition-all duration-300',
        selected
          ? 'border-brand-300 bg-brand-950 text-white shadow-[0_12px_28px_rgba(15,23,42,0.18)]'
          : 'border-slate-200/90 bg-white/84 text-slate-700 shadow-[0_8px_18px_rgba(15,23,42,0.05)] hover:border-brand-200 hover:bg-brand-50',
        className,
      )}
      type="button"
      transition={{ duration: 0.28, ease: motionEase }}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  )
}

export function InputField({
  label,
  value,
  placeholder,
  hint,
  icon,
  trailing,
  className,
  onChange,
  readOnly = true,
  type = 'text',
  autoComplete,
  name,
}: {
  label?: string
  value?: string
  placeholder?: string
  hint?: string
  icon?: ReactNode
  trailing?: ReactNode
  className?: string
  onChange?: (value: string) => void
  readOnly?: boolean
  type?: 'text' | 'email' | 'password' | 'search'
  autoComplete?: string
  name?: string
}) {
  return (
    <label className={cn('block space-y-2', className)}>
      {label ? <span className="text-[13px] font-semibold text-slate-700">{label}</span> : null}
      <div className="flex min-h-14 items-center gap-3 rounded-[var(--radius-control)] border border-slate-200/90 bg-[var(--surface-glass-strong)] px-4 py-3.5 text-[15px] text-slate-500 shadow-[0_12px_26px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.78)] transition-all duration-300 focus-within:border-brand-200 focus-within:ring-4 focus-within:ring-brand-100/80">
        {icon ? <span className="text-slate-400">{icon}</span> : null}
        <input
          autoComplete={autoComplete}
          className={cn(
            'flex-1 bg-transparent text-base outline-none placeholder:text-slate-400',
            !value && 'text-slate-400',
            readOnly ? 'cursor-default' : 'text-slate-700',
          )}
          name={name}
          placeholder={placeholder}
          readOnly={readOnly}
          type={type}
          value={value ?? ''}
          onChange={(event) => onChange?.(event.target.value)}
        />
        {trailing ? <span className="text-slate-400">{trailing}</span> : null}
      </div>
      {hint ? <p className="text-xs leading-5 text-slate-500">{hint}</p> : null}
    </label>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="max-w-[18rem] space-y-1.5">
        {eyebrow ? (
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-500">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-display text-[1.32rem] font-semibold tracking-[-0.03em] text-slate-950">
          {title}
        </h2>
        {description ? <p className="text-sm leading-6 text-slate-600">{description}</p> : null}
      </div>
      {action}
    </div>
  )
}

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn('h-2.5 rounded-full bg-slate-100/90 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)]', className)}>
      <motion.div
        animate={{ width: `${value}%` }}
        className="h-full rounded-full bg-[linear-gradient(90deg,#123b8a,#10b981)] shadow-[0_4px_14px_rgba(35,103,240,0.26)]"
        initial={{ width: 0 }}
        transition={{ duration: 0.55, ease: motionEase }}
      />
    </div>
  )
}

export function Stepper({ current, steps }: { current: number; steps: string[] }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
        <span>
          Step {current + 1} of {steps.length}
        </span>
        <span>{Math.round(((current + 1) / steps.length) * 100)}% complete</span>
      </div>
      <div className="flex gap-2">
        {steps.map((step, index) => (
          <div key={step} className="flex-1 space-y-2">
            <div
              className={cn(
                'h-1.5 rounded-full',
                index <= current
                  ? 'bg-[linear-gradient(90deg,#123b8a,#10b981)] shadow-[0_4px_14px_rgba(35,103,240,0.22)]'
                  : 'bg-slate-200/80',
              )}
            />
            <p
              className={cn(
                'text-[11px] leading-4',
                index === current ? 'text-slate-800' : 'text-slate-400',
              )}
            >
              {step}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function StatCard({
  label,
  value,
  delta,
  tone = 'slate',
}: {
  label: string
  value: string
  delta: string
  tone?: Tone
}) {
  return (
    <SurfaceCard className="space-y-3 p-4">
      <Badge tone={tone}>{label}</Badge>
      <div>
        <p className="font-display text-[1.6rem] font-semibold tracking-[-0.05em] text-slate-950">
          {value}
        </p>
        <p className="text-sm text-slate-500">{delta}</p>
      </div>
    </SurfaceCard>
  )
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <SurfaceCard className="border-dashed border-slate-200/90 bg-[linear-gradient(180deg,rgba(248,250,252,0.95),rgba(255,255,255,0.84))] text-center">
      <div className="space-y-4">
        <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-[24px] bg-[linear-gradient(180deg,rgba(239,244,255,0.95),rgba(255,255,255,0.96))] text-brand-700 shadow-[0_16px_30px_rgba(69,107,232,0.12)]">
          <div className="absolute inset-1 rounded-[20px] border border-white/90" />
          <span className="font-display text-lg font-semibold">0</span>
        </div>
        <div className="space-y-1.5">
          <p className="font-display text-lg font-semibold tracking-[-0.03em] text-slate-950">
            {title}
          </p>
          <p className="text-sm leading-6 text-slate-500">{description}</p>
        </div>
        {action}
      </div>
    </SurfaceCard>
  )
}

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T
  options: Array<{ label: string; value: T }>
  onChange: (value: T) => void
}) {
  return (
    <div className="inline-flex rounded-full border border-white/70 bg-slate-100/88 p-1 shadow-[0_12px_28px_rgba(15,23,42,0.06)]">
      {options.map((option) => (
        <motion.button
          key={option.value}
          className={cn(
            'rounded-full px-4 py-2.5 text-[14px] font-semibold transition-all duration-300',
            value === option.value ? 'bg-white text-brand-900 shadow-[0_8px_18px_rgba(15,23,42,0.08)]' : 'text-slate-500',
          )}
          type="button"
          transition={{ duration: 0.24, ease: motionEase }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </motion.button>
      ))}
    </div>
  )
}

export function TabBar<T extends string>({
  value,
  options,
  onChange,
  className,
}: {
  value: T
  options: Array<{ label: string; value: T }>
  onChange: (value: T) => void
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-card)] border border-white/85 bg-[var(--surface-glass)] p-1.5 shadow-[var(--shadow-card)]',
        className,
      )}
    >
      <div className="flex rounded-[calc(var(--radius-card)-0.4rem)] bg-slate-100/90 p-1">
        {options.map((option) => (
          <motion.button
            key={option.value}
            className={cn(
              'flex-1 rounded-[calc(var(--radius-card)-0.55rem)] px-4 py-3 text-[14px] font-semibold transition-all duration-300',
              value === option.value
                ? 'bg-white text-brand-900 shadow-[0_8px_18px_rgba(15,23,42,0.08)]'
                : 'text-slate-500',
            )}
            type="button"
            transition={{ duration: 0.24, ease: motionEase }}
            whileTap={{ scale: 0.985 }}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </motion.button>
        ))}
      </div>
    </div>
  )
}

export function UploadCard({
  title,
  category,
  status,
  note,
  meta,
  progress,
  action,
  className,
}: {
  title: string
  category: string
  status: 'verified' | 'needs-review' | 'missing' | 'rejected' | 'uploading'
  note: string
  meta: string
  progress?: number
  action?: ReactNode
  className?: string
}) {
  const toneClasses =
    status === 'verified'
      ? 'border-emerald-200 bg-emerald-50/60'
      : status === 'rejected'
        ? 'border-rose-200 bg-rose-50/70'
        : 'border-white/70 bg-white/82'

  const iconClasses =
    status === 'verified'
      ? 'bg-emerald-100 text-emerald-700'
      : status === 'rejected'
        ? 'bg-rose-100 text-rose-700'
        : status === 'uploading'
          ? 'bg-brand-100 text-brand-700'
          : status === 'needs-review'
            ? 'bg-amber-100 text-amber-700'
            : 'bg-slate-100 text-slate-600'

  return (
    <SurfaceCard className={cn('space-y-4', toneClasses, className)} interactive={false}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className={cn('flex h-11 w-11 items-center justify-center rounded-2xl', iconClasses)}>
            {status === 'uploading' ? (
              <CloudUpload size={18} />
            ) : status === 'rejected' ? (
              <CircleAlert size={18} />
            ) : status === 'verified' ? (
              <CheckCircle2 size={18} />
            ) : (
              <FileText size={18} />
            )}
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-slate-900">{title}</p>
            <p className="text-sm text-slate-500">{category}</p>
          </div>
        </div>
        <Badge
          tone={
            status === 'verified'
              ? 'emerald'
              : status === 'rejected'
                ? 'rose'
                : status === 'needs-review'
                  ? 'amber'
                  : status === 'uploading'
                    ? 'brand'
                    : 'slate'
          }
        >
          {status.replace('-', ' ')}
        </Badge>
      </div>

      <p className="text-sm leading-6 text-slate-600">{note}</p>

      {status === 'uploading' && typeof progress === 'number' ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
            <span>Upload progress</span>
            <span>{progress}%</span>
          </div>
          <ProgressBar value={progress} />
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.16em] text-slate-400">
        <span>{meta}</span>
        {action}
      </div>
    </SurfaceCard>
  )
}

export function Timeline({
  items,
}: {
  items: Array<{
    id: string
    title: string
    detail: string
    status: 'done' | 'current' | 'upcoming'
    date: string
  }>
}) {
  return (
    <div className="space-y-5">
      {items.map((item, index) => (
        <div key={item.id} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                'mt-1 h-3.5 w-3.5 rounded-full',
                item.status === 'done'
                  ? 'bg-emerald-500 shadow-[0_0_0_5px_rgba(16,185,129,0.12)]'
                  : item.status === 'current'
                    ? 'bg-brand-600 ring-4 ring-brand-100 shadow-[0_0_0_5px_rgba(69,107,232,0.1)]'
                    : 'bg-slate-200',
              )}
            />
            {index < items.length - 1 ? <div className="mt-2 h-full w-px bg-slate-200/90" /> : null}
          </div>
          <div className="space-y-1 pb-5">
            <div className="flex items-center gap-2">
              <p className="font-semibold text-slate-900">{item.title}</p>
              <span className="text-xs uppercase tracking-[0.16em] text-slate-400">
                {item.date}
              </span>
            </div>
            <p className="text-sm leading-6 text-slate-600">{item.detail}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
