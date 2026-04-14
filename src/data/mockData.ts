export type Tone = 'brand' | 'emerald' | 'amber' | 'rose' | 'cyan' | 'slate'

export type OnboardingSlide = {
  title: string
  description: string
  eyebrow: string
  stats: string[]
}

export const onboardingSlides: OnboardingSlide[] = [
  {
    eyebrow: 'AI-guided admissions',
    title: 'Plan your overseas application with clarity, not chaos.',
    description:
      'A calm, premium mobile experience for discovering the right universities, preparing documents, and moving from shortlist to submission.',
    stats: ['AI-fit scoring', 'Visa-ready timeline', 'Premium guidance'],
  },
  {
    eyebrow: 'For ambitious students',
    title: 'Turn profile data into realistic university matches.',
    description:
      'Blend grades, budget, intake, scholarship appetite, and country preference into a recommendation flow that feels personal and trustworthy.',
    stats: ['Budget-aware filters', 'Scholarship hints', 'Saved comparisons'],
  },
  {
    eyebrow: 'For agency teams',
    title: 'Keep every student case moving from one beautiful workspace.',
    description:
      'Staff dashboards, document triage, progress tracking, and application oversight come together in one polished operations layer.',
    stats: ['KPI dashboard', 'Document review', 'Automation-ready flow'],
  },
]

export type University = {
  id: string
  name: string
  country: string
  city: string
  program: string
  degree: string
  tuition: string
  intake: string
  duration: string
  fitScore: number
  matchLabel: string
  badges: string[]
  scholarship: string
  applicationFee: string
  processingTime: string
  overview: string
  highlights: string[]
  nextSteps: string[]
  stats: Array<{ label: string; value: string }>
  deadline: string
  accommodation: string
}

export const universities: University[] = [
  {
    id: 'dundee-data-science',
    name: 'University of Dundee',
    country: 'United Kingdom',
    city: 'Dundee',
    program: 'Data Science',
    degree: 'MSc',
    tuition: 'GBP 23,000 / year',
    intake: 'January 2027',
    duration: '12 months',
    fitScore: 94,
    matchLabel: 'Best Match',
    badges: ['Best Match', 'Scholarship Opportunity', 'Fast Processing'],
    scholarship: 'Up to GBP 5,000 regional scholarship',
    applicationFee: 'No application fee',
    processingTime: '4-6 weeks average offer turnaround',
    overview:
      "A strong balance of affordability, STEM reputation, and flexible entry support makes Dundee a standout option for a Bangladesh-based applicant targeting a practical UK master's journey.",
    highlights: [
      'Project-based modules aligned with analytics roles',
      'Good graduate outcomes for data and fintech pathways',
      'Reasonable living costs outside London',
    ],
    nextSteps: ['Finalize SOP', 'Upload passport', 'Confirm January intake seat'],
    stats: [
      { label: 'QS subject relevance', value: 'High' },
      { label: 'Living cost', value: 'Moderate' },
      { label: 'Visa prep complexity', value: 'Low' },
    ],
    deadline: 'Rolling offers, ideal before 18 September',
    accommodation: 'Guaranteed early applicant housing support',
  },
  {
    id: 'deakin-business-analytics',
    name: 'Deakin University',
    country: 'Australia',
    city: 'Melbourne',
    program: 'Business Analytics',
    degree: 'Master',
    tuition: 'AUD 39,800 / year',
    intake: 'March 2027',
    duration: '18 months',
    fitScore: 88,
    matchLabel: 'Career Growth',
    badges: ['Career Growth', 'Industry Projects'],
    scholarship: '15% merit scholarship likely',
    applicationFee: 'AUD 55',
    processingTime: '5-8 weeks after document clearance',
    overview:
      'Deakin gives the profile a premium Australia option with strong industry-facing coursework, though the budget needs tighter planning and scholarship focus.',
    highlights: [
      'Melbourne-based network and employer exposure',
      'Modern analytics curriculum with business orientation',
      'Good fit for applicants who want post-study work flexibility',
    ],
    nextSteps: ['Add financial plan', 'Review internship expectations', 'Prepare visa docs'],
    stats: [
      { label: 'Employability signal', value: 'Very strong' },
      { label: 'Budget stretch', value: 'Medium-high' },
      { label: 'Scholarship chance', value: 'Moderate' },
    ],
    deadline: 'Priority consideration by 02 November',
    accommodation: 'Off-campus housing guidance via partner support',
  },
  {
    id: 'apu-artificial-intelligence',
    name: 'Asia Pacific University',
    country: 'Malaysia',
    city: 'Kuala Lumpur',
    program: 'Artificial Intelligence',
    degree: 'MSc',
    tuition: 'USD 11,400 total',
    intake: 'November 2026',
    duration: '16 months',
    fitScore: 91,
    matchLabel: 'Affordable',
    badges: ['Affordable', 'Fast Processing'],
    scholarship: 'Application-based bursary for South Asian students',
    applicationFee: 'USD 80',
    processingTime: '3-4 weeks average',
    overview:
      'A practical and budget-sensitive option that works especially well if the priority is launching quickly with manageable tuition and a lower living-cost environment.',
    highlights: [
      'Accessible fee structure for self-funded students',
      'Shorter offer turnaround and flexible document support',
      'Well-suited for AI-focused applicants wanting Southeast Asia',
    ],
    nextSteps: ['Confirm subject priority', 'Shortlist scholarship essay', 'Complete reference letter'],
    stats: [
      { label: 'Budget fit', value: 'Excellent' },
      { label: 'Processing speed', value: 'Fast' },
      { label: 'Relocation ease', value: 'High' },
    ],
    deadline: 'Recommended submission before 28 July',
    accommodation: 'Private residence partners near campus',
  },
  {
    id: 'sussex-fintech-analytics',
    name: 'University of Sussex',
    country: 'United Kingdom',
    city: 'Brighton',
    program: 'Financial Technology and Analytics',
    degree: 'MSc',
    tuition: 'GBP 25,500 / year',
    intake: 'September 2027',
    duration: '12 months',
    fitScore: 85,
    matchLabel: 'Premium Option',
    badges: ['Premium Option', 'Scholarship Opportunity'],
    scholarship: 'Vice-Chancellor award up to GBP 4,000',
    applicationFee: 'No application fee',
    processingTime: '6-7 weeks average',
    overview:
      'A polished premium choice for students who want a stronger brand signal and a fintech-oriented path, as long as budget elasticity exists.',
    highlights: [
      'Strong international student support system',
      'Brighton lifestyle and London proximity',
      'Good brand value for finance-adjacent analytics careers',
    ],
    nextSteps: ['Strengthen personal statement', 'Review scholarship essay', 'Compare with Dundee'],
    stats: [
      { label: 'Brand prestige', value: 'High' },
      { label: 'Cost pressure', value: 'Medium' },
      { label: 'Subject fit', value: 'Strong' },
    ],
    deadline: 'Apply by 10 December for scholarship review',
    accommodation: 'Early-stage room reservation support',
  },
]

export type ChecklistItem = {
  id: string
  title: string
  detail: string
  status: 'done' | 'current' | 'upcoming'
}

export const checklistByUniversity: Record<string, ChecklistItem[]> = {
  'dundee-data-science': [
    {
      id: 'transcript',
      title: 'Academic transcripts verified',
      detail: "Bachelor's transcript and provisional certificate uploaded and matched.",
      status: 'done',
    },
    {
      id: 'sop',
      title: 'Statement of purpose',
      detail: 'Counsellor draft is ready for final review and tone refinement.',
      status: 'current',
    },
    {
      id: 'passport',
      title: 'Passport copy',
      detail: 'Upload a glare-free passport scan in color.',
      status: 'current',
    },
    {
      id: 'ielts',
      title: 'IELTS TRF or Duolingo score',
      detail: 'Expected to be added once score is officially released.',
      status: 'upcoming',
    },
    {
      id: 'reference',
      title: 'Academic recommendation',
      detail: 'One referee has submitted. One more is requested.',
      status: 'upcoming',
    },
  ],
  'deakin-business-analytics': [
    {
      id: 'resume',
      title: 'Resume and experience summary',
      detail: 'Format for Australia standard before attaching.',
      status: 'current',
    },
    {
      id: 'finance',
      title: 'Financial capacity plan',
      detail: 'Needed for offer confidence and visa readiness.',
      status: 'upcoming',
    },
  ],
}

export const profileSteps = [
  'Personal info',
  'Academic history',
  'Preferred subject',
  'Target countries',
  'Budget range',
  'Language test',
  'Intake preference',
  'Scholarship interest',
  'Initial documents',
]

export const profileSelections = {
  personalInfo: ['Nusrat Jahan', 'Dhaka, Bangladesh', 'n.jahan@email.com'],
  academicHistory: ['BSc in CSE', 'CGPA 3.66 / 4.00', 'North South University'],
  preferredSubject: ['Data Science', 'Business Analytics', 'AI & Automation'],
  targetCountries: ['United Kingdom', 'Australia', 'Malaysia'],
  budgetRange: ['USD 18k - 28k annual', 'Open to scholarships'],
  languageTest: ['IELTS booked for May 2026', 'Expected 7.0 overall'],
  intakePreference: ['January 2027', 'September 2027'],
  scholarshipInterest: ['High priority', 'Merit + region-based awards'],
  initialDocuments: ['Transcript.pdf', 'Passport-scan.jpg', 'CV-final.pdf'],
}

export type ChatPromptGroup = {
  title: string
  subtitle: string
  options: Array<{
    label: string
    value: string
    response: string
  }>
}

export const chatPromptGroups: ChatPromptGroup[] = [
  {
    title: 'Academic background',
    subtitle: 'Set the baseline for entry eligibility.',
    options: [
      {
        label: 'BSc in CSE, CGPA 3.66',
        value: 'academic',
        response:
          "That profile is competitive for applied analytics and AI-focused master's programs, especially in the UK and Malaysia.",
      },
      {
        label: 'I have 2 years of work experience',
        value: 'experience',
        response:
          'Great signal. We can prioritize programs that value employability, capstone work, and post-study work visa outcomes.',
      },
    ],
  },
  {
    title: 'Budget range',
    subtitle: 'Keep recommendations realistic and fundable.',
    options: [
      {
        label: 'Budget around USD 20k-25k',
        value: 'budget',
        response:
          'Understood. I will keep the list centered on realistic tuition, living costs, and merit scholarship probability.',
      },
      {
        label: 'Need scholarship support',
        value: 'scholarship',
        response:
          'I will prioritize programs with strong merit awards, rolling scholarships, or lower self-funded pressure.',
      },
    ],
  },
  {
    title: 'Country preference',
    subtitle: 'Choose the destination tone of the search.',
    options: [
      {
        label: 'Prefer UK or Australia',
        value: 'country',
        response:
          "Noted. I'll lead with UK options for speed and affordability, then contrast them with stronger long-term Australia choices.",
      },
      {
        label: 'Open to Malaysia for value',
        value: 'value',
        response:
          'That flexibility helps. Malaysia gives us a very cost-efficient backup with faster processing and lower relocation friction.',
      },
    ],
  },
  {
    title: 'Subject interest',
    subtitle: 'Focus on the actual career direction.',
    options: [
      {
        label: 'I want Data Science',
        value: 'subject',
        response:
          "Perfect. I'll optimize around data-heavy programs and surface scholarship-friendly options first.",
      },
      {
        label: 'I like analytics with business impact',
        value: 'business',
        response:
          'Then hybrid analytics programs will be useful, especially ones with employer-facing projects and smoother graduate outcomes.',
      },
    ],
  },
]

export const initialChatMessages = [
  {
    id: 'm1',
    role: 'ai' as const,
    text: 'Hi Nusrat, I am Meridian AI. I can help you narrow down universities based on budget, profile strength, target intake, and scholarship interest.',
  },
  {
    id: 'm2',
    role: 'ai' as const,
    text: 'Start with one of the guided prompts below, and I will shape a recommendation shortlist for you.',
  },
]

export const aiSummary = {
  fit: 'Strong fit for applied data science programs with moderate budget control.',
  preferences: ['United Kingdom first', 'Malaysia as value backup', 'Scholarship-sensitive shortlist'],
  nextAction: 'Generate recommendation set',
}

export const studentOverview = {
  name: 'Nusrat Jahan',
  intake: 'January 2027',
  avatar: 'NJ',
  completion: 72,
  programFocus: 'Data Science & Analytics',
  profileStrength: 'Academic fit: strong, funding fit: moderate',
  counsellor: 'Sadia Rahman',
}

export const studentMilestones = [
  {
    id: 'milestone-1',
    title: 'Profile completed',
    detail: 'Core academic and budget signals captured.',
    status: 'done' as const,
    date: '14 Apr',
  },
  {
    id: 'milestone-2',
    title: 'Recommendations generated',
    detail: 'AI shortlist ready with fit score and scholarship hints.',
    status: 'done' as const,
    date: '15 Apr',
  },
  {
    id: 'milestone-3',
    title: 'Documents under review',
    detail: 'Passport rescan requested, SOP draft approved internally.',
    status: 'current' as const,
    date: '18 Apr',
  },
  {
    id: 'milestone-4',
    title: 'University submission',
    detail: 'Targeting first submission window for Dundee.',
    status: 'upcoming' as const,
    date: '24 Apr',
  },
]

export type UploadDocument = {
  id: string
  name: string
  category: string
  status: 'verified' | 'needs-review' | 'missing' | 'rejected' | 'uploading'
  progress?: number
  note: string
  fileName?: string
  lastUpdated: string
}

export const uploadDocuments: UploadDocument[] = [
  {
    id: 'doc-transcript',
    name: 'Bachelor transcript',
    category: 'Academic',
    status: 'verified',
    note: 'Verified by agency operations and ready for submission.',
    fileName: 'Nusrat-Transcript.pdf',
    lastUpdated: 'Today, 9:10 AM',
  },
  {
    id: 'doc-passport',
    name: 'Passport scan',
    category: 'Identity',
    status: 'rejected',
    note: 'The bottom MRZ line is slightly blurred. Re-upload a brighter, flat scan.',
    fileName: 'Passport-front.jpg',
    lastUpdated: 'Today, 8:32 AM',
  },
  {
    id: 'doc-sop',
    name: 'Statement of purpose',
    category: 'Application',
    status: 'needs-review',
    note: 'Content is strong. Final language polish by counsellor is pending.',
    fileName: 'SOP-v2.docx',
    lastUpdated: 'Yesterday, 7:45 PM',
  },
  {
    id: 'doc-reference',
    name: 'Recommendation letter',
    category: 'Academic',
    status: 'uploading',
    progress: 74,
    note: 'Upload is processing. Verification will start automatically when complete.',
    fileName: 'Reference-Letter.pdf',
    lastUpdated: 'Uploading now',
  },
  {
    id: 'doc-bank',
    name: 'Financial support letter',
    category: 'Visa support',
    status: 'missing',
    note: 'Not needed for shortlisting, but required before final visa prep.',
    lastUpdated: 'Not added yet',
  },
]

export type NotificationItem = {
  id: string
  title: string
  detail: string
  time: string
  unread: boolean
  type: 'alert' | 'message' | 'success' | 'progress'
}

export const notifications: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Passport scan needs attention',
    detail: 'Document quality was not clear enough for automated validation.',
    time: '12 min ago',
    unread: true,
    type: 'alert',
  },
  {
    id: 'n2',
    title: 'AI shortlist updated',
    detail: 'Dundee moved to top recommendation after your budget preferences were refined.',
    time: '1 hr ago',
    unread: true,
    type: 'progress',
  },
  {
    id: 'n3',
    title: 'Transcript verified successfully',
    detail: 'Academic documents are cleared for application packaging.',
    time: 'Today',
    unread: false,
    type: 'success',
  },
  {
    id: 'n4',
    title: 'Sadia left a note for you',
    detail: 'Please review the revised SOP opening paragraph before we submit.',
    time: 'Yesterday',
    unread: false,
    type: 'message',
  },
]

export const savedUniversityIds = ['dundee-data-science', 'apu-artificial-intelligence']

export const supportShortcuts = [
  { title: 'Message counsellor', detail: 'Average reply 8 min' },
  { title: 'Book visa prep call', detail: 'Available Thursday' },
]

export type StaffMetric = {
  label: string
  value: string
  delta: string
  tone: Tone
}

export const staffMetrics: StaffMetric[] = [
  { label: 'Active cases', value: '42', delta: '6 updated today', tone: 'brand' },
  { label: 'Needs action', value: '9', delta: '4 deadline-sensitive', tone: 'amber' },
  { label: 'Offer-ready', value: '11', delta: '3 deposit follow-ups', tone: 'emerald' },
  { label: 'Automation SLA', value: '96%', delta: '2 files flagged', tone: 'cyan' },
]

export const staffFunnel = [
  { label: 'Lead created', value: '58' },
  { label: 'Profile completed', value: '46' },
  { label: 'Shortlisted', value: '31' },
  { label: 'Submitted', value: '19' },
  { label: 'Offer received', value: '11' },
]

export type StaffStatusBreakdownItem = {
  label: string
  value: string
  detail: string
  tone: Tone
}

export const staffStatusBreakdown: StaffStatusBreakdownItem[] = [
  {
    label: 'Needs review',
    value: '6',
    detail: 'Profile packaging or SOP approval is waiting on staff action.',
    tone: 'brand',
  },
  {
    label: 'Waiting docs',
    value: '5',
    detail: 'Students still owe core uploads before submission can move.',
    tone: 'amber',
  },
  {
    label: 'Submitted',
    value: '14',
    detail: 'Portal handoffs completed and under partner monitoring.',
    tone: 'cyan',
  },
  {
    label: 'Interview',
    value: '3',
    detail: 'High-touch cases with mock prep and note review in motion.',
    tone: 'brand',
  },
  {
    label: 'Offer ready',
    value: '11',
    detail: 'Deposit counselling and visa prep can begin immediately.',
    tone: 'emerald',
  },
]

export type StaffUrgentTask = {
  id: string
  title: string
  detail: string
  due: string
  tone: Tone
  to: string
}

export const staffUrgentTasks: StaffUrgentTask[] = [
  {
    id: 'task-nusrat-passport',
    title: 'Approve Nusrat passport rescan',
    detail: 'Dundee submission is queued and can release as soon as the new scan clears.',
    due: 'Due in 2 hr',
    tone: 'rose',
    to: '/staff/applications/app-nusrat',
  },
  {
    id: 'task-mehjabin-language',
    title: 'Chase IELTS booking proof',
    detail: 'Mehjabin cannot move from waiting docs until the language proof lands.',
    due: 'Today',
    tone: 'amber',
    to: '/staff/applications/app-mehjabin',
  },
  {
    id: 'task-rafi-interview',
    title: 'Finalize Sussex interview brief',
    detail: 'Rafi has a mock session tomorrow and still needs a refined talking points sheet.',
    due: 'Tomorrow 11:00',
    tone: 'brand',
    to: '/staff/applications/app-rafi',
  },
  {
    id: 'task-farhan-deposit',
    title: 'Confirm Deakin deposit counselling',
    detail: 'Offer is ready and finance is cleared, so the next touchpoint is a payment plan walkthrough.',
    due: 'Today 5:00 PM',
    tone: 'cyan',
    to: '/staff/applications/app-farhan',
  },
]

export type StaffTimelineItem = {
  title: string
  detail: string
  status: 'done' | 'current' | 'upcoming'
  date: string
}

export type StaffDocumentStatus = 'Verified' | 'Reviewing' | 'Missing' | 'Rescan needed'

export type StaffCaseDocument = {
  id: string
  name: string
  category: string
  status: StaffDocumentStatus
  updatedAt: string
  owner: string
  note: string
}

export type StaffCaseNote = {
  author: string
  role: 'Counsellor' | 'Operations' | 'Finance' | 'Visa'
  time: string
  text: string
}

export type StaffApplication = {
  id: string
  studentId: string
  studentName: string
  avatar: string
  country: string
  university: string
  program: string
  intake: string
  status: 'Needs review' | 'Offer ready' | 'Waiting docs' | 'Submitted' | 'Interview'
  fitScore: number
  missingDocs: number
  updatedAt: string
  urgency: 'High' | 'Medium' | 'Low'
  counsellor: string
  budget: string
  countryMix: string
  scholarshipFocus: string
  completion: number
  nextAction: string
  timeline: StaffTimelineItem[]
  documents: StaffCaseDocument[]
  notes: StaffCaseNote[]
}

export const staffApplications: StaffApplication[] = [
  {
    id: 'app-nusrat',
    studentId: 'nusrat-jahan',
    studentName: 'Nusrat Jahan',
    avatar: 'NJ',
    country: 'UK',
    university: 'University of Dundee',
    program: 'MSc Data Science',
    intake: 'Jan 2027',
    status: 'Needs review',
    fitScore: 94,
    missingDocs: 1,
    updatedAt: '10 min ago',
    urgency: 'High',
    counsellor: 'Sadia Rahman',
    budget: 'USD 20k-25k with scholarship support',
    countryMix: 'UK first, Malaysia backup',
    scholarshipFocus: 'Needs a merit award to keep the UK path comfortable.',
    completion: 78,
    nextAction: 'Approve passport rescan and release auto-submission.',
    timeline: [
      {
        title: 'Profile approved',
        detail: 'Internal profile check completed successfully.',
        status: 'done',
        date: '14 Apr',
      },
      {
        title: 'Document packaging',
        detail: 'Passport rescan pending before final bundle export.',
        status: 'current',
        date: '18 Apr',
      },
      {
        title: 'Submission window',
        detail: 'Queue for auto-submission once passport is cleared.',
        status: 'upcoming',
        date: '24 Apr',
      },
    ],
    notes: [
      {
        author: 'Sadia Rahman',
        role: 'Counsellor',
        time: 'Today, 12:10 PM',
        text: 'Student is price-sensitive but still confident about Dundee if we keep the scholarship narrative strong.',
      },
      {
        author: 'Rafiq Hossain',
        role: 'Operations',
        time: 'Today, 10:05 AM',
        text: 'Passport rescan is the only blocker before the application package can be exported to the partner portal.',
      },
    ],
    documents: [
      {
        id: 'nusrat-passport',
        name: 'Passport scan',
        category: 'Identity',
        status: 'Rescan needed',
        updatedAt: 'Today, 9:12 AM',
        owner: 'Student',
        note: 'The MRZ line is slightly blurred. A flat, brighter scan is required before submission.',
      },
      {
        id: 'nusrat-transcript',
        name: 'Bachelor transcript',
        category: 'Academic',
        status: 'Verified',
        updatedAt: 'Yesterday, 6:40 PM',
        owner: 'Operations',
        note: 'Verified and attached to the Dundee package.',
      },
      {
        id: 'nusrat-sop',
        name: 'Statement of purpose',
        category: 'Application',
        status: 'Reviewing',
        updatedAt: 'Today, 12:05 PM',
        owner: 'Counsellor',
        note: 'Final tone pass is in progress to strengthen scholarship alignment.',
      },
      {
        id: 'nusrat-reference',
        name: 'Recommendation letter',
        category: 'Academic',
        status: 'Verified',
        updatedAt: 'Yesterday, 4:20 PM',
        owner: 'Operations',
        note: 'Both references are complete and approved.',
      },
    ],
  },
  {
    id: 'app-farhan',
    studentId: 'farhan-kabir',
    studentName: 'Farhan Kabir',
    avatar: 'FK',
    country: 'Australia',
    university: 'Deakin University',
    program: 'Master of Business Analytics',
    intake: 'Mar 2027',
    status: 'Offer ready',
    fitScore: 89,
    missingDocs: 0,
    updatedAt: '1 hr ago',
    urgency: 'Medium',
    counsellor: 'Tahmid Hasan',
    budget: 'High-flex budget with family funding',
    countryMix: 'Australia primary, Ireland backup',
    scholarshipFocus: 'Merit discount already reflected in offer expectation.',
    completion: 96,
    nextAction: 'Walk the student through deposit timing and GS prep.',
    timeline: [
      {
        title: 'Application submitted',
        detail: 'Full pack sent to university partner portal.',
        status: 'done',
        date: '12 Apr',
      },
      {
        title: 'Offer expected',
        detail: 'Awaiting conditional offer review.',
        status: 'current',
        date: '20 Apr',
      },
      {
        title: 'Visa checklist',
        detail: 'Will begin once tuition deposit timeline is confirmed.',
        status: 'upcoming',
        date: '30 Apr',
      },
    ],
    notes: [
      {
        author: 'Tahmid Hasan',
        role: 'Counsellor',
        time: 'Today, 11:20 AM',
        text: 'Scholarship narrative performed well and the family is comfortable with the current funding plan.',
      },
      {
        author: 'Sharmeen Akter',
        role: 'Finance',
        time: 'Yesterday, 5:40 PM',
        text: 'Bank statement and sponsor letter are clean. Deposit discussion can happen as soon as the offer is issued.',
      },
    ],
    documents: [
      {
        id: 'farhan-transcript',
        name: 'Academic transcript',
        category: 'Academic',
        status: 'Verified',
        updatedAt: 'Yesterday, 2:15 PM',
        owner: 'Operations',
        note: 'Academic packet is complete and approved.',
      },
      {
        id: 'farhan-bank',
        name: 'Bank statement',
        category: 'Finance',
        status: 'Verified',
        updatedAt: 'Today, 10:40 AM',
        owner: 'Finance',
        note: 'Verified for current funding window.',
      },
      {
        id: 'farhan-sop',
        name: 'Statement of purpose',
        category: 'Application',
        status: 'Verified',
        updatedAt: 'Yesterday, 7:25 PM',
        owner: 'Counsellor',
        note: 'Finalized and uploaded to the Deakin portal.',
      },
      {
        id: 'farhan-passport',
        name: 'Passport scan',
        category: 'Identity',
        status: 'Verified',
        updatedAt: 'Yesterday, 3:50 PM',
        owner: 'Operations',
        note: 'No issues flagged by automated validation.',
      },
    ],
  },
  {
    id: 'app-mehjabin',
    studentId: 'mehjabin-alam',
    studentName: 'Mehjabin Alam',
    avatar: 'MA',
    country: 'Malaysia',
    university: 'Asia Pacific University',
    program: 'MSc Artificial Intelligence',
    intake: 'Nov 2026',
    status: 'Waiting docs',
    fitScore: 91,
    missingDocs: 2,
    updatedAt: '3 hr ago',
    urgency: 'Medium',
    counsellor: 'Rafid Islam',
    budget: 'Value-focused, self-funded with limited stretch',
    countryMix: 'Malaysia first, UK stretch option',
    scholarshipFocus: 'Would only switch to the UK if a visible scholarship closes the gap.',
    completion: 54,
    nextAction: 'Collect IELTS booking confirmation and a clean SOP draft.',
    timeline: [
      {
        title: 'Initial shortlisting complete',
        detail: 'APU selected as value-first destination.',
        status: 'done',
        date: '11 Apr',
      },
      {
        title: 'Language proof pending',
        detail: 'Awaiting test booking and draft SOP.',
        status: 'current',
        date: '19 Apr',
      },
      {
        title: 'Submission prep',
        detail: 'Start after language proof arrives.',
        status: 'upcoming',
        date: '26 Apr',
      },
    ],
    notes: [
      {
        author: 'Rafid Islam',
        role: 'Counsellor',
        time: 'Today, 8:55 AM',
        text: 'Student may switch to the UK if a meaningful scholarship appears, so keep a warm comparison ready.',
      },
      {
        author: 'Nazia Karim',
        role: 'Operations',
        time: 'Yesterday, 7:10 PM',
        text: 'Language proof and SOP draft are the only materials stopping the first application package.',
      },
    ],
    documents: [
      {
        id: 'mehjabin-passport',
        name: 'Passport scan',
        category: 'Identity',
        status: 'Verified',
        updatedAt: 'Yesterday, 5:50 PM',
        owner: 'Operations',
        note: 'Identity document is submission-ready.',
      },
      {
        id: 'mehjabin-transcript',
        name: 'Academic transcript',
        category: 'Academic',
        status: 'Verified',
        updatedAt: 'Yesterday, 4:05 PM',
        owner: 'Operations',
        note: 'Transcript has been cross-checked against the portal requirements.',
      },
      {
        id: 'mehjabin-ielts',
        name: 'IELTS booking confirmation',
        category: 'Language',
        status: 'Missing',
        updatedAt: 'Not received yet',
        owner: 'Student',
        note: 'Required to keep the file moving toward submission prep.',
      },
      {
        id: 'mehjabin-sop',
        name: 'Statement of purpose',
        category: 'Application',
        status: 'Missing',
        updatedAt: 'Draft pending',
        owner: 'Student',
        note: 'Counsellor outline shared. Waiting for the first student draft.',
      },
    ],
  },
  {
    id: 'app-rafi',
    studentId: 'rafi-hasan',
    studentName: 'Rafi Hasan',
    avatar: 'RH',
    country: 'UK',
    university: 'University of Sussex',
    program: 'MSc Financial Technology and Analytics',
    intake: 'Sep 2027',
    status: 'Interview',
    fitScore: 87,
    missingDocs: 1,
    updatedAt: '25 min ago',
    urgency: 'High',
    counsellor: 'Anika Sultana',
    budget: 'GBP 28k stretch budget with scholarship dependence',
    countryMix: 'UK only',
    scholarshipFocus: 'Interview performance will strengthen scholarship confidence.',
    completion: 83,
    nextAction: 'Finalize mock interview notes and verify referee contact.',
    timeline: [
      {
        title: 'Shortlist confirmed',
        detail: 'Sussex selected as premium fintech pathway.',
        status: 'done',
        date: '13 Apr',
      },
      {
        title: 'Interview prep',
        detail: 'Mock interview deck and funding talking points are being refined.',
        status: 'current',
        date: '19 Apr',
      },
      {
        title: 'Offer response planning',
        detail: 'Deposit and scholarship follow-up will start after the interview outcome.',
        status: 'upcoming',
        date: '27 Apr',
      },
    ],
    notes: [
      {
        author: 'Anika Sultana',
        role: 'Counsellor',
        time: 'Today, 12:45 PM',
        text: 'Student communicates well but needs sharper examples for financial motivation and program fit.',
      },
      {
        author: 'Rafiq Hossain',
        role: 'Operations',
        time: 'Today, 9:30 AM',
        text: 'Referee contact details need one final verification before the full interview pack is locked.',
      },
    ],
    documents: [
      {
        id: 'rafi-passport',
        name: 'Passport scan',
        category: 'Identity',
        status: 'Verified',
        updatedAt: 'Yesterday, 6:15 PM',
        owner: 'Operations',
        note: 'Passport quality passed automated checks.',
      },
      {
        id: 'rafi-sop',
        name: 'Statement of purpose',
        category: 'Application',
        status: 'Verified',
        updatedAt: 'Today, 9:45 AM',
        owner: 'Counsellor',
        note: 'Finalized and aligned with fintech career goals.',
      },
      {
        id: 'rafi-ielts',
        name: 'IELTS score report',
        category: 'Language',
        status: 'Verified',
        updatedAt: 'Yesterday, 4:35 PM',
        owner: 'Operations',
        note: 'Meets the Sussex threshold.',
      },
      {
        id: 'rafi-referee',
        name: 'Referee contact verification',
        category: 'Academic',
        status: 'Reviewing',
        updatedAt: 'Today, 11:15 AM',
        owner: 'Operations',
        note: 'Verification call is in progress before the interview dossier is finalized.',
      },
    ],
  },
  {
    id: 'app-tanjim',
    studentId: 'tanjim-noor',
    studentName: 'Tanjim Noor',
    avatar: 'TN',
    country: 'Ireland',
    university: 'University of Limerick',
    program: 'MSc Business Analytics',
    intake: 'Sep 2026',
    status: 'Submitted',
    fitScore: 82,
    missingDocs: 0,
    updatedAt: 'Yesterday',
    urgency: 'Low',
    counsellor: 'Tahmid Hasan',
    budget: 'EUR 18k-22k annual plan',
    countryMix: 'Ireland primary, UK backup',
    scholarshipFocus: 'Moderate scholarship upside, but affordability already works without a major award.',
    completion: 88,
    nextAction: 'Monitor partner portal and prepare financial summary for visa stage.',
    timeline: [
      {
        title: 'Application packaged',
        detail: 'All documents exported to the Limerick partner channel.',
        status: 'done',
        date: '10 Apr',
      },
      {
        title: 'Partner follow-up',
        detail: 'Waiting on portal acknowledgement and next-step guidance.',
        status: 'current',
        date: '18 Apr',
      },
      {
        title: 'Visa financial prep',
        detail: 'Finance summary will begin once the first response is received.',
        status: 'upcoming',
        date: '29 Apr',
      },
    ],
    notes: [
      {
        author: 'Tahmid Hasan',
        role: 'Counsellor',
        time: 'Yesterday, 6:20 PM',
        text: 'The student values a fast and practical route, so Ireland still feels like the clearest strategic fit.',
      },
      {
        author: 'Sharmeen Akter',
        role: 'Finance',
        time: 'Yesterday, 4:10 PM',
        text: 'Financial summary looks stable and should support a smooth visa prep handoff when needed.',
      },
    ],
    documents: [
      {
        id: 'tanjim-transcript',
        name: 'Academic transcript',
        category: 'Academic',
        status: 'Verified',
        updatedAt: '11 Apr, 3:05 PM',
        owner: 'Operations',
        note: 'Cleared and already attached to the submitted case.',
      },
      {
        id: 'tanjim-finance',
        name: 'Financial summary',
        category: 'Finance',
        status: 'Verified',
        updatedAt: 'Yesterday, 4:10 PM',
        owner: 'Finance',
        note: 'Ready to reuse for visa-stage preparation.',
      },
      {
        id: 'tanjim-sop',
        name: 'Statement of purpose',
        category: 'Application',
        status: 'Verified',
        updatedAt: '10 Apr, 1:25 PM',
        owner: 'Counsellor',
        note: 'Submission copy is locked.',
      },
      {
        id: 'tanjim-passport',
        name: 'Passport scan',
        category: 'Identity',
        status: 'Verified',
        updatedAt: '10 Apr, 12:10 PM',
        owner: 'Operations',
        note: 'Approved without issue.',
      },
    ],
  },
]

export type StaffDocumentQueueItem = {
  id: string
  applicationId: string
  studentId: string
  student: string
  document: string
  category: string
  country: string
  intake: string
  status: StaffDocumentStatus
  eta: string
  updatedAt: string
  note: string
}

export const staffDocumentQueue: StaffDocumentQueueItem[] = [
  {
    id: 'queue-nusrat-passport',
    applicationId: 'app-nusrat',
    studentId: 'nusrat-jahan',
    student: 'Nusrat Jahan',
    document: 'Passport scan',
    category: 'Identity',
    country: 'UK',
    intake: 'Jan 2027',
    status: 'Rescan needed',
    eta: 'Due in 2 hr',
    updatedAt: 'Today, 9:12 AM',
    note: 'Submission is blocked until the rescan passes automated validation.',
  },
  {
    id: 'queue-mehjabin-ielts',
    applicationId: 'app-mehjabin',
    studentId: 'mehjabin-alam',
    student: 'Mehjabin Alam',
    document: 'IELTS booking confirmation',
    category: 'Language',
    country: 'Malaysia',
    intake: 'Nov 2026',
    status: 'Missing',
    eta: 'Today',
    updatedAt: 'Yesterday, 7:10 PM',
    note: 'Needed before the application package can move to submission prep.',
  },
  {
    id: 'queue-farhan-bank',
    applicationId: 'app-farhan',
    studentId: 'farhan-kabir',
    student: 'Farhan Kabir',
    document: 'Bank statement',
    category: 'Finance',
    country: 'Australia',
    intake: 'Mar 2027',
    status: 'Verified',
    eta: 'Complete',
    updatedAt: 'Today, 10:40 AM',
    note: 'Finance team cleared this document for offer-stage counselling.',
  },
  {
    id: 'queue-rafi-referee',
    applicationId: 'app-rafi',
    studentId: 'rafi-hasan',
    student: 'Rafi Hasan',
    document: 'Referee contact verification',
    category: 'Academic',
    country: 'UK',
    intake: 'Sep 2027',
    status: 'Reviewing',
    eta: 'By 4 PM',
    updatedAt: 'Today, 11:15 AM',
    note: 'Ops is verifying the contact trail before the interview pack is finalized.',
  },
  {
    id: 'queue-tanjim-finance',
    applicationId: 'app-tanjim',
    studentId: 'tanjim-noor',
    student: 'Tanjim Noor',
    document: 'Financial summary',
    category: 'Finance',
    country: 'Ireland',
    intake: 'Sep 2026',
    status: 'Verified',
    eta: 'Complete',
    updatedAt: 'Yesterday, 4:10 PM',
    note: 'Ready for reuse when the visa prep stage starts.',
  },
  {
    id: 'queue-nusrat-sop',
    applicationId: 'app-nusrat',
    studentId: 'nusrat-jahan',
    student: 'Nusrat Jahan',
    document: 'Statement of purpose',
    category: 'Application',
    country: 'UK',
    intake: 'Jan 2027',
    status: 'Reviewing',
    eta: 'End of day',
    updatedAt: 'Today, 12:05 PM',
    note: 'Final scholarship framing is under counsellor review.',
  },
]

export type StaffStudent = {
  id: string
  name: string
  avatar: string
  target: string
  countryMix: string
  budget: string
  profile: string
  currentStage: string
  counsellor: string
  intake: string
  readiness: number
  risk: 'Healthy' | 'Needs attention' | 'Waiting docs' | 'High-touch'
  lastTouchpoint: string
}

export const staffStudents: StaffStudent[] = [
  {
    id: 'nusrat-jahan',
    name: 'Nusrat Jahan',
    avatar: 'NJ',
    target: 'MSc Data Science',
    countryMix: 'UK, Malaysia',
    budget: 'USD 20k-25k',
    profile: 'Strong academic fit, moderate funding sensitivity, scholarship-aware decisions.',
    currentStage: 'Packaging documents',
    counsellor: 'Sadia Rahman',
    intake: 'Jan 2027',
    readiness: 78,
    risk: 'Needs attention',
    lastTouchpoint: 'Today, 12:10 PM',
  },
  {
    id: 'farhan-kabir',
    name: 'Farhan Kabir',
    avatar: 'FK',
    target: 'Business Analytics',
    countryMix: 'Australia, Ireland',
    budget: 'High-flex budget',
    profile: 'Work-experience led application',
    currentStage: 'Offer pending',
    counsellor: 'Tahmid Hasan',
    intake: 'Mar 2027',
    readiness: 96,
    risk: 'Healthy',
    lastTouchpoint: 'Today, 11:20 AM',
  },
  {
    id: 'mehjabin-alam',
    name: 'Mehjabin Alam',
    avatar: 'MA',
    target: 'AI / ML',
    countryMix: 'Malaysia, UK',
    budget: 'Value-focused',
    profile: 'Needs language proof before submission',
    currentStage: 'Waiting docs',
    counsellor: 'Rafid Islam',
    intake: 'Nov 2026',
    readiness: 54,
    risk: 'Waiting docs',
    lastTouchpoint: 'Today, 8:55 AM',
  },
  {
    id: 'rafi-hasan',
    name: 'Rafi Hasan',
    avatar: 'RH',
    target: 'FinTech Analytics',
    countryMix: 'UK',
    budget: 'Stretch budget with scholarship dependence',
    profile: 'Strong story and good English performance, but needs high-touch interview prep.',
    currentStage: 'Interview prep',
    counsellor: 'Anika Sultana',
    intake: 'Sep 2027',
    readiness: 83,
    risk: 'High-touch',
    lastTouchpoint: 'Today, 12:45 PM',
  },
  {
    id: 'tanjim-noor',
    name: 'Tanjim Noor',
    avatar: 'TN',
    target: 'Business Analytics',
    countryMix: 'Ireland, UK',
    budget: 'EUR 18k-22k',
    profile: 'Practical applicant with good momentum and low document friction.',
    currentStage: 'Submitted',
    counsellor: 'Tahmid Hasan',
    intake: 'Sep 2026',
    readiness: 88,
    risk: 'Healthy',
    lastTouchpoint: 'Yesterday, 6:20 PM',
  },
]
