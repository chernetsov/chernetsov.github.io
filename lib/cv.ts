export type Role = {
  id: string;
  company: string;
  role: string;
  short: string;
  start: string;
  end: string | null;
  location: string;
  body: string[];
};

export const profile = {
  name: 'Misha Chernetsov',
  fullName: 'Misha (Mikhail) Chernetsov',
  email: 'chernetsov@gmail.com',
  phone: '2064848910',
  location: 'Austin, TX',
  linkedin: 'https://www.linkedin.com/in/mchernetsov/',
  linkedinLabel: 'linkedin.com/in/mchernetsov',
  github: 'https://github.com/chernetsov',
  pdf: '/Misha Chernetsov, CV.pdf',
  photo: '/profile.jpg',
};

export const experience: Role[] = [
  {
    id: 'superhuman-atl',
    company: 'Superhuman',
    role: 'Area Tech Lead',
    short: 'Area Tech Lead',
    start: '2025-10',
    end: null,
    location: 'Austin, remote',
    body: ['Building ubiquitous agentic AI for work and education.'],
  },
  {
    id: 'grammarly-atl',
    company: 'Grammarly',
    role: 'Area Tech Lead, Grammarly Platform',
    short: 'Area Tech Lead, Platform',
    start: '2022-09',
    end: '2025-10',
    location: 'Austin, remote',
    body: ["Led Grammarly's platform organization before the company rebranded to Superhuman."],
  },
  {
    id: 'grammarly-developers',
    company: 'Grammarly',
    role: 'Engineering Manager, Grammarly for Developers',
    short: 'EM, Grammarly for Developers',
    start: '2020-09',
    end: '2022-09',
    location: 'Austin, remote',
    body: [
      "With a PM partner led the team building Grammarly for Developers, Grammarly's new product and business line – from early prototypes, through public beta and GA launch in September 2022.",
    ],
  },
  {
    id: 'grammarly-identity',
    company: 'Grammarly',
    role: 'Engineering Manager, Identity and Data Platform teams',
    short: 'EM, Identity & Data Platform',
    start: '2019-09',
    end: '2020-09',
    location: 'San Francisco',
    body: [
      'Switched to EM role.',
      'In addition to Data Platform team took on bootstrapping charter and technical roadmap for newly formed Identity team. With the team built identity building blocks for Grammarly for Business (SSO, SAML, basic RBAC), and Account Security (pipelines for detecting and preventing credential stuffing attacks)',
    ],
  },
  {
    id: 'grammarly-data',
    company: 'Grammarly',
    role: 'Technical Lead and later TLM, Data Platform',
    short: 'TL / TLM, Data Platform',
    start: '2014-07',
    end: '2019-08',
    location: 'San Francisco',
    body: [
      "Started and led to maturity the team to build Grammarly's in-house data analytics and data pipelines capability. Enabled democratized data access through custom SQL-based query language and powerful enrichment pipelines through Scala-based DSL for dimension builders.",
    ],
  },
  {
    id: 'amazon',
    company: 'Amazon',
    role: 'Software Engineer, Kindle Community Workspace',
    short: 'Software Engineer',
    start: '2013-10',
    end: '2014-06',
    location: 'Seattle',
    body: ['Building GoodReads integration with Kindle ecosystem.'],
  },
  {
    id: 'pixonic',
    company: 'Pixonic',
    role: 'CTO',
    short: 'CTO',
    start: '2011-03',
    end: '2013-09',
    location: 'Moscow',
    body: [
      'Back in the time Pixonic was focusing on game publishing. Led the work on 2 core products: AppMetr – event based analytics service with focus on mobile and social games; PixAPI Container – client+server proxy API, generalizing social APIs of 18 social networks and payment systems, enabling to publish app in all of supported networks without changing code.',
    ],
  },
  {
    id: 'odnoklassniki',
    company: 'Odnoklassniki.ru',
    role: 'Software Engineer',
    short: 'Software Engineer',
    start: '2010-07',
    end: '2011-03',
    location: 'Moscow',
    body: ['Revamping Groups feature in second largest social network in CIS.'],
  },
  {
    id: 'biletrix',
    company: 'Biletrix',
    role: 'Co-founder, CTO',
    short: 'Co-founder, CTO',
    start: '2010-01',
    end: '2011-03',
    location: 'Moscow',
    body: ['Striving to build the first platform for selling concerts/events tickets online for the local market.'],
  },
  {
    id: 'kinokrug',
    company: 'KinoKrug',
    role: 'Co-founder, CTO',
    short: 'Co-founder, CTO',
    start: '2007-09',
    end: '2011-03',
    location: 'Moscow',
    body: ['Built the leading work-focused social network and online tools for Russian media production market.'],
  },
  {
    id: 'netcracker',
    company: 'Netcracker',
    role: 'Software Engineer, System Performance',
    short: 'Software Engineer',
    start: '2005-06',
    end: '2007-05',
    location: 'Moscow',
    body: [
      'Started my career (initially part-time during my last years of college) on a team in large operations support systems (OSS) software company. Team focused on tuning large java codebase and complex Oracle database deployments to be performant and reliable.',
    ],
  },
];

export const education = {
  school: 'Moscow Institute of Physics and Technology (State University) (MIPT)',
  degree: 'Master and Bachelor, applied physics and mathematics',
  period: '2002 - 2008',
  note: 'Top 2 Russian technical school',
};

export type Company = {
  company: string;
  headline: string;
  location: string;
  start: string;
  end: string | null;
  roles: Role[];
};

const homeLocations: Record<string, string> = {
  Superhuman: 'Austin',
  Grammarly: 'SF Bay Area, Austin',
  Amazon: 'Seattle',
};

export const companies: Company[] = experience.reduce<Company[]>((acc, role) => {
  const last = acc[acc.length - 1];
  if (last && last.company === role.company) {
    last.roles.push(role);
    last.start = role.start;
  } else {
    acc.push({
      company: role.company,
      headline: role.role.split(',')[0],
      location: homeLocations[role.company] ?? 'Moscow, Russia',
      start: role.start,
      end: role.end,
      roles: [role],
    });
  }
  return acc;
}, []);

export const expertise = [
  {
    title: 'Agentic AI',
    icon: 'bot',
    now: true,
    description: 'agent runtime, RAG, memory and context, self-improving agents, sandboxed code execution tools',
  },
  {
    title: 'Developer Platforms',
    icon: 'code',
    description: 'scalable APIs, modularity, evolvable protocols',
  },
  {
    title: 'Data at Scale',
    icon: 'database',
    description: 'data pipelines and storage, Spark, Delta, distributed logs',
  },
  {
    title: 'Stream Processing',
    icon: 'activity',
    description: 'actor systems, back-pressure, Pekko, fan-in / fan-out, real-time, handling spikes, throttling',
  },
] as const;

export const projects = [
  {
    emoji: '🚀',
    title: '77 to Starbase',
    href: 'https://chernetsov.github.io/77-to-starbase/',
    image: '/projects/77-to-starbase.jpg',
    description:
      'A trip site for friends: Austin to Starbase down US-77 in a Cybertruck to watch a Starship launch. Three.js cinematic intro and launch sim with a webcast-style HUD.',
    links: [
      { label: 'Site', href: 'https://chernetsov.github.io/77-to-starbase/' },
      { label: 'Source', href: 'https://github.com/chernetsov/77-to-starbase' },
    ],
  },
  {
    emoji: '🌱',
    title: 'A gift that grows',
    href: 'https://chernetsov.github.io/kids-trump-accounts/',
    image: '/projects/a-gift-that-grows.jpg',
    description:
      "A bilingual (English/Russian) family page inviting friends and relatives to give Vera and Alisa contributions to their Trump Accounts instead of toys. Growth calculator, a landing page for each girl's birthday invites, and verified QR codes for every way to give.",
    links: [
      { label: 'Site', href: 'https://chernetsov.github.io/kids-trump-accounts/' },
      { label: "Vera's page", href: 'https://chernetsov.github.io/kids-trump-accounts/vera/' },
      { label: "Alisa's page", href: 'https://chernetsov.github.io/kids-trump-accounts/alisa/' },
      { label: 'Source', href: 'https://github.com/chernetsov/kids-trump-accounts' },
    ],
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatMonth(ym: string | null) {
  if (!ym) return 'Present';
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

export function formatPeriod(start: string, end: string | null) {
  return `${formatMonth(start)} — ${formatMonth(end)}`;
}

/** Inclusive month count, matching the "(2 years 1 month)" style used in the original CV. */
export function formatDuration(start: string, end: string | null) {
  if (!end) return null;
  const [sy, sm] = start.split('-').map(Number);
  const [ey, em] = end.split('-').map(Number);
  const months = (ey - sy) * 12 + (em - sm) + 1;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo`].filter(Boolean).join(' ');
}

export function yearsSince(ym: string, now = new Date()) {
  const [y, m] = ym.split('-').map(Number);
  return Math.floor((now.getFullYear() * 12 + now.getMonth() - (y * 12 + m - 1)) / 12);
}

export const careerStart = experience[experience.length - 1].start;
export const grammarlyStart = companies.find((c) => c.company === 'Grammarly')!.start;
export const ctoCount = experience.filter((r) => /\bCTO\b/.test(r.role)).length;
