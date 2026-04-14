import { ArrowRight, Bot, CheckCircle2, GraduationCap, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Page } from '../components/layout/AppLayout'

const guidedSlides = [
  {
    title: 'AI-Powered Counselling',
    description:
      'Get personalized guidance from our intelligent admissions assistant and find the right university match for your profile.',
    icon: Bot,
    iconClass: 'from-sky-500 to-cyan-500',
  },
  {
    title: 'University Matching',
    description:
      'Discover universities that fit your academic profile, budget, and long-term study goals with smart recommendations.',
    icon: GraduationCap,
    iconClass: 'from-violet-500 to-fuchsia-500',
  },
  {
    title: 'Application Tracking',
    description:
      'Track every document, checklist item, and progress update in one clear admissions workspace.',
    icon: CheckCircle2,
    iconClass: 'from-emerald-500 to-green-500',
  },
] as const

function PrimaryButton({
  label,
  onClick,
  icon = true,
}: {
  label: string
  onClick: () => void
  icon?: boolean
}) {
  return (
    <button
      className="flex min-h-[3.5rem] w-full items-center justify-center gap-2 rounded-[20px] bg-[#2563eb] px-5 py-4 text-[15px] font-semibold text-white shadow-[0_14px_28px_rgba(37,99,235,0.22)] transition-all duration-200 hover:bg-[#1d4ed8] active:scale-[0.985]"
      type="button"
      onClick={onClick}
    >
      <span>{label}</span>
      {icon ? <ArrowRight size={16} /> : null}
    </button>
  )
}

function TextButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      className="flex min-h-11 w-full items-center justify-center py-2 text-[15px] font-medium text-slate-500 transition-colors duration-200 hover:text-slate-700"
      type="button"
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export function SplashScreen() {
  const navigate = useNavigate()

  return (
    <Page
      className="flex h-full flex-col justify-between bg-[linear-gradient(180deg,#f7faff_0%,#ffffff_100%)]"
      withBottomNav={false}
    >
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
          initial={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto flex h-[5.5rem] w-[5.5rem] items-center justify-center rounded-[30px] bg-[linear-gradient(135deg,#2563eb,#0ea5e9)] text-white shadow-[0_18px_34px_rgba(37,99,235,0.22)]">
            <Sparkles size={32} strokeWidth={2.2} />
          </div>

          <div className="space-y-3.5">
            <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[#2563eb]">Meridian Admit</p>
            <h1 className="font-display text-[2.05rem] font-semibold leading-[0.98] tracking-[-0.06em] text-slate-950">
              AI-guided overseas admissions for Bangladesh students.
            </h1>
            <p className="mx-auto max-w-[19rem] text-base leading-7 text-slate-500">
              Explore universities, prepare documents, and track applications in one polished mobile experience.
            </p>
          </div>
        </motion.div>
      </div>

      <div className="space-y-2.5 pb-[calc(var(--safe-bottom)+0.35rem)]">
        <PrimaryButton label="Get Started" onClick={() => navigate('/onboarding')} />
        <TextButton label="Sign In" onClick={() => navigate('/auth/login')} />
      </div>
    </Page>
  )
}

export function OnboardingScreen() {
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const slide = guidedSlides[index]
  const Icon = slide.icon
  const isLast = index === guidedSlides.length - 1

  return (
    <Page
      className="flex h-full flex-col justify-between bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)]"
      withBottomNav={false}
    >
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <motion.div
          key={slide.title}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-7"
          initial={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className={`mx-auto flex h-[5.75rem] w-[5.75rem] items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--tw-gradient-stops))] ${slide.iconClass} text-white shadow-[0_18px_34px_rgba(37,99,235,0.18)]`}
          >
            <Icon size={36} strokeWidth={2.1} />
          </div>

          <div className="space-y-3.5">
            <h1 className="font-display text-[1.95rem] font-semibold leading-[1.04] tracking-[-0.05em] text-slate-950">
              {slide.title}
            </h1>
            <p className="mx-auto max-w-[18.75rem] text-base leading-7 text-slate-500">
              {slide.description}
            </p>
          </div>
        </motion.div>
      </div>

      <div className="space-y-4.5 pb-[calc(var(--safe-bottom)+0.35rem)]">
        <div className="flex justify-center gap-2">
          {guidedSlides.map((item, itemIndex) => (
            <span
              key={item.title}
              className={`h-2 rounded-full transition-all duration-200 ${
                itemIndex === index ? 'w-7 bg-[#2563eb]' : 'w-2 bg-slate-200'
              }`}
            />
          ))}
        </div>

        {isLast ? (
          <>
            <PrimaryButton label="Get Started" onClick={() => navigate('/auth/login')} />
            <TextButton label="Skip" onClick={() => navigate('/auth/login')} />
          </>
        ) : (
          <>
            <PrimaryButton label="Next" onClick={() => setIndex((current) => current + 1)} />
            <TextButton label="Skip" onClick={() => navigate('/auth/login')} />
          </>
        )}
      </div>
    </Page>
  )
}
