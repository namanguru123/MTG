/* ============================================================================
   1. BRAND TOKENS, HELPERS & STORY DATA
============================================================================ */
export const PALETTE = {
  ambient: '#EDE6D8',
  oatMilk: '#F5F0E6',
  oatLight: '#FAF7F2',
  ink: '#111827',
  hairline: 'rgba(17, 24, 39, 0.12)',
  cobalt: '#7653A6',
  mondayBlue: '#5B3D85',
  cyan: '#9675C6',
  // Official MTG Violet dark tokens (used in Scene 2 optical tunnel)
  obsidian: '#0B0911',
  aubergine: '#1B1528',
  borderViolet: '#30263D',
  violet: '#7653A6',
  violetHover: '#9675C6',
  lavender: '#D9CCE9',
  lilac: '#A69AB7',
};

export const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export type MetricId = 'custom' | 'pillars' | 'founders';

export type MetricRow = {
  id: MetricId;
  target: number;
  pad?: number;
  suffix: string;
  label: string;
  sub: string;
  leftLabel: string;
  rightLabel: string;
  initial: number;
  insight: (value: number) => string;
};

export type Capability = {
  id: string;
  num: string;
  title: string;
  problem: string;
  overview: string;
  useCases: string[];
  stack: string[];
};

export const CHAPTERS = [
  { id: 'hero', num: '01', label: 'The Gap', note: 'Software that bridges', t: 0.0 },
  { id: 'tunnel', num: '02', label: 'Optical Core', note: 'Cloud-native & AI', t: 0.34 },
  { id: 'standards', num: '03', label: 'Standards', note: 'Interactive benchmarks', t: 0.54 },
  { id: 'capabilities', num: '04', label: 'Capabilities', note: '5-pillar architecture', t: 0.78 },
  { id: 'close', num: '05', label: 'Mind The Gap', note: 'Start a conversation', t: 0.99 },
];

export const METRIC_ROWS: MetricRow[] = [
  {
    id: 'custom',
    target: 100,
    suffix: '%',
    label: 'Custom Architecture',
    sub: 'Zero recycled templates',
    leftLabel: 'TEMPLATE',
    rightLabel: 'CUSTOM BUILT',
    initial: 0.84,
    insight: (v: number) =>
      v > 0.65
        ? 'Engineered around your exact operational bottlenecks and product goals.'
        : 'Off-the-shelf templates leave critical gaps between your demo and daily reality.',
  },
  {
    id: 'pillars',
    target: 5,
    pad: 2,
    suffix: '',
    label: 'Core Capabilities',
    sub: 'From software to AI automation',
    leftLabel: 'DISCOVERY',
    rightLabel: 'DELIVERY',
    initial: 0.52,
    insight: (v: number) =>
      v > 0.6
        ? 'Full-stack product engineering paired with practical AI and automation.'
        : 'Every engagement begins with an evidence-led Gap Audit before writing code.',
  },
  {
    id: 'founders',
    target: 2,
    pad: 2,
    suffix: '',
    label: 'Co-Founders',
    sub: 'Direct execution, no filler layers',
    leftLabel: 'AGENCY LAYER',
    rightLabel: 'DIRECT ACCESS',
    initial: 0.78,
    insight: (v: number) =>
      v > 0.5
        ? 'You work directly with the builders who design, architect, and ship the product.'
        : 'Fewer handoffs mean sharper decisions and less lost in translation.',
  },
];

export const CAPABILITIES: Capability[] = [
  {
    id: 'custom-software',
    num: '01',
    title: 'Custom Software',
    problem: 'Off-the-shelf tools force teams into clunky workarounds and manual spreadsheets.',
    overview:
      'We architect and build reliable internal platforms, APIs, and bespoke systems tailored to how your business actually operates.',
    useCases: [
      'Operations & workflow dashboards replacing scattered sheets',
      'Quote-to-delivery portals with live client status updates',
      'Scalable backend systems and third-party API integrations',
    ],
    stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Next.js'],
  },
  {
    id: 'web-mobile',
    num: '02',
    title: 'Web & Mobile Apps',
    problem: 'Generic brochure sites fail to convert serious buyers or deliver real product value.',
    overview:
      'High-contrast, responsive web and mobile experiences designed for speed, clarity, and lasting user trust.',
    useCases: [
      'Evidence-led B2B websites and structured intake flows',
      'Cross-platform mobile apps for field and customer teams',
      'Interactive 3D showcases and design systems',
    ],
    stack: ['React', 'Next.js', 'React Native', 'Three.js'],
  },
  {
    id: 'applied-ai',
    num: '03',
    title: 'Applied AI',
    problem: 'Slapping an AI wrapper onto a broken process adds noise without solving the bottleneck.',
    overview:
      'Practical generative AI systems grounded in your real data—built to save hours, not chase buzzwords.',
    useCases: [
      'Automated document extraction, scope checks & summaries',
      'Internal knowledge assistants with strict source grounding',
      'Lead qualification and intelligent enquiry routing',
    ],
    stack: ['LLMs', 'RAG', 'Python', 'Vector Search'],
  },
  {
    id: 'saas-products',
    num: '04',
    title: 'SaaS Products',
    problem: 'Great product ideas stall when early engineering cuts corners on architecture and UX.',
    overview:
      'End-to-end digital product engineering—from rapid MVP validation to multi-tenant SaaS platforms.',
    useCases: [
      'Zero-to-one MVP builds ready for real paying users',
      'Subscription billing, RBAC, and tenant analytics',
      'Product strategy, UX audits, and iterative releases',
    ],
    stack: ['SaaS', 'Stripe', 'Prisma', 'Cloud'],
  },
  {
    id: 'automation',
    num: '05',
    title: 'Automation',
    problem: 'Skilled teams lose hours copy-pasting data across disconnected tools and chats.',
    overview:
      'Clean, resilient automations connecting your enquiries, documents, notifications, and reporting.',
    useCases: [
      'Instant enquiry capture and automated follow-up sequences',
      'Cross-tool syncing between forms, sheets, and CRMs',
      'Scheduled executive digests and exception alerts',
    ],
    stack: ['Webhooks', 'n8n', 'APIs', 'Workers'],
  },
];

export const PHILOSOPHY_PILLS = [
  {
    id: 'strategy',
    label: 'Product Strategy',
    text: 'Before writing a line of code, we map the gap between what exists today and what your users truly need.',
  },
  {
    id: 'ai',
    label: 'Applied AI',
    text: 'Our engineering merges modern software architecture with practical AI automation — solving real bottlenecks in SaaS, web, and enterprise workflows.',
  },
  {
    id: 'automation',
    label: 'Automation',
    text: 'Eliminate repetitive manual handoffs so your team focuses on judgment, craft, and closing deals.',
  },
];
