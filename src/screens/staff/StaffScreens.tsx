import {
  Activity,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  FileSearch,
  Filter,
  Globe2,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  WalletCards,
} from 'lucide-react'
import { useDeferredValue, useState } from 'react'
import { useParams } from 'react-router-dom'

import { Page, TopBar } from '../../components/layout/AppLayout'
import {
  Badge,
  Button,
  Chip,
  EmptyState,
  InputField,
  ProgressBar,
  SectionHeader,
  SegmentedControl,
  StatCard,
  SurfaceCard,
  TabBar,
  Timeline,
} from '../../components/ui/primitives'
import {
  profileSelections,
  staffApplications,
  type StaffApplication,
  type StaffCaseNote,
  type StaffDocumentQueueItem,
  type StaffDocumentStatus,
  staffDocumentQueue,
  staffMetrics,
  staffStatusBreakdown,
  type StaffStudent,
  staffStudents,
  staffUrgentTasks,
} from '../../data/mockData'

type ApplicationTab = 'all' | 'needs-action' | 'in-progress' | 'offer-ready'
type DocumentTab = 'all' | 'needs-action' | 'reviewing' | 'verified'
type DocumentFilter = 'all' | 'missing' | 'clear'
type StudentTab = 'all' | 'attention' | 'healthy'

function applicationTone(status: StaffApplication['status']) {
  if (status === 'Offer ready') return 'emerald'
  if (status === 'Submitted') return 'cyan'
  if (status === 'Waiting docs') return 'amber'
  return 'brand'
}

function urgencyTone(urgency: StaffApplication['urgency']) {
  if (urgency === 'High') return 'rose'
  if (urgency === 'Medium') return 'amber'
  return 'slate'
}

function documentTone(status: StaffDocumentStatus) {
  if (status === 'Verified') return 'emerald'
  if (status === 'Reviewing') return 'brand'
  if (status === 'Missing') return 'amber'
  return 'rose'
}

function studentRiskTone(risk: StaffStudent['risk']) {
  if (risk === 'Healthy') return 'emerald'
  if (risk === 'Waiting docs') return 'amber'
  if (risk === 'Needs attention') return 'rose'
  return 'brand'
}

function noteTone(role: StaffCaseNote['role']) {
  if (role === 'Operations') return 'cyan'
  if (role === 'Finance') return 'emerald'
  if (role === 'Visa') return 'amber'
  return 'brand'
}

function queueItemByApplicationId(applicationId: string) {
  return staffDocumentQueue.filter((item) => item.applicationId === applicationId)
}

function applicationById(id?: string) {
  return staffApplications.find((item) => item.id === id)
}

function studentById(id?: string) {
  return staffStudents.find((item) => item.id === id)
}

function applicationByStudentId(studentId?: string) {
  return staffApplications.find((item) => item.studentId === studentId)
}

function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: T[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <div className="space-y-2">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">{label}</p>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {options.map((option) => (
          <Chip key={option} selected={value === option} onClick={() => onChange(option)}>
            {option}
          </Chip>
        ))}
      </div>
    </div>
  )
}

function NoteCard({ note }: { note: StaffCaseNote }) {
  return (
    <div className="space-y-3 rounded-[22px] bg-slate-50 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <p className="font-semibold text-slate-900">{note.author}</p>
            <Badge tone={noteTone(note.role)}>{note.role}</Badge>
          </div>
          <p className="text-xs uppercase tracking-[0.16em] text-slate-400">{note.time}</p>
        </div>
      </div>
      <p className="text-sm leading-6 text-slate-600">{note.text}</p>
    </div>
  )
}

function DocumentQueueCard({
  item,
  cta = true,
}: {
  item: StaffDocumentQueueItem
  cta?: boolean
}) {
  return (
    <SurfaceCard className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge tone={documentTone(item.status)}>{item.status}</Badge>
            <Badge tone="slate">{item.category}</Badge>
          </div>
          <div>
            <p className="font-semibold text-slate-900">{item.document}</p>
            <p className="text-sm text-slate-500">
              {item.student} / {item.country} / {item.intake}
            </p>
          </div>
        </div>
        <div className="rounded-[20px] bg-slate-50 px-3 py-2 text-right">
          <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Target</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">{item.eta}</p>
        </div>
      </div>

      <p className="text-sm leading-6 text-slate-600">{item.note}</p>

      <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-slate-400">
        <span>Updated {item.updatedAt}</span>
        {cta ? (
          <Button to={`/staff/applications/${item.applicationId}`} variant="ghost">
            Open case
          </Button>
        ) : null}
      </div>
    </SurfaceCard>
  )
}

function ApplicationCard({ application }: { application: StaffApplication }) {
  const verifiedDocs = application.documents.filter((item) => item.status === 'Verified').length
  const blockers = application.documents.filter((item) => item.status !== 'Verified')

  return (
    <SurfaceCard className="space-y-0 overflow-hidden p-0">
      <div className="bg-[linear-gradient(140deg,rgba(10,16,29,1),rgba(31,52,95,0.96))] px-5 pb-5 pt-4 text-white">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-[22px] bg-white/10 text-sm font-semibold text-white">
              {application.avatar}
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                <Badge tone="slate" className="bg-white/12 text-slate-50">
                  {application.country}
                </Badge>
                <Badge tone="slate" className="bg-white/12 text-slate-50">
                  {application.intake}
                </Badge>
              </div>
              <div>
                <p className="font-semibold text-white">{application.studentName}</p>
                <p className="text-sm text-slate-200">{application.university}</p>
              </div>
            </div>
          </div>
          <div className="space-y-2 text-right">
            <Badge tone={applicationTone(application.status)}>{application.status}</Badge>
            <Badge tone={urgencyTone(application.urgency)}>{application.urgency} priority</Badge>
          </div>
        </div>

        <div className="mt-4 space-y-1">
          <p className="font-display text-[1.32rem] font-semibold tracking-[-0.04em] text-white">
            {application.program}
          </p>
          <p className="text-sm text-slate-200">{application.counsellor} owns this case</p>
        </div>
      </div>

      <div className="space-y-4 px-5 pb-5 pt-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-[22px] bg-slate-50 p-3">
            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Fit</p>
            <p className="mt-2 font-display text-xl font-semibold text-slate-950">{application.fitScore}%</p>
          </div>
          <div className="rounded-[22px] bg-slate-50 p-3">
            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Ready</p>
            <p className="mt-2 font-display text-xl font-semibold text-slate-950">{application.completion}%</p>
          </div>
          <div className="rounded-[22px] bg-slate-50 p-3">
            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Verified</p>
            <p className="mt-2 font-display text-xl font-semibold text-slate-950">
              {verifiedDocs}/{application.documents.length}
            </p>
          </div>
        </div>

        <div className="rounded-[24px] bg-[linear-gradient(180deg,rgba(241,246,255,0.9),rgba(255,255,255,0.9))] p-4">
          <div className="flex items-center justify-between text-sm">
            <p className="font-semibold text-slate-900">Case readiness</p>
            <span className="text-slate-500">{application.updatedAt}</span>
          </div>
          <ProgressBar className="mt-3" value={application.completion} />
          <p className="mt-3 text-sm leading-6 text-slate-600">{application.nextAction}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge tone="cyan">{application.budget}</Badge>
          <Badge tone="brand">{application.countryMix}</Badge>
          {blockers.length > 0 ? (
            <Badge tone="amber">{blockers.length} verification item{blockers.length > 1 ? 's' : ''}</Badge>
          ) : (
            <Badge tone="emerald">No blockers</Badge>
          )}
        </div>

        <div className="flex gap-3">
          <Button className="flex-1" to={`/staff/applications/${application.id}`}>
            Open case
          </Button>
          <Button className="flex-1" to={`/staff/students/${application.studentId}`} variant="secondary">
            Student profile
          </Button>
        </div>
      </div>
    </SurfaceCard>
  )
}

export function StaffDashboardScreen() {
  const needsActionDocs = staffDocumentQueue.filter(
    (item) => item.status === 'Missing' || item.status === 'Rescan needed',
  )

  return (
    <Page>
      <TopBar
        right={
          <Button to="/staff/applications" variant="secondary">
            Open pipeline
          </Button>
        }
        subtitle="A calm, information-rich control tower for admissions operations."
        title="Staff dashboard"
      />

      <div className="space-y-5">
        <SurfaceCard className="space-y-5 overflow-hidden bg-[linear-gradient(140deg,rgba(9,15,26,1),rgba(31,52,95,0.96))] text-white">
          <div className="flex items-start justify-between gap-3">
            <div>
              <Badge tone="brand" className="bg-white/10 text-brand-50">
                Meridian operations
              </Badge>
              <p className="mt-3 font-display text-[1.95rem] font-semibold tracking-[-0.06em]">
                Every student case, moving with clarity.
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                Watch pipeline health, high-risk documents, and counsellor follow-ups from one premium mobile
                workspace.
              </p>
            </div>
            <BriefcaseBusiness className="text-cyan-300" size={24} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[24px] bg-white/8 p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Urgent today</p>
              <p className="mt-2 font-display text-2xl font-semibold">4</p>
              <p className="mt-1 text-sm text-slate-200">Passport, interview, and deposit actions</p>
            </div>
            <div className="rounded-[24px] bg-white/8 p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Pending docs</p>
              <p className="mt-2 font-display text-2xl font-semibold">{needsActionDocs.length}</p>
              <p className="mt-1 text-sm text-slate-200">Submission blockers currently in queue</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button className="flex-1" to="/staff/documents">
              Review documents
            </Button>
            <Button className="flex-1" to="/staff/students" variant="secondary">
              Student view
            </Button>
          </div>
        </SurfaceCard>

        <div className="grid grid-cols-2 gap-3">
          {staffMetrics.map((metric) => (
            <StatCard
              key={metric.label}
              delta={metric.delta}
              label={metric.label}
              tone={metric.tone}
              value={metric.value}
            />
          ))}
        </div>

        <SurfaceCard className="space-y-4">
          <SectionHeader
            action={
              <Button to="/staff/applications" variant="ghost">
                Open cases
              </Button>
            }
            eyebrow="Status breakdown"
            title="Pipeline by stage"
            description="A quick view of where operational energy is landing right now."
          />
          <div className="space-y-3">
            {staffStatusBreakdown.map((stage, index) => (
              <div
                key={stage.label}
                className="rounded-[24px] border border-slate-200/70 bg-[linear-gradient(180deg,rgba(248,250,252,0.92),rgba(255,255,255,0.96))] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2">
                    <Badge tone={stage.tone}>{stage.label}</Badge>
                    <p className="text-sm leading-6 text-slate-600">{stage.detail}</p>
                  </div>
                  <p className="font-display text-[1.7rem] font-semibold tracking-[-0.05em] text-slate-950">
                    {stage.value}
                  </p>
                </div>
                <ProgressBar className="mt-4" value={100 - index * 14} />
              </div>
            ))}
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <SectionHeader eyebrow="Urgent tasks" title="Today&apos;s highest-priority moves" />
          <div className="space-y-3">
            {staffUrgentTasks.map((task) => (
              <div
                key={task.id}
                className="rounded-[24px] border border-slate-200/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(248,250,252,0.94))] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge tone={task.tone}>{task.due}</Badge>
                      <Badge tone="slate">Priority queue</Badge>
                    </div>
                    <p className="font-semibold text-slate-900">{task.title}</p>
                    <p className="text-sm leading-6 text-slate-600">{task.detail}</p>
                  </div>
                  <Button to={task.to} variant="ghost">
                    Open
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <SectionHeader
            action={
              <Button to="/staff/documents" variant="ghost">
                Full queue
              </Button>
            }
            eyebrow="Pending document alerts"
            title="Verification items requiring attention"
          />
          <div className="space-y-4">
            {staffDocumentQueue
              .filter((item) => item.status !== 'Verified')
              .slice(0, 3)
              .map((item) => (
                <DocumentQueueCard key={item.id} item={item} cta={false} />
              ))}
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <SectionHeader
            action={
              <Button to="/staff/applications" variant="ghost">
                See all
              </Button>
            }
            eyebrow="Cases"
            title="Recently active applications"
          />
          <div className="space-y-4">
            {staffApplications.slice(0, 3).map((application) => (
              <ApplicationCard key={application.id} application={application} />
            ))}
          </div>
        </SurfaceCard>
      </div>
    </Page>
  )
}

export function StaffApplicationsScreen() {
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<ApplicationTab>('all')
  const [country, setCountry] = useState('All')
  const [intake, setIntake] = useState('All')
  const [stage, setStage] = useState('All')
  const [docFilter, setDocFilter] = useState<DocumentFilter>('all')
  const deferredQuery = useDeferredValue(query)

  const countries = ['All', ...new Set(staffApplications.map((item) => item.country))]
  const intakes = ['All', ...new Set(staffApplications.map((item) => item.intake))]
  const stages = ['All', ...new Set(staffApplications.map((item) => item.status))]

  const filtered = staffApplications.filter((application) => {
    const text = `${application.studentName} ${application.university} ${application.program} ${application.counsellor}`.toLowerCase()
    const matchesText =
      deferredQuery.trim() === '' || text.includes(deferredQuery.trim().toLowerCase())
    const matchesCountry = country === 'All' || application.country === country
    const matchesIntake = intake === 'All' || application.intake === intake
    const matchesStage = stage === 'All' || application.status === stage
    const matchesDocs =
      docFilter === 'all' ? true : docFilter === 'missing' ? application.missingDocs > 0 : application.missingDocs === 0
    const matchesTab =
      tab === 'all'
        ? true
        : tab === 'needs-action'
          ? application.status === 'Needs review' || application.status === 'Waiting docs' || application.missingDocs > 0
          : tab === 'in-progress'
            ? application.status === 'Submitted' || application.status === 'Interview'
            : application.status === 'Offer ready'

    return matchesText && matchesCountry && matchesIntake && matchesStage && matchesDocs && matchesTab
  })

  const visibleHighPriority = filtered.filter((item) => item.urgency === 'High').length
  const visibleMissingDocs = filtered.reduce((sum, item) => sum + item.missingDocs, 0)

  return (
    <Page>
      <TopBar subtitle="Search, triage, and move cases with operational calm." title="Applications" />

      <div className="space-y-5">
        <SurfaceCard className="space-y-4 bg-[linear-gradient(180deg,rgba(241,246,255,0.92),rgba(255,255,255,0.94))]">
          <InputField
            className="space-y-0"
            hint="Search by student, university, program, or counsellor."
            icon={<Search size={18} />}
            onChange={setQuery}
            placeholder="Search cases"
            readOnly={false}
            trailing={<Filter size={16} />}
            value={query}
          />

          <SegmentedControl
            options={[
              { label: 'All', value: 'all' },
              { label: 'Needs action', value: 'needs-action' },
              { label: 'In progress', value: 'in-progress' },
              { label: 'Offer ready', value: 'offer-ready' },
            ]}
            value={tab}
            onChange={setTab}
          />

          <FilterGroup options={countries} value={country} onChange={setCountry} label="Country" />
          <FilterGroup options={intakes} value={intake} onChange={setIntake} label="Intake" />
          <FilterGroup options={stages} value={stage} onChange={setStage} label="Stage" />
          <FilterGroup
            label="Missing documents"
            onChange={setDocFilter}
            options={['all', 'missing', 'clear']}
            value={docFilter}
          />
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <SectionHeader
            action={
              <Button
                onClick={() => {
                  setQuery('')
                  setTab('all')
                  setCountry('All')
                  setIntake('All')
                  setStage('All')
                  setDocFilter('all')
                }}
                variant="ghost"
              >
                Reset
              </Button>
            }
            eyebrow="Focus queue"
            title={`${filtered.length} matching case${filtered.length === 1 ? '' : 's'}`}
            description="This view balances search, stage, destination, intake, and document readiness."
          />

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-[22px] bg-slate-50 p-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Urgent</p>
              <p className="mt-2 font-display text-xl font-semibold text-slate-950">{visibleHighPriority}</p>
            </div>
            <div className="rounded-[22px] bg-slate-50 p-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Missing docs</p>
              <p className="mt-2 font-display text-xl font-semibold text-slate-950">{visibleMissingDocs}</p>
            </div>
            <div className="rounded-[22px] bg-slate-50 p-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Ready avg</p>
              <p className="mt-2 font-display text-xl font-semibold text-slate-950">
                {filtered.length === 0
                  ? '0%'
                  : `${Math.round(filtered.reduce((sum, item) => sum + item.completion, 0) / filtered.length)}%`}
              </p>
            </div>
          </div>
        </SurfaceCard>

        {filtered.length === 0 ? (
          <EmptyState
            action={
              <Button
                onClick={() => {
                  setQuery('')
                  setTab('all')
                  setCountry('All')
                  setIntake('All')
                  setStage('All')
                  setDocFilter('all')
                }}
              >
                Clear filters
              </Button>
            }
            description="Try widening the stage or document filter to bring more student cases back into view."
            title="No applications match this queue"
          />
        ) : (
          <div className="space-y-4">
            {filtered.map((application) => (
              <ApplicationCard key={application.id} application={application} />
            ))}
          </div>
        )}
      </div>
    </Page>
  )
}

export function StaffApplicationDetailScreen() {
  const params = useParams()
  const application = applicationById(params.id)
  const [status, setStatus] = useState<StaffApplication['status']>(application?.status ?? 'Needs review')
  const statusOptions: StaffApplication['status'][] = [
    'Needs review',
    'Waiting docs',
    'Submitted',
    'Interview',
    'Offer ready',
  ]

  if (!application) {
    return (
      <Page>
        <TopBar back subtitle="Application detail" title="Not found" />
        <EmptyState
          action={<Button to="/staff/applications">Back to applications</Button>}
          description="The requested staff case does not exist in the current prototype dataset."
          title="Application case unavailable"
        />
      </Page>
    )
  }

  const student = studentById(application.studentId)
  const blockers = application.documents.filter((item) => item.status !== 'Verified')
  const queueItems = queueItemByApplicationId(application.id)

  return (
    <Page>
      <TopBar
        back
        right={
          <Button to={`/staff/students/${application.studentId}`} variant="secondary">
            Student
          </Button>
        }
        subtitle={application.studentName}
        title="Case detail"
      />

      <div className="space-y-5">
        <SurfaceCard className="space-y-5 overflow-hidden bg-[linear-gradient(140deg,rgba(9,15,26,1),rgba(31,52,95,0.96))] text-white">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <Badge tone="slate" className="bg-white/12 text-slate-50">
                  {application.country}
                </Badge>
                <Badge tone="slate" className="bg-white/12 text-slate-50">
                  {application.intake}
                </Badge>
              </div>
              <div>
                <p className="font-display text-[1.8rem] font-semibold tracking-[-0.06em]">{application.university}</p>
                <p className="mt-1 text-sm text-slate-200">{application.program}</p>
              </div>
            </div>
            <div className="rounded-[24px] bg-white/10 px-4 py-3 text-center">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Fit</p>
              <p className="mt-2 font-display text-2xl font-semibold">{application.fitScore}%</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[22px] bg-white/8 p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Case owner</p>
              <p className="mt-2 text-sm font-medium text-white">{application.counsellor}</p>
            </div>
            <div className="rounded-[22px] bg-white/8 p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Readiness</p>
              <p className="mt-2 text-sm font-medium text-white">{application.completion}% ready</p>
            </div>
          </div>

          <div className="rounded-[24px] bg-white/8 p-4">
            <div className="flex items-center justify-between text-sm">
              <p className="font-semibold text-white">Next move</p>
              <span className="text-slate-300">{application.updatedAt}</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#60a5fa,#34d399)]"
                style={{ width: `${application.completion}%` }}
              />
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-200">{application.nextAction}</p>
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <SectionHeader eyebrow="Status controls" title="Update case state" />
          <div className="flex flex-wrap gap-2">
            {statusOptions.map((option) => (
              <Chip key={option} selected={status === option} onClick={() => setStatus(option)}>
                {option}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge tone={applicationTone(status)}>{status}</Badge>
            <Badge tone={urgencyTone(application.urgency)}>{application.urgency} priority</Badge>
            {blockers.length > 0 ? (
              <Badge tone="amber">{blockers.length} document blocker{blockers.length > 1 ? 's' : ''}</Badge>
            ) : (
              <Badge tone="emerald">Verification clear</Badge>
            )}
          </div>
          {status === 'Offer ready' ? (
            <div className="rounded-[22px] border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="flex items-center gap-2 text-emerald-800">
                <CheckCircle2 size={16} />
                <p className="font-semibold">Offer-stage handoff looks healthy</p>
              </div>
              <p className="mt-2 text-sm leading-6 text-emerald-900/80">
                Finance and counselling can now focus on deposit pacing, final student reassurance, and visa-prep
                sequencing.
              </p>
            </div>
          ) : null}
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <SectionHeader eyebrow="Applicant context" title="Student signals" />
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[22px] bg-slate-50 p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Budget</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{application.budget}</p>
            </div>
            <div className="rounded-[22px] bg-slate-50 p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Country mix</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{application.countryMix}</p>
            </div>
          </div>
          <div className="rounded-[22px] bg-slate-50 p-4">
            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Scholarship focus</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">{application.scholarshipFocus}</p>
          </div>
          {student ? (
            <div className="rounded-[22px] bg-brand-50/70 p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-brand-600">Student summary</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{student.profile}</p>
            </div>
          ) : null}
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <SectionHeader
            action={
              <Button to="/staff/documents" variant="ghost">
                Full document queue
              </Button>
            }
            eyebrow="Document review"
            title="Verification status"
          />
          <div className="space-y-3">
            {application.documents.map((document) => (
              <div key={document.id} className="rounded-[24px] border border-slate-200/70 bg-white/90 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <Badge tone={documentTone(document.status)}>{document.status}</Badge>
                      <Badge tone="slate">{document.category}</Badge>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{document.name}</p>
                      <p className="text-sm leading-6 text-slate-600">{document.note}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Owner</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{document.owner}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.16em] text-slate-400">{document.updatedAt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SurfaceCard>

        {queueItems.length > 0 ? (
          <SurfaceCard className="space-y-4">
            <SectionHeader eyebrow="Queue intelligence" title="Items surfaced in review queue" />
            <div className="space-y-4">
              {queueItems.map((item) => (
                <DocumentQueueCard key={item.id} item={item} cta={false} />
              ))}
            </div>
          </SurfaceCard>
        ) : null}

        <SurfaceCard className="space-y-4">
          <SectionHeader eyebrow="Progress timeline" title="Case activity" />
          <Timeline items={application.timeline.map((item, index) => ({ ...item, id: `${application.id}-${index}` }))} />
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <SectionHeader eyebrow="Internal notes" title="Notes history" />
          <div className="space-y-3">
            {application.notes.map((note) => (
              <NoteCard key={`${note.author}-${note.time}`} note={note} />
            ))}
          </div>
          <Button fullWidth to={`/staff/students/${application.studentId}`}>
            Open student profile
            <ArrowRight size={16} />
          </Button>
        </SurfaceCard>
      </div>
    </Page>
  )
}

export function StaffDocumentsScreen() {
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<DocumentTab>('all')
  const [country, setCountry] = useState('All')
  const [category, setCategory] = useState('All')
  const deferredQuery = useDeferredValue(query)

  const countries = ['All', ...new Set(staffDocumentQueue.map((item) => item.country))]
  const categories = ['All', ...new Set(staffDocumentQueue.map((item) => item.category))]

  const filtered = staffDocumentQueue.filter((item) => {
    const text = `${item.student} ${item.document} ${item.category}`.toLowerCase()
    const matchesText =
      deferredQuery.trim() === '' || text.includes(deferredQuery.trim().toLowerCase())
    const matchesCountry = country === 'All' || item.country === country
    const matchesCategory = category === 'All' || item.category === category
    const matchesTab =
      tab === 'all'
        ? true
        : tab === 'needs-action'
          ? item.status === 'Missing' || item.status === 'Rescan needed'
          : tab === 'reviewing'
            ? item.status === 'Reviewing'
            : item.status === 'Verified'

    return matchesText && matchesCountry && matchesCategory && matchesTab
  })

  const needsAction = staffDocumentQueue.filter(
    (item) => item.status === 'Missing' || item.status === 'Rescan needed',
  ).length
  const reviewing = staffDocumentQueue.filter((item) => item.status === 'Reviewing').length
  const verified = staffDocumentQueue.filter((item) => item.status === 'Verified').length

  return (
    <Page>
      <TopBar
        subtitle="Review uploads with strong status cues, deadlines, and direct case context."
        title="Document review"
      />

      <div className="space-y-5">
        <SurfaceCard className="space-y-4 overflow-hidden bg-[linear-gradient(180deg,rgba(241,246,255,0.92),rgba(255,255,255,0.94))]">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-[22px] bg-brand-100 text-brand-700">
              <ShieldCheck size={20} />
            </div>
            <div className="space-y-1">
              <p className="font-display text-[1.35rem] font-semibold tracking-[-0.04em] text-slate-950">
                Verification queue with real urgency signals
              </p>
              <p className="text-sm leading-6 text-slate-600">
                Keep high-risk files visible, protect submission windows, and let verified documents disappear from
                the noise.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-[22px] bg-white p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Needs action</p>
              <p className="mt-2 font-display text-2xl font-semibold text-slate-950">{needsAction}</p>
            </div>
            <div className="rounded-[22px] bg-white p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Reviewing</p>
              <p className="mt-2 font-display text-2xl font-semibold text-slate-950">{reviewing}</p>
            </div>
            <div className="rounded-[22px] bg-white p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Verified</p>
              <p className="mt-2 font-display text-2xl font-semibold text-slate-950">{verified}</p>
            </div>
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <InputField
            className="space-y-0"
            hint="Search by student, document type, or category."
            icon={<Search size={18} />}
            onChange={setQuery}
            placeholder="Search the document queue"
            readOnly={false}
            trailing={<FileSearch size={16} />}
            value={query}
          />

          <TabBar
            options={[
              { label: 'All', value: 'all' },
              { label: 'Needs action', value: 'needs-action' },
              { label: 'Reviewing', value: 'reviewing' },
              { label: 'Verified', value: 'verified' },
            ]}
            value={tab}
            onChange={setTab}
          />

          <FilterGroup options={countries} value={country} onChange={setCountry} label="Country" />
          <FilterGroup options={categories} value={category} onChange={setCategory} label="Category" />
        </SurfaceCard>

        {filtered.length === 0 ? (
          <EmptyState
            action={
              <Button
                onClick={() => {
                  setQuery('')
                  setTab('all')
                  setCountry('All')
                  setCategory('All')
                }}
              >
                Reset queue filters
              </Button>
            }
            description="Try widening the status or category filter to reveal more queue items."
            title="No document entries match this view"
          />
        ) : (
          <div className="space-y-4">
            {filtered.map((item) => (
              <DocumentQueueCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </Page>
  )
}

export function StaffStudentsScreen() {
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<StudentTab>('all')
  const deferredQuery = useDeferredValue(query)

  const filtered = staffStudents.filter((student) => {
    const text = `${student.name} ${student.target} ${student.countryMix} ${student.counsellor}`.toLowerCase()
    const matchesText =
      deferredQuery.trim() === '' || text.includes(deferredQuery.trim().toLowerCase())
    const matchesTab =
      tab === 'all'
        ? true
        : tab === 'attention'
          ? student.risk === 'Needs attention' || student.risk === 'Waiting docs' || student.risk === 'High-touch'
          : student.risk === 'Healthy'

    return matchesText && matchesTab
  })

  return (
    <Page>
      <TopBar subtitle="Student management with calm density and clear risk visibility." title="Students" />

      <div className="space-y-5">
        <SurfaceCard className="space-y-4 bg-[linear-gradient(180deg,rgba(241,246,255,0.92),rgba(255,255,255,0.94))]">
          <InputField
            className="space-y-0"
            hint="Search by student, program interest, country route, or counsellor."
            icon={<Search size={18} />}
            onChange={setQuery}
            placeholder="Search student profiles"
            readOnly={false}
            trailing={<Users size={16} />}
            value={query}
          />
          <SegmentedControl
            options={[
              { label: 'All', value: 'all' },
              { label: 'Needs attention', value: 'attention' },
              { label: 'Healthy', value: 'healthy' },
            ]}
            value={tab}
            onChange={setTab}
          />
          <div className="grid grid-cols-2 gap-3">
            <StatCard delta="Profiles in active motion" label="Managed students" tone="brand" value="24" />
            <StatCard delta="Require a follow-up today" label="High-touch" tone="amber" value="7" />
          </div>
        </SurfaceCard>

        {filtered.length === 0 ? (
          <EmptyState
            action={
              <Button
                onClick={() => {
                  setQuery('')
                  setTab('all')
                }}
              >
                Clear search
              </Button>
            }
            description="No student profile matches the current search and risk view."
            title="No students found"
          />
        ) : (
          <div className="space-y-4">
            {filtered.map((student) => {
              const linkedApplication = applicationByStudentId(student.id)

              return (
                <SurfaceCard key={student.id} className="space-y-4 overflow-hidden p-0">
                  <div className="bg-[linear-gradient(140deg,rgba(9,15,26,0.98),rgba(31,52,95,0.94))] px-5 py-4 text-white">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-[22px] bg-white/10 text-sm font-semibold text-white">
                          {student.avatar}
                        </div>
                        <div>
                          <p className="font-semibold text-white">{student.name}</p>
                          <p className="text-sm text-slate-200">{student.target}</p>
                        </div>
                      </div>
                      <Badge tone={studentRiskTone(student.risk)}>{student.risk}</Badge>
                    </div>
                  </div>

                  <div className="space-y-4 px-5 pb-5 pt-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-[22px] bg-slate-50 p-3">
                        <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Ready</p>
                        <p className="mt-2 font-display text-xl font-semibold text-slate-950">{student.readiness}%</p>
                      </div>
                      <div className="rounded-[22px] bg-slate-50 p-3">
                        <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Intake</p>
                        <p className="mt-2 text-sm font-semibold text-slate-950">{student.intake}</p>
                      </div>
                      <div className="rounded-[22px] bg-slate-50 p-3">
                        <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Counsellor</p>
                        <p className="mt-2 text-sm font-semibold text-slate-950">{student.counsellor.split(' ')[0]}</p>
                      </div>
                    </div>

                    <ProgressBar value={student.readiness} />

                    <div className="space-y-2">
                      <p className="text-sm leading-6 text-slate-600">{student.profile}</p>
                      <div className="flex flex-wrap gap-2">
                        <Badge tone="brand">{student.countryMix}</Badge>
                        <Badge tone="cyan">{student.budget}</Badge>
                        <Badge tone="slate">{student.currentStage}</Badge>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button className="flex-1" to={`/staff/students/${student.id}`}>
                        Open profile
                      </Button>
                      {linkedApplication ? (
                        <Button className="flex-1" to={`/staff/applications/${linkedApplication.id}`} variant="secondary">
                          Application
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </SurfaceCard>
              )
            })}
          </div>
        )}
      </div>
    </Page>
  )
}

export function StaffStudentDetailScreen() {
  const params = useParams()
  const student = studentById(params.id)

  if (!student) {
    return (
      <Page>
        <TopBar back subtitle="Student profile" title="Not found" />
        <EmptyState
          action={<Button to="/staff/students">Back to students</Button>}
          description="This student profile is not present in the current demo dataset."
          title="Student record unavailable"
        />
      </Page>
    )
  }

  const application = applicationByStudentId(student.id)

  return (
    <Page>
      <TopBar back subtitle="Student overview" title={student.name} />

      <div className="space-y-5">
        <SurfaceCard className="space-y-5 overflow-hidden bg-[linear-gradient(180deg,rgba(9,15,26,0.98),rgba(31,52,95,0.94))] text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-[22px] bg-white/10 text-lg font-semibold">
              {student.avatar}
            </div>
            <div>
              <p className="font-display text-[1.72rem] font-semibold tracking-[-0.05em]">{student.target}</p>
              <p className="text-sm text-slate-200">{student.countryMix}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-[22px] bg-white/8 p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Readiness</p>
              <p className="mt-2 text-white">{student.readiness}% profile ready</p>
            </div>
            <div className="rounded-[22px] bg-white/8 p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-300">Stage</p>
              <p className="mt-2 text-white">{student.currentStage}</p>
            </div>
          </div>

          <div className="rounded-[24px] bg-white/8 p-4">
            <div className="flex items-center justify-between text-sm">
              <p className="font-semibold text-white">Latest touchpoint</p>
              <span className="text-slate-300">{student.lastTouchpoint}</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#60a5fa,#34d399)]"
                style={{ width: `${student.readiness}%` }}
              />
            </div>
          </div>
        </SurfaceCard>

        <SurfaceCard className="space-y-4">
          <SectionHeader eyebrow="Student profile" title="Core signals" />
          <div className="space-y-3">
            {[
              {
                icon: Users,
                title: 'Academic background',
                detail: profileSelections.academicHistory.join(' | '),
              },
              { icon: Globe2, title: 'Country preference', detail: student.countryMix },
              {
                icon: WalletCards,
                title: 'Budget and scholarship',
                detail: `${student.budget} | ${profileSelections.scholarshipInterest.join(' | ')}`,
              },
              {
                icon: Activity,
                title: 'Current stage',
                detail: `${student.currentStage} | Counsellor: ${student.counsellor}`,
              },
            ].map((item) => {
              const Icon = item.icon

              return (
                <div key={item.title} className="flex items-start gap-3 rounded-[22px] bg-slate-50 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="text-sm leading-6 text-slate-600">{item.detail}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </SurfaceCard>

        {application ? (
          <>
            <SurfaceCard className="space-y-4">
              <SectionHeader
                action={
                  <Button to={`/staff/applications/${application.id}`} variant="ghost">
                    Open case
                  </Button>
                }
                eyebrow="Linked application"
                title={application.university}
              />
              <div className="flex flex-wrap gap-2">
                <Badge tone={applicationTone(application.status)}>{application.status}</Badge>
                <Badge tone={urgencyTone(application.urgency)}>{application.urgency} priority</Badge>
                <Badge tone="cyan">{application.intake}</Badge>
              </div>
              <ProgressBar value={application.completion} />
              <p className="text-sm leading-6 text-slate-600">{application.nextAction}</p>
            </SurfaceCard>

            <SurfaceCard className="space-y-4">
              <SectionHeader eyebrow="Document readiness" title="Verification snapshot" />
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-[22px] bg-slate-50 p-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Verified</p>
                  <p className="mt-2 font-display text-xl font-semibold text-slate-950">
                    {application.documents.filter((item) => item.status === 'Verified').length}
                  </p>
                </div>
                <div className="rounded-[22px] bg-slate-50 p-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">In review</p>
                  <p className="mt-2 font-display text-xl font-semibold text-slate-950">
                    {application.documents.filter((item) => item.status === 'Reviewing').length}
                  </p>
                </div>
                <div className="rounded-[22px] bg-slate-50 p-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Blocking</p>
                  <p className="mt-2 font-display text-xl font-semibold text-slate-950">{application.missingDocs}</p>
                </div>
              </div>
            </SurfaceCard>

            <SurfaceCard className="space-y-4">
              <SectionHeader eyebrow="Recent notes" title="Latest internal context" />
              <div className="space-y-3">
                {application.notes.slice(0, 2).map((note) => (
                  <NoteCard key={`${note.author}-${note.time}`} note={note} />
                ))}
              </div>
            </SurfaceCard>
          </>
        ) : null}

        <SurfaceCard className="space-y-4">
          <SectionHeader eyebrow="Readiness recommendation" title="Staff guidance" />
          <div className="rounded-[22px] bg-[linear-gradient(180deg,rgba(241,246,255,0.9),rgba(255,255,255,0.96))] p-4">
            <div className="flex items-center gap-2 text-brand-700">
              <Sparkles size={16} />
              <p className="font-semibold">Recommended handling</p>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Keep the experience supportive and decisive. Protect scholarship framing, stay ahead of document quality
              issues, and maintain one clear next action at every touchpoint so the student never feels lost.
            </p>
          </div>
        </SurfaceCard>
      </div>
    </Page>
  )
}
