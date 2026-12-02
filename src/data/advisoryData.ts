export type ServiceCategory = 'all' | 'tax' | 'incorporation' | 'compliance';

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  shortDesc: string;
  heroHeadline: string;
  overview: string;
  turnaround: string;
  badge: string;
  whoShouldApply: string[];
  processSteps: ServiceProcessStep[];
  deliverables: string[];
  documents: string[];
  faqs: ServiceFaq[];
}

export interface WorkflowStage {
  step: string;
  title: string;
  subtitle: string;
  duration: string;
  owner: string;
  description: string;
  actions: string[];
  output: string;
}

export interface HeroCaseTrack {
  id: string;
  label: string;
  caseCode: string;
  clientType: string;
  eta: string;
  steps: {
    title: string;
    detail: string;
  }[];
}

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  focus: string;
}

export interface TestimonialItem {
  name: string;
  service: string;
  location: string;
  text: string;
}

export const HERO_TRACKS: HeroCaseTrack[] = [
  {
    id: 'incorporation',
    label: 'Company Setup',
    caseCode: 'LTA-INC-2026',
    clientType: 'Private Limited / LLP',
    eta: '7–10 Working Days',
    steps: [
      { title: 'Name & Structure Check', detail: 'RUN approval & entity selection' },
      { title: 'DSC & DIN Procurement', detail: 'Director KYC & digital signatures' },
      { title: 'MOA, AOA & SPICe+ Filing', detail: 'Drafted & verified by Legal/CA desk' },
      { title: 'COI, PAN & TAN Issued', detail: 'Ready for bank account opening' },
    ],
  },
  {
    id: 'gst-itr',
    label: 'GST & ITR',
    caseCode: 'LTA-TAX-2026',
    clientType: 'Businesses & Individuals',
    eta: '24–72 Hours',
    steps: [
      { title: 'Income & Invoice Intake', detail: 'Bank statements, AIS/26AS & bills' },
      { title: 'CA Reconciliation', detail: 'Input tax credit & deduction review' },
      { title: 'Portal Computation & Sign-off', detail: 'Transparent tax summary shared' },
      { title: 'Acknowledgement Filed', detail: 'ITR-V / ARN receipt delivered' },
    ],
  },
  {
    id: 'roc-audit',
    label: 'ROC & Audit',
    caseCode: 'LTA-COMP-2026',
    clientType: 'Corporate Compliance',
    eta: 'On-Schedule Statutory Filing',
    steps: [
      { title: 'Statutory Calendar Sync', detail: 'AOC-4, MGT-7 & DIR-3 KYC mapped' },
      { title: 'Books & Ledger Audit', detail: 'Voucher, tax & compliance check' },
      { title: 'Board Resolutions & Certification', detail: 'Signed by CS / CA / Advocate' },
      { title: 'MCA SRN Confirmation', detail: 'Zero-penalty compliance archive' },
    ],
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: '01',
    title: 'Discovery & Assessment',
    subtitle: 'Free 15-min advisor call',
    duration: 'Same Day (Within 24h)',
    owner: 'Advocate & CA Desk',
    description:
      'Share your requirement via form, call, or WhatsApp. Our advisor evaluates your tax, registration, or compliance scope and outlines clear pricing and timelines upfront.',
    actions: [
      'Understand business model, turnover, or personal tax profile',
      'Identify applicable registrations (GST, ROC, Trademark, ITR)',
      'Share transparent fee breakdown with zero hidden charges',
    ],
    output: 'Custom Action Plan & Quote',
  },
  {
    step: '02',
    title: 'Smart Document Intake',
    subtitle: 'Guided digital checklist',
    duration: 'Day 1 – Day 2',
    owner: 'Client Onboarding Team',
    description:
      'No confusing paperwork. We send a clean, tailored checklist over email or WhatsApp and verify every PAN, Aadhaar, address proof, or financial statement before filing.',
    actions: [
      'Verify KYC, incorporation, or financial documents',
      'Resolve discrepancies before government portal submission',
      'Prepare DSC / authorization letters if required',
    ],
    output: '100% Verified Document Pack',
  },
  {
    step: '03',
    title: 'Drafting, Audit & Portal Filing',
    subtitle: 'Expert legal & CA execution',
    duration: 'Day 2 – Day 6',
    owner: 'CA Neelam Sharma & Legal Team',
    description:
      'Our Chartered Accountants and Advocates draft deeds, reconcile ledgers, prepare returns, and submit applications on Income Tax, GST, MCA, or IP India portals.',
    actions: [
      'Double-check computations, HSN/SAC codes & legal clauses',
      'Submit official filings with real-time status tracking',
      'Handle departmental queries or clarifications promptly',
    ],
    output: 'Submitted ARN / SRN / Ack',
  },
  {
    step: '04',
    title: 'Approval & Ongoing Alerts',
    subtitle: 'Certificates + deadline protection',
    duration: 'Completion & Ongoing',
    owner: 'Compliance Monitoring Desk',
    description:
      'Receive all approved certificates, filed returns, and organized compliance records—plus proactive reminders before every GST, ITR, DSC, or ROC due date.',
    actions: [
      'Deliver COI, GSTIN, ITR-V, or Trademark filing receipts',
      'Archive compliance records for loans, tenders & audits',
      'Send proactive statutory deadline reminders year-round',
    ],
    output: 'Compliance Peace of Mind',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Adv. Arun Sharma',
    role: 'CEO and Co-Founder',
    initials: 'AS',
    focus: `Arun Sharma is the Co-Founder of the firm with over 5 years of professional experience in the areas of Goods and Services Tax (GST), Direct and Indirect Taxation, Corporate Laws, Regulatory Compliance, and Business Advisory. He possesses in-depth expertise in advising businesses on statutory compliance, taxation matters, and legal and regulatory frameworks. His core areas of practice include GST registration and return compliance, tax planning and advisory, ROC and company law compliances, business registrations, licensing, and obtaining various statutory certificates and approvals required under applicable laws. He has extensive experience in ensuring compliance with regulatory authorities and assisting clients in meeting their legal and procedural obligations efficiently.`,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Rohit Verma',
    service: 'Company Incorporation',
    location: 'Ghaziabad',
    text: 'Fast and clear support for our company registration. Everything was handled professionally.',
  },
  {
    name: 'Priya Malhotra',
    service: 'ITR & GST Compliance',
    location: 'Delhi NCR',
    text: 'Reliable ITR and GST filing every year. They explain everything in simple terms.',
  },
  {
    name: 'Sanjay Gupta',
    service: 'ROC & Annual Filings',
    location: 'Noida',
    text: 'Helped us with ROC compliance without any delays. Highly recommended.',
  },
];
