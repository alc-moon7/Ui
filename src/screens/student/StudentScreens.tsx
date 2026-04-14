import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Bookmark,
  Bot,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileText,
  Filter,
  Globe2,
  MapPin,
  MessagesSquare,
  Paperclip,
  Search,
  SendHorizontal,
  SlidersHorizontal,
  Sparkles,
  Star,
  TrendingUp,
  UploadCloud,
  Wallet,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useDeferredValue, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { readDemoSession } from '../../app/demo-auth'
import { usePrototype } from '../../app/usePrototype'
import { Page, TopBar } from '../../components/layout/AppLayout'
import {
  Badge,
  Button,
  Chip,
  EmptyState,
  InputField,
  ProgressBar,
  SectionHeader,
  Stepper,
  SurfaceCard,
  TabBar,
  Timeline,
  UploadCard,
} from '../../components/ui/primitives'
import {
  aiSummary,
  chatPromptGroups,
  checklistByUniversity,
  initialChatMessages,
  notifications,
  profileSelections,
  profileSteps,
  studentMilestones,
  studentOverview,
  supportShortcuts,
  universities,
  uploadDocuments,
  type NotificationItem,
  type University,
} from '../../data/mockData'
import { cn } from '../../utils/cn'

type ChatMessage = {
  id: string
  role: 'ai' | 'student'
  text: string
}

const recommendationBadgeOptions = ['All', 'Best Match', 'Affordable', 'Scholarship Opportunity']

function toneForUniversityBadge(tag: string) {
  if (tag.includes('Scholarship')) return 'emerald'
  if (tag.includes('Affordable')) return 'cyan'
  if (tag.includes('Fast')) return 'amber'
  return 'brand'
}

function toneForNotification(type: NotificationItem['type']) {
  if (type === 'alert') return 'rose'
  if (type === 'success') return 'emerald'
  if (type === 'progress') return 'cyan'
  return 'brand'
}

function universityById(id?: string) {
  return universities.find((entry) => entry.id === id)
}

function QuickActionCard({
  to,
  icon: Icon,
  title,
  caption,
  toneClass,
}: {
  to: string
  icon: typeof Bot
  title: string
  caption: string
  toneClass: string
}) {
  return (
    <Link
      className="rounded-[24px] border border-slate-200/90 bg-white p-4 shadow-[0_12px_28px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-[1px]"
      to={to}
    >
      <div className="space-y-4">
        <div className={cn('flex h-12 w-12 items-center justify-center rounded-2xl text-white', toneClass)}>
          <Icon size={20} />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-950">{title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">{caption}</p>
        </div>
      </div>
    </Link>
  )
}

function UniversityCard({
  university,
  saved,
  onToggleSave,
}: {
  university: University
  saved: boolean
  onToggleSave: () => void
}) {
  return (
    <SurfaceCard className="space-y-4 overflow-hidden p-0">
      <div className="bg-[linear-gradient(135deg,rgba(12,22,40,1),rgba(29,64,140,0.92))] px-5 pb-5 pt-4 text-white">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <Badge tone="brand" className="bg-white/12 text-brand-50">
              {university.matchLabel}
            </Badge>
            <p className="mt-3 font-display text-[1.4rem] font-semibold leading-tight tracking-[-0.04em]">
              {university.name}
            </p>
            <p className="mt-1 text-sm text-slate-200">
              {university.degree} in {university.program}
            </p>
          </div>
          <button
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-2xl border transition-all',
              saved
                ? 'border-white/10 bg-white/14 text-amber-300'
                : 'border-white/15 bg-white/8 text-white',
            )}
            type="button"
            onClick={onToggleSave}
          >
            <Bookmark size={18} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-2xl bg-white/8 p-3">
            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Fit</p>
            <p className="mt-1 font-display text-xl font-semibold">{university.fitScore}%</p>
          </div>
          <div className="rounded-2xl bg-white/8 p-3">
            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Intake</p>
            <p className="mt-1 text-sm font-medium text-white">{university.intake}</p>
          </div>
          <div className="rounded-2xl bg-white/8 p-3">
            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Duration</p>
            <p className="mt-1 text-sm font-medium text-white">{university.duration}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4 px-5 pb-5">
        <div className="grid grid-cols-2 gap-3 text-sm text-slate-600">
          <div className="flex items-center gap-2 rounded-2xl bg-slate-50 p-3">
            <MapPin size={16} className="text-brand-600" />
            <span>
              {university.city}, {university.country}
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-slate-50 p-3">
            <Wallet size={16} className="text-emerald-600" />
            <span>{university.tuition}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {university.badges.map((tag) => (
            <Badge key={tag} tone={toneForUniversityBadge(tag)}>
              {tag}
            </Badge>
          ))}
        </div>

        <div className="rounded-[22px] bg-brand-50/70 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-600">Why matched</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">{university.scholarship}</p>
        </div>

        <p className="text-sm leading-6 text-slate-600">{university.overview}</p>

        <div className="flex gap-3">
          <Button className="flex-1" to={`/student/university/${university.id}`}>
            View details
          </Button>
          <Button className="flex-1" to={`/student/checklist/${university.id}`} variant="secondary">
            Checklist
          </Button>
        </div>
      </div>
    </SurfaceCard>
  )
}

export function ProfileSetupScreen() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)

  const sections = [
    {
      title: 'Personal snapshot',
      description: 'Collect the core identity and contact layer first.',
      type: 'field',
      items: profileSelections.personalInfo,
    },
    {
      title: 'Academic history',
      description: 'Show the signals used for eligibility and profile strength.',
      type: 'pill',
      items: profileSelections.academicHistory,
    },
    {
      title: 'Preferred subject',
      description: 'Focus the shortlist around clear career intent.',
      type: 'pill',
      items: profileSelections.preferredSubject,
    },
    {
      title: 'Target countries',
      description: 'Blend aspiration with practical relocation logic.',
      type: 'pill',
      items: profileSelections.targetCountries,
    },
    {
      title: 'Budget range',
      description: 'Keep the university list grounded in realistic planning.',
      type: 'pill',
      items: profileSelections.budgetRange,
    },
    {
      title: 'Language test status',
      description: 'Track proof of English readiness for admissions packaging.',
      type: 'pill',
      items: profileSelections.languageTest,
    },
    {
      title: 'Intake preference',
      description: 'Set the submission window and urgency of the checklist.',
      type: 'pill',
      items: profileSelections.intakePreference,
    },
    {
      title: 'Scholarship interest',
      description: 'Signal funding sensitivity so recommendations stay realistic.',
      type: 'pill',
      items: profileSelections.scholarshipInterest,
    },
    {
      title: 'Initial document handoff',
      description: 'Start the case with a believable first batch of files.',
      type: 'file',
      items: profileSelections.initialDocuments,
    },
  ] as const

  const active = sections[step]
  const isLast = step === sections.length - 1

  return (
    <Page className="bg-[linear-gradient(180deg,#eef4ff_0%,#f7f3ed_58%,#ffffff_100%)]" withBottomNav={false}>
      <div className="space-y-7">
        <TopBar back subtitle="Student onboarding flow" title="Profile setup" />

        <SurfaceCard className="space-y-6">
          <Stepper current={step} steps={profileSteps} />

          <div className="space-y-3">
            <Badge tone="brand">{active.title}</Badge>
            <div>
              <h2 className="font-display text-[1.7rem] font-semibold tracking-[-0.05em] text-slate-950">
                {active.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{active.description}</p>
            </div>
          </div>

          <div className="space-y-3">
            {active.type === 'field'
              ? active.items.map((item, index) => (
                  <div
                    key={item}
                    className="rounded-[22px] border border-slate-200 bg-slate-50/80 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                      {index === 0 ? 'Full name' : index === 1 ? 'Current location' : 'Primary email'}
                    </p>
                    <p className="mt-2 text-base font-semibold text-slate-900">{item}</p>
                  </div>
                ))
              : null}

            {active.type === 'pill' ? (
              <div className="flex flex-wrap gap-3">
                {active.items.map((item) => (
                  <Chip key={item} selected>
                    {item}
                  </Chip>
                ))}
              </div>
            ) : null}

            {active.type === 'file'
              ? active.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-[22px] border border-slate-200 bg-white px-4 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                        <FileText size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{item}</p>
                        <p className="text-sm text-slate-500">Ready for verification</p>
                      </div>
                    </div>
                    <CheckCircle2 className="text-emerald-600" size={18} />
                  </div>
                ))
              : null}
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-3 bg-[linear-gradient(180deg,rgba(12,22,40,0.98),rgba(24,42,74,0.94))] text-white">
          <div className="flex items-center gap-3">
            <Sparkles className="text-cyan-300" size={18} />
            <p className="font-semibold">Why this stepper matters</p>
          </div>
          <p className="text-sm leading-6 text-slate-300">
            Breaking the profile into small elegant steps keeps the experience calm while still collecting
            the information needed for better AI recommendations and smoother staff packaging.
          </p>
        </SurfaceCard>

        <div className="flex gap-3">
          <Button
            className="flex-1"
            disabled={step === 0}
            variant="secondary"
            onClick={() => setStep((current) => Math.max(0, current - 1))}
          >
            Back
          </Button>
          {isLast ? (
            <Button className="flex-1" onClick={() => navigate('/student/home')}>
              Complete profile
              <ArrowRight size={16} />
            </Button>
          ) : (
            <Button className="flex-1" onClick={() => setStep((current) => current + 1)}>
              Next step
              <ChevronRight size={16} />
            </Button>
          )}
        </div>
      </div>
    </Page>
  )
}

export function StudentHomeScreen() {
  const topUniversity = universities[0]
  const verifiedDocs = uploadDocuments.filter((item) => item.status === 'verified').length
  const attentionDocs = uploadDocuments.filter(
    (item) => item.status === 'rejected' || item.status === 'needs-review',
  ).length
  const [displayName] = useState(() => {
    const session = readDemoSession()

    if (session?.role === 'student' && session.name.trim()) {
      return session.name
    }

    return studentOverview.name
  })

  return (
    <Page className="!px-0 !pt-0 bg-[#f5f7fb]">
      <div className="space-y-6">
        <section className="rounded-b-[34px] bg-[linear-gradient(180deg,#2563eb_0%,#2f6df6_100%)] px-5 pb-6 pt-[calc(var(--safe-top)+1.25rem)] text-white shadow-[0_18px_36px_rgba(37,99,235,0.22)]">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="font-display text-[1.9rem] font-semibold tracking-[-0.05em]">Welcome back,</p>
              <p className="text-base font-medium text-blue-100">{displayName}</p>
            </div>
            <Link
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/14 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
              to="/student/notifications"
            >
              <Bell size={18} />
            </Link>
          </div>

          <div className="mt-5 rounded-[24px] border border-white/14 bg-white/10 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/16">
                <MessagesSquare size={18} />
              </div>
              <div className="flex-1 space-y-3">
                <div>
                  <p className="text-lg font-semibold text-white">Need guidance?</p>
                  <p className="mt-1 text-sm leading-6 text-blue-100">
                    Ask our AI counsellor anything about your shortlist, budget fit, or next application step.
                  </p>
                </div>
                <Button className="bg-white px-5 py-2 text-brand-700 hover:bg-blue-50" to="/student/ai-chat" variant="secondary">
                  Start Chat
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-blue-100">
            <span>{studentOverview.completion}% profile complete</span>
            <span className="h-1 w-1 rounded-full bg-blue-200" />
            <span>{verifiedDocs} docs verified</span>
            <span className="h-1 w-1 rounded-full bg-blue-200" />
            <span>{attentionDocs} items need review</span>
          </div>
        </section>

        <div className="space-y-6 px-5">
          <section className="space-y-4">
            <h2 className="font-display text-[1.35rem] font-semibold tracking-[-0.03em] text-slate-950">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              <QuickActionCard caption="Talk with Meridian" icon={MessagesSquare} title="AI Chat" to="/student/ai-chat" toneClass="bg-[linear-gradient(135deg,#3b82f6,#2563eb)]" />
              <QuickActionCard caption="Find best-fit options" icon={Search} title="Find Universities" to="/student/recommendations" toneClass="bg-[linear-gradient(135deg,#a855f7,#d946ef)]" />
              <QuickActionCard caption="Checklist and files" icon={FileText} title="Documents" to="/student/documents" toneClass="bg-[linear-gradient(135deg,#22c55e,#10b981)]" />
              <QuickActionCard caption="Track each stage" icon={TrendingUp} title="Progress" to="/student/progress" toneClass="bg-[linear-gradient(135deg,#f97316,#fb923c)]" />
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[1.35rem] font-semibold tracking-[-0.03em] text-slate-950">Recent Applications</h2>
              <Link className="text-sm font-semibold text-brand-500" to="/student/recommendations">
                View All
              </Link>
            </div>

            <SurfaceCard className="space-y-4 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#7c3aed,#6366f1)] text-white">
                    <span className="font-semibold">{topUniversity.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-950">{topUniversity.name}</p>
                    <p className="mt-1 text-sm text-slate-500">{topUniversity.country}</p>
                  </div>
                </div>
                <Badge tone="emerald">In review</Badge>
              </div>

              <div className="space-y-2">
                <ProgressBar value={74} />
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Application readiness</span>
                  <span>74%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-[22px] bg-slate-50 p-3 text-sm">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Tuition</p>
                  <p className="mt-2 font-semibold text-slate-900">{topUniversity.tuition}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Fit score</p>
                  <p className="mt-2 font-semibold text-slate-900">{topUniversity.fitScore}%</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button className="flex-1" to={`/student/university/${topUniversity.id}`}>
                  View details
                </Button>
                <Button className="flex-1" to={`/student/checklist/${topUniversity.id}`} variant="secondary">
                  Checklist
                </Button>
              </div>
            </SurfaceCard>
          </section>

          <section className="space-y-4 pb-2">
            <h2 className="font-display text-[1.35rem] font-semibold tracking-[-0.03em] text-slate-950">Support</h2>
            <div className="grid gap-3">
              {supportShortcuts.slice(0, 2).map((shortcut, index) => (
                <Link
                  key={shortcut.title}
                  className="flex items-center justify-between rounded-[22px] border border-slate-200 bg-white px-4 py-4 shadow-[0_10px_22px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-[1px]"
                  to={index === 0 ? '/student/ai-chat' : '/student/notifications'}
                >
                  <div>
                    <p className="font-semibold text-slate-900">{shortcut.title}</p>
                    <p className="text-sm text-slate-500">{shortcut.detail}</p>
                  </div>
                  <MessagesSquare className="text-brand-500" size={18} />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Page>
  )
}

export function AiChatScreen() {
  const navigate = useNavigate()
  const [messages, setMessages] = useState<ChatMessage[]>([
    ...initialChatMessages,
    {
      id: 'starter-question',
      role: 'ai',
      text: `Let's start with your ${chatPromptGroups[0].title.toLowerCase()}. ${chatPromptGroups[0].subtitle}`,
    },
  ])
  const [answers, setAnswers] = useState<
    Array<{
      groupTitle: string
      label: string
      response: string
    }>
  >([])
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    viewportRef.current?.scrollTo({
      top: viewportRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages, typing])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const currentGroup = !typing ? chatPromptGroups[answers.length] ?? null : null
  const summaryReady = answers.length >= chatPromptGroups.length

  const handlePrompt = (label: string, response: string) => {
    const activeGroup = chatPromptGroups[answers.length]

    if (!activeGroup || typing) return

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current)
    }

    setAnswers((current) => [...current, { groupTitle: activeGroup.title, label, response }])
    setMessages((current) => [...current, { id: `${label}-user`, role: 'student', text: label }])
    setTyping(true)

    timeoutRef.current = window.setTimeout(() => {
      const nextGroup = chatPromptGroups[answers.length + 1]
      setTyping(false)
      setMessages((current) => [
        ...current,
        { id: `${label}-ai`, role: 'ai', text: response },
        ...(nextGroup
          ? [
              {
                id: `${nextGroup.title}-prompt`,
                role: 'ai' as const,
                text: `Next, let's refine your ${nextGroup.title.toLowerCase()}. ${nextGroup.subtitle}`,
              },
            ]
          : [
              {
                id: 'final-summary-prompt',
                role: 'ai' as const,
                text: 'Perfect. I have enough signal to summarize your profile direction and turn it into a recommendation shortlist.',
              },
            ]),
      ])
    }, 900)
  }

  const handleManualSend = () => {
    const text = draft.trim()

    if (!text || typing) return

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current)
    }

    setMessages((current) => [
      ...current,
      { id: `manual-${Date.now()}`, role: 'student', text },
    ])
    setDraft('')
    setTyping(true)

    timeoutRef.current = window.setTimeout(() => {
      setTyping(false)
      setMessages((current) => [
        ...current,
        {
          id: `manual-reply-${Date.now()}`,
          role: 'ai',
          text: summaryReady
            ? 'I already have enough signal to recommend universities. You can open the shortlist now or keep refining the profile with another message.'
            : 'I noted that preference. You can keep typing or tap one of the quick replies below so I can shape the shortlist faster.',
        },
      ])
    }, 750)
  }

  return (
    <Page className="!px-0 !pb-0 !pt-0 bg-[#f8fafc]" withBottomNav={false}>
      <div className="flex h-full flex-col">
        <div className="bg-[linear-gradient(180deg,#2563eb_0%,#2f6df6_100%)] px-5 pb-5 pt-[calc(var(--safe-top)+0.95rem)] text-white shadow-[0_14px_30px_rgba(37,99,235,0.22)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/12">
              <Bot size={20} />
            </div>
            <div>
              <p className="font-display text-[1.55rem] font-semibold tracking-[-0.04em]">AI Counselor</p>
              <p className="text-sm text-blue-100">Always here to help</p>
            </div>
          </div>
        </div>

        <div ref={viewportRef} className="hide-scrollbar flex-1 space-y-4 overflow-y-auto px-4 py-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              animate={{ opacity: 1, y: 0 }}
              className={cn('flex items-start gap-3', message.role === 'student' && 'justify-end')}
              initial={{ opacity: 0, y: 10 }}
            >
              {message.role === 'ai' ? (
                <>
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                    <Bot size={14} />
                  </div>
                  <div className="max-w-[82%] rounded-[18px] border border-slate-200 bg-white px-4 py-3 shadow-[0_8px_18px_rgba(15,23,42,0.05)]">
                    <p className="text-sm leading-7 text-slate-700">{message.text}</p>
                  </div>
                </>
              ) : (
                <div className="max-w-[82%] rounded-[18px] bg-brand-500 px-4 py-3 text-white shadow-[0_10px_20px_rgba(37,99,235,0.16)]">
                  <p className="text-sm leading-7">{message.text}</p>
                </div>
              )}
            </motion.div>
          ))}

          <AnimatePresence>
            {typing ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3"
                exit={{ opacity: 0, y: -6 }}
                initial={{ opacity: 0, y: 8 }}
              >
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                  <Sparkles size={14} />
                </div>
                <div className="rounded-[18px] border border-slate-200 bg-white px-4 py-3 shadow-[0_8px_18px_rgba(15,23,42,0.05)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-500">Analyzing preferences</p>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-500 [animation-delay:0ms]" />
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-500 [animation-delay:120ms]" />
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-500 [animation-delay:240ms]" />
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {summaryReady ? (
            <SurfaceCard className="space-y-4 border-brand-100 bg-[linear-gradient(180deg,rgba(240,247,255,0.98),rgba(255,255,255,0.96))]">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-slate-950">Recommendation Summary</p>
                <Badge tone="emerald">Ready</Badge>
              </div>
              <p className="text-sm leading-6 text-slate-600">{aiSummary.fit}</p>
              <div className="flex flex-wrap gap-2">
                {aiSummary.preferences.map((item) => (
                  <Badge key={item} tone="brand">
                    {item}
                  </Badge>
                ))}
              </div>
              <Button fullWidth to="/student/recommendations">
                See Recommendations
                <ArrowRight size={16} />
              </Button>
            </SurfaceCard>
          ) : null}
        </div>

        <div className="border-t border-slate-200 bg-white px-4 pb-[calc(var(--safe-bottom)+5.6rem)] pt-3 shadow-[0_-10px_20px_rgba(15,23,42,0.04)]">
          {!summaryReady && currentGroup ? (
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-500">
                  {currentGroup.title}
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-500">{currentGroup.subtitle}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {currentGroup.options.map((option) => (
                  <Chip key={option.label} onClick={() => handlePrompt(option.label, option.response)}>
                    {option.label}
                  </Chip>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-3 flex items-center gap-3 rounded-[20px] bg-slate-100 px-3 py-3">
            <button
              className="text-slate-500 transition-colors hover:text-brand-600"
              type="button"
              onClick={() => navigate('/student/documents')}
            >
              <Paperclip size={18} />
            </button>
            <input
              className="flex-1 bg-transparent text-sm text-slate-500 outline-none"
              placeholder="Type your message..."
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  handleManualSend()
                }
              }}
            />
            <button
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full text-white shadow-[0_10px_20px_rgba(37,99,235,0.18)] transition-all',
                draft.trim() && !typing ? 'bg-brand-500' : 'bg-slate-300',
              )}
              type="button"
              onClick={handleManualSend}
            >
              <SendHorizontal size={16} />
            </button>
          </div>
        </div>
      </div>
    </Page>
  )
}

export function RecommendationsScreen() {
  const { savedIds, toggleSaved } = usePrototype()
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('All')
  const [badge, setBadge] = useState('All')
  const [sort, setSort] = useState<'fit' | 'budget' | 'speed'>('fit')
  const deferredQuery = useDeferredValue(query)

  const countries = ['All', ...new Set(universities.map((item) => item.country))]

  let filtered = universities.filter((university) => {
    const text = `${university.name} ${university.program} ${university.country} ${university.city}`.toLowerCase()
    const matchesSearch = deferredQuery.trim() === '' || text.includes(deferredQuery.toLowerCase())
    const matchesCountry = country === 'All' || university.country === country
    const matchesBadge = badge === 'All' || university.badges.includes(badge)
    return matchesSearch && matchesCountry && matchesBadge
  })

  filtered = [...filtered].sort((left, right) => {
    if (sort === 'fit') return right.fitScore - left.fitScore
    if (sort === 'budget') return left.tuition.length - right.tuition.length
    return left.processingTime.localeCompare(right.processingTime)
  })

  return (
    <Page>
      <TopBar
        subtitle="Shortlist ranked by fit, cost logic, and document readiness."
        title="Recommendations"
      />

      <div className="space-y-5">
        <SurfaceCard className="space-y-4 bg-[linear-gradient(180deg,rgba(225,235,255,0.92),rgba(255,255,255,0.9))]">
          <div className="flex items-center gap-3 text-brand-900">
            <Sparkles size={18} />
            <p className="font-semibold">AI recommendation summary</p>
          </div>
          <p className="text-sm leading-6 text-slate-700">{aiSummary.fit}</p>
          <div className="flex flex-wrap gap-2">
            {aiSummary.preferences.map((item) => (
              <Badge key={item} tone="brand">
                {item}
              </Badge>
            ))}
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <InputField
            icon={<Search size={18} />}
            onChange={setQuery}
            placeholder="Search by university, program, or country"
            readOnly={false}
            trailing={<SlidersHorizontal size={18} />}
            value={query}
          />

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <Filter size={16} />
              Filters
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {countries.map((item) => (
                <Chip key={item} selected={country === item} onClick={() => setCountry(item)}>
                  {item}
                </Chip>
              ))}
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {recommendationBadgeOptions.map((item) => (
                <Chip key={item} selected={badge === item} onClick={() => setBadge(item)}>
                  {item}
                </Chip>
              ))}
            </div>
            <TabBar
              options={[
                { label: 'Best fit', value: 'fit' },
                { label: 'Budget', value: 'budget' },
                { label: 'Speed', value: 'speed' },
              ]}
              value={sort}
              onChange={setSort}
            />
          </div>
        </SurfaceCard>

        {filtered.length === 0 ? (
          <EmptyState
            action={
              <Button
                onClick={() => {
                  setQuery('')
                  setCountry('All')
                  setBadge('All')
                  setSort('fit')
                }}
              >
                Reset filters
              </Button>
            }
            description="Try removing the country or badge filters to bring back more options."
            title="No universities match this filter set"
          />
        ) : (
          <div className="space-y-4">
            {filtered.map((university) => (
              <UniversityCard
                key={university.id}
                saved={savedIds.includes(university.id)}
                university={university}
                onToggleSave={() => toggleSaved(university.id)}
              />
            ))}
          </div>
        )}
      </div>
    </Page>
  )
}

export function UniversityDetailScreen() {
  const params = useParams()
  const university = universityById(params.id)
  const { savedIds, toggleSaved } = usePrototype()

  if (!university) {
    return (
      <Page>
        <TopBar back subtitle="University detail" title="Not found" />
        <EmptyState
          action={<Button to="/student/recommendations">Back to recommendations</Button>}
          description="This recommendation card does not exist in the current prototype dataset."
          title="We could not load that university"
        />
      </Page>
    )
  }

  const saved = savedIds.includes(university.id)

  return (
    <Page>
      <TopBar
        back
        right={
          <button
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/80 bg-white/90 text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.08)]"
            type="button"
            onClick={() => toggleSaved(university.id)}
          >
            <Bookmark size={18} fill={saved ? 'currentColor' : 'none'} className={saved ? 'text-amber-500' : ''} />
          </button>
        }
        subtitle={`${university.country} shortlist detail`}
        title="University detail"
      />

      <div className="space-y-5">
        <SurfaceCard className="overflow-hidden bg-[linear-gradient(145deg,rgba(12,22,40,1),rgba(23,54,123,0.96))] text-white">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <Badge tone="brand" className="bg-white/10 text-brand-50">
                  {university.matchLabel}
                </Badge>
                <p className="font-display text-[2rem] font-semibold leading-[0.95] tracking-[-0.06em]">
                  {university.name}
                </p>
                <p className="text-sm text-slate-200">
                  {university.degree} in {university.program}
                </p>
              </div>
              <div className="rounded-[24px] bg-white/10 px-4 py-3 text-center">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Fit score</p>
                <p className="font-display text-2xl font-semibold">{university.fitScore}%</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[22px] bg-white/8 p-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Tuition</p>
                <p className="mt-2 text-sm font-medium text-white">{university.tuition}</p>
              </div>
              <div className="rounded-[22px] bg-white/8 p-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Location</p>
                <p className="mt-2 text-sm font-medium text-white">
                  {university.city}, {university.country}
                </p>
              </div>
              <div className="rounded-[22px] bg-white/8 p-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Intake</p>
                <p className="mt-2 text-sm font-medium text-white">{university.intake}</p>
              </div>
              <div className="rounded-[22px] bg-white/8 p-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Processing</p>
                <p className="mt-2 text-sm font-medium text-white">{university.processingTime}</p>
              </div>
            </div>
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <SectionHeader eyebrow="Why it fits" title="Recommendation rationale" />
          <p className="text-sm leading-6 text-slate-600">{university.overview}</p>
          <div className="space-y-3">
            {university.highlights.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-[22px] bg-slate-50 p-4">
                <Star className="mt-1 text-amber-500" size={16} />
                <p className="text-sm leading-6 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <SectionHeader eyebrow="Admissions facts" title="Funding and timing" />
          <div className="grid gap-3">
            <div className="flex items-start gap-3 rounded-[22px] bg-slate-50 p-4">
              <Wallet className="mt-1 text-emerald-600" size={16} />
              <div>
                <p className="font-semibold text-slate-900">{university.scholarship}</p>
                <p className="text-sm leading-6 text-slate-600">Scholarship signal for this profile</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-[22px] bg-slate-50 p-4">
              <Clock3 className="mt-1 text-brand-600" size={16} />
              <div>
                <p className="font-semibold text-slate-900">{university.deadline}</p>
                <p className="text-sm leading-6 text-slate-600">{university.applicationFee}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-[22px] bg-slate-50 p-4">
              <Globe2 className="mt-1 text-cyan-600" size={16} />
              <div>
                <p className="font-semibold text-slate-900">{university.accommodation}</p>
                <p className="text-sm leading-6 text-slate-600">Arrival support and housing readiness</p>
              </div>
            </div>
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <SectionHeader eyebrow="Next steps" title="Move this option forward" />
          <div className="space-y-3">
            {university.nextSteps.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-[22px] bg-slate-50 p-4">
                <CheckCircle2 className="text-emerald-600" size={16} />
                <p className="text-sm font-medium text-slate-700">{item}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <Button className="flex-1" to={`/student/checklist/${university.id}`}>
              Review checklist
            </Button>
            <Button className="flex-1" to="/student/ai-chat" variant="secondary">
              Ask AI
            </Button>
          </div>
        </SurfaceCard>
      </div>
    </Page>
  )
}

export function ChecklistScreen() {
  const params = useParams()
  const university = universityById(params.id)

  if (!university) {
    return (
      <Page>
        <TopBar back subtitle="Checklist" title="Not found" />
        <EmptyState
          action={<Button to="/student/recommendations">Back to recommendations</Button>}
          description="The checklist is only available for the predefined recommendation set."
          title="Checklist unavailable"
        />
      </Page>
    )
  }

  const items =
    checklistByUniversity[university.id] ??
    university.nextSteps.map((item, index) => ({
      id: `${university.id}-${index}`,
      title: item,
      detail: 'Generated from the next-steps section of the recommendation detail page.',
      status: index === 0 ? 'current' : 'upcoming',
    }))

  const completed = items.filter((item) => item.status === 'done').length
  const currentCount = items.filter((item) => item.status === 'current').length
  const upcomingCount = items.filter((item) => item.status === 'upcoming').length
  const progress = Math.round((completed / items.length) * 100)

  return (
    <Page>
      <TopBar back subtitle={university.name} title="Application checklist" />

      <div className="space-y-5">
        <SurfaceCard className="space-y-4 bg-[linear-gradient(180deg,rgba(225,235,255,0.92),rgba(255,255,255,0.95))]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <Badge tone="brand">Readiness snapshot</Badge>
              <p className="mt-3 font-display text-[1.6rem] font-semibold tracking-[-0.05em] text-slate-950">
                {progress}% packaged for submission
              </p>
            </div>
            <CheckCircle2 className="text-emerald-600" size={22} />
          </div>
          <ProgressBar value={progress} />
          <p className="text-sm leading-6 text-slate-600">
            The internal application pack is moving well. Clear the passport rescan and the remaining
            referee step to unlock automated submission prep.
          </p>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-[20px] bg-white/85 p-3 text-center">
              <p className="text-[11px] uppercase tracking-[0.16em] text-emerald-600">Done</p>
              <p className="mt-2 font-display text-xl font-semibold text-slate-950">{completed}</p>
            </div>
            <div className="rounded-[20px] bg-white/85 p-3 text-center">
              <p className="text-[11px] uppercase tracking-[0.16em] text-brand-600">Current</p>
              <p className="mt-2 font-display text-xl font-semibold text-slate-950">{currentCount}</p>
            </div>
            <div className="rounded-[20px] bg-white/85 p-3 text-center">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">Upcoming</p>
              <p className="mt-2 font-display text-xl font-semibold text-slate-950">{upcomingCount}</p>
            </div>
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <SectionHeader eyebrow="Checklist" title="Tasks by current status" />
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex items-start gap-3 rounded-[24px] bg-slate-50 p-4">
                <div
                  className={cn(
                    'mt-1 flex h-10 w-10 items-center justify-center rounded-2xl',
                    item.status === 'done'
                      ? 'bg-emerald-100 text-emerald-700'
                      : item.status === 'current'
                        ? 'bg-brand-100 text-brand-700'
                        : 'bg-slate-200 text-slate-500',
                  )}
                >
                  {item.status === 'done' ? <CheckCircle2 size={18} /> : <Clock3 size={18} />}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <Badge tone={item.status === 'done' ? 'emerald' : item.status === 'current' ? 'brand' : 'slate'}>
                      {item.status}
                    </Badge>
                  </div>
                  <p className="text-sm leading-6 text-slate-600">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-3 border border-emerald-200 bg-emerald-50/70">
          <div className="flex items-center gap-2 text-emerald-800">
            <CheckCircle2 size={16} />
            <p className="font-semibold">Success state</p>
          </div>
          <p className="text-sm leading-6 text-emerald-900/80">
            Academic documents are already validated, so once the remaining identity file is fixed this case
            can move into a faster submission queue.
          </p>
        </SurfaceCard>

        <div className="flex gap-3">
          <Button className="flex-1" to="/student/documents">
            Manage documents
          </Button>
          <Button className="flex-1" to="/student/progress" variant="secondary">
            View progress
          </Button>
        </div>
      </div>
    </Page>
  )
}

export function DocumentsScreen() {
  const readyDocuments = uploadDocuments.filter((item) => item.status === 'verified')
  const attentionDocuments = uploadDocuments.filter(
    (item) => item.status === 'rejected' || item.status === 'needs-review',
  )
  const uploadingDocuments = uploadDocuments.filter((item) => item.status === 'uploading')
  const missingDocuments = uploadDocuments.filter((item) => item.status === 'missing')
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])
  const uploadedFileChips = uploadDocuments
    .filter((item) => item.fileName)
    .map((item) => item.fileName as string)
  const allUploadedFileChips = [...new Set([...selectedFiles, ...uploadedFileChips])]

  const openFilePicker = () => {
    fileInputRef.current?.click()
  }

  const handleSelectedFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return

    setSelectedFiles((current) => [
      ...new Set([
        ...current,
        ...Array.from(files).map((file) => file.name),
      ]),
    ])
  }

  return (
    <Page>
      <TopBar subtitle="Upload states, validation feedback, and document readiness." title="Documents" />

      <div className="space-y-5">
        <SurfaceCard className="space-y-4 bg-[linear-gradient(180deg,rgba(12,22,40,0.98),rgba(24,42,74,0.94))] text-white">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-[22px] bg-white/8 p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Verified</p>
              <p className="mt-2 font-display text-2xl font-semibold">{readyDocuments.length}</p>
            </div>
            <div className="rounded-[22px] bg-white/8 p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Attention</p>
              <p className="mt-2 font-display text-2xl font-semibold">{attentionDocuments.length}</p>
            </div>
            <div className="rounded-[22px] bg-white/8 p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Uploading</p>
              <p className="mt-2 font-display text-2xl font-semibold">{uploadingDocuments.length}</p>
            </div>
          </div>
          <p className="text-sm leading-6 text-slate-300">
            Designed to feel native-quality: chips for files, clear review states, and enough specificity to
            guide the next action without technical friction.
          </p>
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <input
            ref={fileInputRef}
            multiple
            className="hidden"
            type="file"
            onChange={(event) => handleSelectedFiles(event.target.files)}
          />
          <SectionHeader
            action={
              <Button type="button" variant="secondary" onClick={openFilePicker}>
                Choose files
              </Button>
            }
            eyebrow="Quick upload"
            title="Drag and drop new supporting documents"
            description="Accepted formats: PDF, JPG, PNG, DOCX. Files route straight into this case with review status updates."
          />
          <div
            className="cursor-pointer rounded-[26px] border border-dashed border-brand-200 bg-[linear-gradient(180deg,rgba(239,244,255,0.95),rgba(255,255,255,0.95))] p-5 text-center transition-all duration-300 hover:border-brand-300 hover:bg-[linear-gradient(180deg,rgba(232,242,255,0.98),rgba(255,255,255,0.98))]"
            role="button"
            tabIndex={0}
            onClick={openFilePicker}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                openFilePicker()
              }
            }}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[22px] bg-brand-100 text-brand-700">
              <UploadCloud size={22} />
            </div>
            <p className="mt-4 font-display text-xl font-semibold tracking-[-0.04em] text-slate-950">
              Drop files here to stage them for review
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Ideal for updated passport scans, new financial evidence, test scores, and revised SOP drafts.
            </p>
          </div>
          {selectedFiles.length > 0 ? (
            <div className="rounded-[22px] border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-sm leading-6 text-emerald-800">
              {selectedFiles.length} new file{selectedFiles.length === 1 ? '' : 's'} added to the demo upload tray.
            </div>
          ) : null}
          <div className="space-y-3">
            <p className="text-sm font-semibold text-slate-700">Uploaded file chips</p>
            <div className="flex flex-wrap gap-2">
              {allUploadedFileChips.map((chip) => (
                <Chip key={chip} className="pointer-events-none">
                  {chip}
                </Chip>
              ))}
            </div>
          </div>
        </SurfaceCard>

        {attentionDocuments.length > 0 ? (
          <div className="space-y-4">
            <SectionHeader eyebrow="Needs attention" title="Fix these first" />
            {attentionDocuments.map((document) => (
              <UploadCard
                key={document.id}
                action={<span>{document.status === 'rejected' ? 'Action needed' : 'Review pending'}</span>}
                category={
                  document.fileName ? `${document.category} | ${document.fileName}` : document.category
                }
                meta={document.lastUpdated}
                note={document.note}
                progress={document.progress}
                status={document.status}
                title={document.name}
              />
            ))}
          </div>
        ) : null}

        {readyDocuments.length > 0 ? (
          <div className="space-y-4">
            <SectionHeader eyebrow="Ready for packaging" title="Approved documents" />
            {readyDocuments.map((document) => (
              <UploadCard
                key={document.id}
                action={<span>Submission ready</span>}
                category={
                  document.fileName ? `${document.category} | ${document.fileName}` : document.category
                }
                meta={document.lastUpdated}
                note={document.note}
                status={document.status}
                title={document.name}
              />
            ))}
          </div>
        ) : null}

        {uploadingDocuments.length > 0 || missingDocuments.length > 0 ? (
          <div className="space-y-4">
            <SectionHeader eyebrow="Pending and missing" title="Still in motion" />
            {[...uploadingDocuments, ...missingDocuments].map((document) => (
              <UploadCard
                key={document.id}
                action={<span>{document.status === 'missing' ? 'Not added yet' : 'Processing upload'}</span>}
                category={
                  document.fileName ? `${document.category} | ${document.fileName}` : document.category
                }
                meta={document.lastUpdated}
                note={document.note}
                progress={document.progress}
                status={document.status}
                title={document.name}
              />
            ))}
          </div>
        ) : null}

        <EmptyState
          action={<Button to="/student/checklist/dundee-data-science">Review checklist</Button>}
          description="Visa biometrics and CAS-specific documents are not required at this stage, so the locker is intentionally empty."
          title="No visa-stage files requested yet"
        />
      </div>
    </Page>
  )
}

export function StudentProgressScreen() {
  const [tab, setTab] = useState<'timeline' | 'tasks'>('timeline')
  const completedMilestones = studentMilestones.filter((item) => item.status === 'done').length
  const currentMilestone = studentMilestones.find((item) => item.status === 'current')
  const overallProgress = Math.round((completedMilestones / studentMilestones.length) * 100)

  return (
    <Page>
      <TopBar subtitle="Follow the application from setup to submission readiness." title="Progress tracker" />

      <div className="space-y-5">
        <SurfaceCard className="space-y-4 bg-[linear-gradient(180deg,rgba(225,235,255,0.92),rgba(255,255,255,0.9))]">
          <Badge tone="brand">Current status</Badge>
          <p className="font-display text-[1.8rem] font-semibold tracking-[-0.05em] text-slate-950">
            {currentMilestone?.title ?? 'Application in progress'}
          </p>
          <p className="text-sm leading-6 text-slate-600">
            {currentMilestone?.detail ??
              'Your application is advancing steadily through the admissions workflow.'}
          </p>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>Progress toward first submission</span>
              <span>{overallProgress}%</span>
            </div>
            <ProgressBar value={overallProgress} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-[20px] bg-white/85 p-3 text-center">
              <p className="text-[11px] uppercase tracking-[0.16em] text-emerald-600">Done</p>
              <p className="mt-2 font-display text-xl font-semibold text-slate-950">{completedMilestones}</p>
            </div>
            <div className="rounded-[20px] bg-white/85 p-3 text-center">
              <p className="text-[11px] uppercase tracking-[0.16em] text-brand-600">Current</p>
              <p className="mt-2 font-display text-xl font-semibold text-slate-950">{currentMilestone ? 1 : 0}</p>
            </div>
            <div className="rounded-[20px] bg-white/85 p-3 text-center">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">Total</p>
              <p className="mt-2 font-display text-xl font-semibold text-slate-950">{studentMilestones.length}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button className="flex-1" to="/student/documents">
              Open documents
            </Button>
            <Button className="flex-1" to="/student/ai-chat" variant="secondary">
              Ask AI
            </Button>
          </div>
        </SurfaceCard>

        <TabBar
          options={[
            { label: 'Timeline', value: 'timeline' },
            { label: 'Tasks', value: 'tasks' },
          ]}
          value={tab}
          onChange={setTab}
        />

        {tab === 'timeline' ? (
          <SurfaceCard className="space-y-4">
            <SectionHeader eyebrow="Status timeline" title="Journey so far" />
            <Timeline items={studentMilestones} />
          </SurfaceCard>
        ) : (
          <div className="space-y-4">
            {[
              {
                title: 'Passport rescan',
                detail: 'Highest priority item blocking final package review.',
                tone: 'rose',
              },
              {
                title: 'Final SOP tone approval',
                detail: 'Counsellor is polishing the opening narrative for stronger positioning.',
                tone: 'amber',
              },
              {
                title: 'Queue university submission',
                detail: 'Will activate automatically once the missing ID file is cleared.',
                tone: 'brand',
              },
            ].map((task) => (
              <SurfaceCard key={task.title} className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge tone={task.tone === 'rose' ? 'rose' : task.tone === 'amber' ? 'amber' : 'brand'}>
                    {task.tone === 'rose' ? 'Urgent' : task.tone === 'amber' ? 'Pending' : 'Queued'}
                  </Badge>
                  <p className="font-semibold text-slate-900">{task.title}</p>
                </div>
                <p className="text-sm leading-6 text-slate-600">{task.detail}</p>
              </SurfaceCard>
            ))}
          </div>
        )}
      </div>
    </Page>
  )
}

export function SavedScreen() {
  const [tab, setTab] = useState<'saved' | 'compared'>('saved')
  const { savedIds, toggleSaved } = usePrototype()
  const savedUniversities = universities.filter((item) => savedIds.includes(item.id))

  return (
    <Page>
      <TopBar subtitle="Return to the options worth revisiting." title="Saved universities" />

      <div className="space-y-5">
        <TabBar
          options={[
            { label: 'Saved', value: 'saved' },
            { label: 'Compared', value: 'compared' },
          ]}
          value={tab}
          onChange={setTab}
        />

        {tab === 'saved' ? (
          savedUniversities.length > 0 ? (
            <div className="space-y-4">
              {savedUniversities.map((university) => (
                <UniversityCard
                  key={university.id}
                  saved
                  university={university}
                  onToggleSave={() => toggleSaved(university.id)}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              action={<Button to="/student/recommendations">Explore recommendations</Button>}
              description="Start bookmarking strong-fit universities and they will collect here."
              title="Your shortlist is empty"
            />
          )
        ) : (
          <EmptyState
            action={<Button to="/student/recommendations">Build a comparison set</Button>}
            description="Side-by-side comparison is ready for the next iteration, but no options have been added yet."
            title="No comparison board created"
          />
        )}
      </div>
    </Page>
  )
}

export function NotificationsScreen() {
  const [filter, setFilter] = useState<'all' | 'unread' | 'system'>('all')

  const filtered = notifications.filter((item) => {
    if (filter === 'unread') return item.unread
    if (filter === 'system') return item.type !== 'message'
    return true
  })

  return (
    <Page>
      <TopBar back subtitle="Alerts, milestone updates, and counsellor notes." title="Notifications" />

      <div className="space-y-5">
        <TabBar
          options={[
            { label: 'All', value: 'all' },
            { label: 'Unread', value: 'unread' },
            { label: 'System', value: 'system' },
          ]}
          value={filter}
          onChange={setFilter}
        />

        {filtered.length === 0 ? (
          <EmptyState
            action={<Button to="/student/home">Back home</Button>}
            description="Everything in this notification category has already been addressed."
            title="Nothing left to review"
          />
        ) : (
          <div className="space-y-4">
            {filtered.map((item) => (
              <SurfaceCard key={item.id} className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        'flex h-11 w-11 items-center justify-center rounded-2xl',
                        item.type === 'alert'
                          ? 'bg-rose-100 text-rose-700'
                          : item.type === 'success'
                            ? 'bg-emerald-100 text-emerald-700'
                            : item.type === 'progress'
                              ? 'bg-cyan-100 text-cyan-700'
                              : 'bg-brand-100 text-brand-700',
                      )}
                    >
                      {item.type === 'alert' ? <AlertTriangle size={18} /> : item.type === 'success' ? <CheckCircle2 size={18} /> : item.type === 'progress' ? <Sparkles size={18} /> : <MessagesSquare size={18} />}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{item.title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{item.detail}</p>
                    </div>
                  </div>
                  {item.unread ? <Badge tone={toneForNotification(item.type)}>New</Badge> : null}
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{item.time}</p>
              </SurfaceCard>
            ))}
          </div>
        )}
      </div>
    </Page>
  )
}
