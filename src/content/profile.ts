/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit text and numbers in this file only; components just read from it.
 *
 *  Rules (see CLAUDE.md):
 *  - Never add facts that aren't true: no invented numbers, awards, logos or tools.
 *  - Write in first person, short sentences, plain confident English.
 *  - Anything still unconfirmed is marked `TODO(George)`.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ── Types ────────────────────────────────────────────────────────────────────

/** One animated number. `value` is what the counter counts to. */
export type CounterPart = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

export type HeadlineMetric = {
  id: string;
  /** Pieces that count up, joined by `separator` (e.g. 112% / 107% / 102%). */
  parts: CounterPart[];
  separator?: string;
  /** Short caption under the number. */
  label: string;
  /** Extra context in small mono text. */
  detail?: string;
  /** Shown in the hero counter row (the recruiter view shows all metrics). */
  hero: boolean;
};

export type ToolId =
  | "hubspot"
  | "salesforce"
  | "apollo"
  | "clay"
  | "lemlist"
  | "instantly"
  | "gong"
  | "aircall"
  | "zoominfo"
  | "brevo"
  | "linkedin-sales-navigator"
  | "claude"
  | "codex";

export type Tool = {
  id: ToolId;
  name: string;
  /** Former name, shown after the name in the stack of the role that used it. */
  formerly?: string;
  /** The tool's website (used as a reference only). */
  url: string;
};

export type Role = {
  id: string;
  title: string;
  /** Short label for the timeline node (e.g. "SDR", "AE"). */
  level: "SDR" | "AE";
  start: string;
  end: string;
  /** ISO dates for <time dateTime>. `null` end means "Present". */
  startISO: string;
  endISO: string | null;
  /** Left out when the brief gives none. */
  employment?: string;
  location: string;
  workType: string;
  quota?: string;
  /** Small badge next to the title, e.g. "Promoted from SDR". */
  badge?: string;
  bullets: string[];
};

export type Company = {
  id: string;
  name: string;
  url?: string;
  /** Path under /public. `null` renders a monochrome wordmark instead. */
  logo: { src: string; width: number; height: number } | null;
  oneLiner: string;
  stack: ToolId[];
  /** Roles at this company, oldest first. */
  roles: Role[];
};

export type DealStory = {
  id: string;
  company: string;
  title: string;
  metric: { value: string; label: string };
  context: string;
  action: string;
  result: string;
};

export type PipelineStage = {
  id: string;
  name: string;
  title: string;
  body: string;
  skills: string[];
  tools: ToolId[];
  /**
   * The number on the travelling deal card for this stage. It ticks up when the
   * stage is reached. Only real figures from my results are used; a stage
   * without one shows a dash and its title instead.
   * TODO(George): add a real figure for the Demo stage if you have one.
   */
  stat?: { value: string; label: string };
};

export type WorkflowStep = {
  id: string;
  title: string;
  body: string;
  tools: ToolId[];
  /** TODO(George): review — set to false once you've confirmed the wording. */
  needsReview: boolean;
};

export type SkillGroup = { id: string; name: string; items: string[] };

export type Education = {
  degree: string;
  field: string;
  school: string;
  schoolShort: string;
  location?: string;
  dates: string;
  note: string;
  inProgress?: boolean;
};

export type Certification = {
  name: string;
  issuer?: string;
  year?: string;
  /** Optional link to the credential. Empty for now. */
  credentialUrl: string;
};

export type Language = { name: string; level: string };

// ── Identity & links ─────────────────────────────────────────────────────────

export const identity = {
  name: "George Harutyunyan",
  firstName: "George",
  lastName: "Harutyunyan",
  title: "Full-Cycle Account Executive",
  headline:
    "Full-Cycle Account Executive | Outbound Prospecting & Closing | AI & SaaS Sales | Fintech & B2B Tech",
  /** The headline after the title, split for display. */
  focusAreas: ["Outbound Prospecting & Closing", "AI & SaaS Sales", "Fintech & B2B Tech"],
  pitch: "I find my own deals, run the whole sales process, and close.",
  location: "Yerevan, Armenia",
  /** Armenia time, no daylight saving. */
  timezone: "UTC+4",
  timezoneNote: "Yerevan, Armenia (UTC+4) · Comfortable working US hours",
  /** The availability badge, and its two halves for places that show them separately. */
  availability: "Open to remote AE and SDR/BDR roles · Comfortable working US hours",
  openTo: "Open to remote AE and SDR/BDR roles",
  targetRoles: ["Account Executive (SaaS / AI)", "SDR / BDR"],
  summary:
    "Full-cycle Account Executive with 5 years in B2B sales, selling SaaS, AI and tech services to SaaS companies, hosting providers, MSPs, fintech companies and US healthcare practices, mostly to US and European buyers. I build pipeline from zero through outbound prospecting, run the full sales cycle from first outreach to signed contract, and turn small first deals into large yearly contracts. I beat quota in every AE role, with results growing each time.",
} as const;

export const links = {
  email: "georgeharutiunian@gmail.com",
  phoneDisplay: "+374 44 525 179",
  phoneNote: "iMessage, WhatsApp, Telegram",
  tel: "tel:+37444525179",
  whatsapp: "https://wa.me/37444525179",
  telegram: "https://t.me/+37444525179",
  linkedin: "https://www.linkedin.com/in/georgeharutiunian/",
  calendly: "https://calendly.com/georgeharutyunian/30min",
} as const;

/** CV file in /public. If the file is missing at build time, download buttons hide. */
export const cvPath = "/George-Harutyunyan-CV.pdf";

/** Intro video (Loom or YouTube link). Empty string hides the whole section. */
export const videoUrl = "";

export const headshot = {
  /** Cropped, color-treated versions made by `npm run images`. */
  base: "/images/george-headshot-crop",
  widths: [160, 320, 480, 685],
  width: 685,
  height: 685,
  alt: "George Harutyunyan, Full-Cycle Account Executive, smiling headshot",
} as const;

export const secondaryPhoto = {
  base: "/images/george-photo-2",
  widths: [240, 400, 618],
  width: 618,
  height: 618,
  alt: "George Harutyunyan in a white shirt, resting his chin on his hand, listening",
} as const;

// ── Headline metrics (hero counters + recruiter view) ───────────────────────

export const headlineMetrics: HeadlineMetric[] = [
  {
    id: "quota",
    parts: [
      { value: 112, suffix: "%" },
      { value: 107, suffix: "%" },
      { value: 102, suffix: "%" },
    ],
    separator: " / ",
    label: "of quota in my last three AE roles",
    detail: "10Web / Solicy / Zocdoc",
    hero: true,
  },
  {
    id: "closed",
    parts: [{ value: 2.6, prefix: "~$", suffix: "M", decimals: 1 }],
    label: "new business closed",
    hero: true,
  },
  {
    id: "influenced",
    parts: [{ value: 850, prefix: "$", suffix: "K+" }],
    label: "influenced",
    detail: "Upsell and cross-sell from accounts I opened",
    hero: true,
  },
  {
    id: "years",
    parts: [{ value: 5, suffix: " years" }],
    label: "in B2B sales",
    hero: true,
  },
  {
    id: "deals",
    parts: [{ value: 60, suffix: "+ deals" }],
    label: "closed in my first year at 10Web",
    detail: "Average sales cycle about 2 weeks",
    hero: false,
  },
];

// ── Quota attainment (results bars) ─────────────────────────────────────────

export const quotaResults = [
  {
    company: "10Web",
    attainment: 112,
    period: "per quarter",
    actual: "$225K new ARR avg",
    quota: "$200K quota",
  },
  {
    company: "Solicy",
    attainment: 107,
    period: "per year",
    actual: "$320K new business avg",
    quota: "$300K quota",
  },
  {
    company: "Zocdoc",
    attainment: 102,
    period: "per quarter",
    actual: "$255K new ARR avg",
    quota: "$250K quota",
  },
];

// ── Tools (logos: simple-icons where available, else /public/logos/tools) ───

export const tools: Record<ToolId, Tool> = {
  hubspot: { id: "hubspot", name: "HubSpot", url: "https://www.hubspot.com" },
  salesforce: { id: "salesforce", name: "Salesforce", url: "https://www.salesforce.com" },
  apollo: { id: "apollo", name: "Apollo", url: "https://www.apollo.io" },
  clay: { id: "clay", name: "Clay", url: "https://www.clay.com" },
  lemlist: { id: "lemlist", name: "Lemlist", url: "https://www.lemlist.com" },
  instantly: { id: "instantly", name: "Instantly", url: "https://instantly.ai" },
  gong: { id: "gong", name: "Gong", url: "https://www.gong.io" },
  aircall: { id: "aircall", name: "Aircall", url: "https://aircall.io" },
  zoominfo: { id: "zoominfo", name: "ZoomInfo", url: "https://www.zoominfo.com" },
  brevo: { id: "brevo", name: "Brevo", formerly: "Sendinblue", url: "https://www.brevo.com" },
  "linkedin-sales-navigator": {
    id: "linkedin-sales-navigator",
    name: "LinkedIn Sales Navigator",
    url: "https://business.linkedin.com/sales-solutions",
  },
  claude: { id: "claude", name: "Claude", url: "https://claude.ai" },
  codex: { id: "codex", name: "Codex", url: "https://openai.com/codex" },
};

/** Order of the two marquee rows (they move in opposite directions). */
export const toolMarqueeRows: ToolId[][] = [
  ["hubspot", "salesforce", "linkedin-sales-navigator", "apollo", "clay", "gong"],
  ["zoominfo", "lemlist", "instantly", "aircall", "brevo", "claude", "codex"],
];

// ── Experience (oldest first, so the timeline shows SDR → AE growth) ────────

export const experienceNote =
  "In every role I used LinkedIn Sales Navigator heavily for prospecting and did sales forecasting.";

export const experience: Company[] = [
  {
    id: "tco",
    name: "TCO - Software Development",
    logo: null,
    oneLiner: "Web and mobile development company, 80+ clients",
    stack: ["hubspot", "zoominfo", "brevo", "linkedin-sales-navigator"],
    roles: [
      {
        id: "tco-sdr",
        title: "Sales Development Representative",
        level: "SDR",
        start: "Jul 2021",
        end: "Jul 2022",
        startISO: "2021-07",
        endISO: "2022-07",
        employment: "Part-time",
        location: "Yerevan, Armenia",
        workType: "Remote",
        quota: "3 qualified meetings per month",
        bullets: [
          "Booked meetings with companies in the US and Europe for dedicated development teams.",
          "Hit the target of 3 qualified meetings a month by month 7, then booked 4–5 a month.",
          "Booked meetings turned into team deals, often 5 developers at about $5K each per month (around $25K MRR per deal).",
          "Helped the company enter two new verticals: fintech and small-business ecommerce.",
          "Brought in new sales tools and trained 4 teammates to use them.",
        ],
      },
    ],
  },
  {
    id: "zocdoc",
    name: "Zocdoc",
    url: "https://www.zocdoc.com",
    logo: null,
    oneLiner: "Leading US health marketplace, millions of patients",
    stack: ["salesforce", "aircall", "gong", "zoominfo", "linkedin-sales-navigator"],
    roles: [
      {
        id: "zocdoc-sdr",
        title: "Sales Development Representative",
        level: "SDR",
        start: "Jul 2022",
        end: "Oct 2022",
        startISO: "2022-07",
        endISO: "2022-10",
        location: "New York City Metropolitan Area",
        workType: "On-site",
        bullets: [
          "Grew monthly booked meetings from 2 to 5 in 4 months.",
          "Promoted to Account Executive after 4 months.",
        ],
      },
      {
        id: "zocdoc-ae",
        title: "Full-Cycle Account Executive",
        badge: "Promoted from SDR",
        level: "AE",
        start: "Nov 2022",
        end: "Oct 2023",
        startISO: "2022-11",
        endISO: "2023-10",
        employment: "Full-time",
        location: "New York, NY, USA",
        workType: "Hybrid",
        quota: "$250K quarterly new ARR ($1M annual)",
        bullets: [
          "102% of quota: $255K new ARR per quarter on average against a $250K quota.",
          "Brought in over $1M in new ARR in my first year as an AE.",
          "Sold to US healthcare practices, from cold call to signed contract.",
        ],
      },
    ],
  },
  {
    id: "solicy",
    name: "Solicy",
    logo: null,
    oneLiner: "AI and blockchain software development, 45+ projects",
    stack: ["hubspot", "apollo", "instantly", "linkedin-sales-navigator", "claude", "codex"],
    roles: [
      {
        id: "solicy-ae",
        title: "Full-Cycle Account Executive",
        level: "AE",
        start: "Oct 2023",
        end: "Dec 2025",
        startISO: "2023-10",
        endISO: "2025-12",
        employment: "Full-time",
        location: "Abu Dhabi, UAE",
        workType: "Hybrid",
        quota: "$300K annual new business",
        bullets: [
          "107% of quota: $320K in new business per year on average against a $300K quota, about $720K in total.",
          "Sold custom apps and blockchain software to fintech companies.",
          "Sourced most deals through my own outbound prospecting and grew pipeline 45% in the first year.",
          "Turned $30K–$50K first projects into yearly contracts worth about $180K, raising ACV and lifetime value.",
          "Opened accounts that drove another $850K in upsell and cross-sell revenue.",
          "Coached 6 SDRs weekly and doubled their monthly booked meetings.",
        ],
      },
    ],
  },
  {
    id: "10web",
    name: "10Web",
    url: "https://10web.io",
    logo: null,
    oneLiner: "AI agentic WordPress website builder, white-label platform and API, 3M+ websites",
    stack: [
      "hubspot",
      "apollo",
      "lemlist",
      "clay",
      "gong",
      "aircall",
      "linkedin-sales-navigator",
      "claude",
      "codex",
    ],
    roles: [
      {
        id: "10web-ae",
        title: "Full-Cycle Account Executive",
        level: "AE",
        start: "Dec 2025",
        end: "Present",
        startISO: "2025-12",
        endISO: null,
        employment: "Full-time",
        location: "Yerevan, Armenia",
        workType: "Hybrid",
        quota: "$200K quarterly new ARR ($800K annual)",
        bullets: [
          "Run full-cycle sales, from first outreach to signed deal, for 10Web's AI agentic WordPress website builder, white-label platform and API.",
          "Sell to SaaS companies, hosting providers and MSPs.",
          "112% of quota: $225K new ARR per quarter on average against a $200K quarterly quota.",
          "Closed about $900K new ARR in the first year across 60+ deals.",
          "Average deal $10K–$15K ARR, largest deal $30K ARR, average sales cycle about 2 weeks.",
        ],
      },
    ],
  },
];

// ── Deal stories (context → what I did → result) ───────────────────────────

export const dealStories: DealStory[] = [
  {
    id: "daomaker",
    company: "Solicy",
    title: "DAOMaker: from first project to a ~$180K contract",
    metric: { value: "~$180K", label: "yearly contract" },
    context:
      "At Solicy I sold custom apps and blockchain software to fintech companies. First projects were $30K–$50K.",
    action: "I turned first projects into large yearly contracts. My biggest was DAOMaker.",
    result: "A contract worth about $180K, and the relationship lasted about 3 years.",
  },
  {
    id: "10web-year-one",
    company: "10Web",
    title: "10Web: 60+ deals in year one",
    metric: { value: "112%", label: "of quota" },
    context:
      "Full-cycle selling of an AI website builder, white-label platform and API to SaaS companies, hosting providers and MSPs.",
    action:
      "I run deals from first outreach to signed contract. Average deal $10K–$15K ARR, largest deal $30K ARR.",
    result:
      "About $900K new ARR in the first year across 60+ deals, with an average sales cycle of about 2 weeks.",
  },
  {
    id: "zocdoc-promotion",
    company: "Zocdoc",
    title: "Zocdoc: SDR to AE in 4 months",
    metric: { value: "$1M+", label: "new ARR in my first AE year" },
    context: "I joined Zocdoc in New York as a Sales Development Representative.",
    action: "I grew my monthly booked meetings from 2 to 5 in 4 months and got promoted to AE.",
    result:
      "In my first year as an AE I brought in over $1M new ARR, selling to US healthcare practices.",
  },
  {
    id: "solicy-team",
    company: "Solicy",
    title: "Solicy: multiplying the team",
    metric: { value: "2×", label: "monthly booked meetings for the SDRs I coached" },
    context: "At Solicy I sourced most of my deals through my own outbound prospecting.",
    action: "I coached 6 SDRs weekly and grew pipeline 45% in my first year.",
    result:
      "The SDRs doubled their monthly booked meetings, and accounts I opened drove another $850K in upsell and cross-sell.",
  },
];

// ── How I sell: the six pipeline stages ─────────────────────────────────────

export const pipelineStages: PipelineStage[] = [
  {
    id: "prospect",
    name: "Prospect",
    title: "I find my own deals.",
    body: "Outbound through cold calling, cold email and LinkedIn outreach. I build pipeline from zero.",
    skills: ["Outbound Prospecting", "Cold Calling", "Cold Email", "LinkedIn Outreach"],
    tools: ["linkedin-sales-navigator", "apollo", "clay", "zoominfo"],
    stat: { value: "+45%", label: "pipeline in my first year at Solicy" },
  },
  {
    id: "discovery",
    name: "Discovery",
    title: "I find the real problem.",
    body: "Discovery calls and consultative selling, so I understand the real problem before I pitch anything.",
    skills: ["Discovery Calls", "Consultative Selling"],
    tools: [],
    stat: { value: "2 → 5", label: "monthly booked meetings in 4 months at Zocdoc" },
  },
  {
    id: "demo",
    name: "Demo",
    title: "I demo the fix, not the feature list.",
    body: "Product demos built around the problem from discovery, so the buyer sees their own case solved.",
    skills: ["Product Demos", "Solution Selling"],
    tools: [],
  },
  {
    id: "proposal",
    name: "Proposal & negotiation",
    title: "I write the proposal and handle the pushback.",
    body: "Proposal writing, objection handling and negotiation. At 10Web my average deal is $10K–$15K ARR.",
    skills: ["Proposal Writing", "Objection Handling", "Negotiation"],
    tools: [],
    stat: { value: "$10K–$15K", label: "average deal at 10Web (ARR), largest $30K" },
  },
  {
    id: "closed-won",
    name: "Closed-won",
    title: "I close, and I forecast.",
    body: "Full-cycle closing and sales forecasting. At 10Web my average sales cycle is about 2 weeks.",
    skills: ["Closing", "Sales Forecasting", "Full-Cycle Sales"],
    tools: ["hubspot", "salesforce"],
    stat: { value: "~2 weeks", label: "average sales cycle at 10Web" },
  },
  {
    id: "expand",
    name: "Expand",
    title: "I turn first deals into bigger contracts.",
    body: "Upsell and cross-sell. At Solicy I turned $30K–$50K first projects into yearly contracts worth about $180K.",
    skills: ["Upselling & Cross-Selling", "Account Management"],
    tools: [],
    stat: { value: "$850K+", label: "driven from accounts I opened" },
  },
];

// ── AI sales workflow ───────────────────────────────────────────────────────
// TODO(George): review — confirm the wording of all four steps below.

export const aiWorkflow: WorkflowStep[] = [
  {
    id: "research",
    title: "Research accounts and contacts",
    body: "I find the right accounts and people in Sales Navigator, Apollo, Clay and ZoomInfo. Claude and Codex help me research each one before the first touch.",
    tools: ["claude", "codex", "linkedin-sales-navigator", "apollo", "clay", "zoominfo"],
    needsReview: true,
  },
  {
    id: "lists",
    title: "Build and enrich lists",
    body: "I build and enrich target lists with Apollo and Clay.",
    tools: ["apollo", "clay"],
    needsReview: true,
  },
  {
    id: "outreach",
    title: "Write and test outreach",
    body: "I write and sharpen outreach with Claude and Codex, then test it in Lemlist, Instantly and Brevo.",
    tools: ["claude", "codex", "lemlist", "instantly", "brevo"],
    needsReview: true,
  },
  {
    id: "calls-crm",
    title: "Prep calls, review recordings, keep the CRM clean",
    body: "Claude and Codex help me prep calls and review Gong recordings. I call through Aircall and keep HubSpot and Salesforce clean.",
    tools: ["claude", "codex", "gong", "aircall", "hubspot", "salesforce"],
    needsReview: true,
  },
];

/** The AI assistants in the workflow (shown apart from the rest of the stack). */
export const aiTools: ToolId[] = ["claude", "codex"];

export const aiWorkflowCertNote =
  "Backed by Anthropic's AI Fluency and AI: Framework & Foundations certifications (2025).";

// ── Skills ──────────────────────────────────────────────────────────────────

export const skillGroups: SkillGroup[] = [
  {
    id: "outbound",
    name: "Outbound & pipeline",
    items: [
      "Outbound Prospecting",
      "Cold Calling",
      "Cold Email",
      "LinkedIn Outreach",
      "Lead Generation",
      "Pipeline Generation",
      "Sales Development",
      "SDR Coaching",
    ],
  },
  {
    id: "closing",
    name: "Selling & closing",
    items: [
      "Full-Cycle Sales",
      "Discovery Calls",
      "Product Demos",
      "Consultative Selling",
      "Solution Selling",
      "Objection Handling",
      "Proposal Writing",
      "Negotiation",
      "Closing",
      "Sales Forecasting",
      "New Business Development",
    ],
  },
  {
    id: "growth",
    name: "Account growth",
    items: [
      "Upselling & Cross-Selling",
      "Account Management",
      "Stakeholder Management",
      "Customer Retention",
      "Strategic Planning",
    ],
  },
  {
    id: "stack",
    name: "Sales stack",
    items: [
      "HubSpot",
      "Salesforce",
      "Apollo",
      "Clay",
      "Lemlist",
      "Instantly",
      "Gong",
      "Aircall",
      "ZoomInfo",
      "Brevo",
      "LinkedIn Sales Navigator",
      "AI-Assisted Sales Workflows",
      "Claude",
      "Codex",
    ],
  },
  {
    id: "markets",
    name: "Markets",
    items: [
      "SaaS",
      "AI",
      "Fintech",
      "US Healthcare",
      "Hosting Providers",
      "MSPs",
      "US, European and Middle East buyers",
    ],
  },
];

/** Recruiter view: top 8 skills and top 8 tools. */
export const topSkills = [
  "Full-Cycle Sales",
  "Outbound Prospecting",
  "Cold Calling",
  "Discovery Calls",
  "Product Demos",
  "Negotiation",
  "Closing",
  "Upselling & Cross-Selling",
];

export const topTools: ToolId[] = [
  "hubspot",
  "salesforce",
  "linkedin-sales-navigator",
  "apollo",
  "clay",
  "gong",
  "zoominfo",
  "claude",
  "codex",
];

// ── Education, certifications, languages ────────────────────────────────────

export const education: Education[] = [
  {
    degree: "Master of Science",
    field: "Computer/Information Technology Administration and Management",
    school: "University of Applied Sciences Zwickau (WHZ)",
    schoolShort: "WHZ",
    location: "Germany",
    dates: "Sep 2025 – Aug 2027",
    note: "In progress · Online program, completed while working full-time",
    inProgress: true,
  },
  {
    degree: "Bachelor of Business Administration",
    field: "Business Administration and Management, General",
    school: "Armenian State University of Economics (ASUE)",
    schoolShort: "ASUE",
    dates: "Sep 2021 – May 2025",
    note: "Remote program, completed while working full-time",
  },
];

export const certifications: Certification[] = [
  { name: "AI Fluency", issuer: "Anthropic", year: "2025", credentialUrl: "" },
  { name: "AI: Framework & Foundations", issuer: "Anthropic", year: "2025", credentialUrl: "" },
  { name: "Generative AI Mastermind", issuer: "Outskill", year: "2025", credentialUrl: "" },
  { name: "Coding for Marketers", credentialUrl: "" },
];

export const languages: Language[] = [
  { name: "English", level: "Native or Bilingual" },
  { name: "Russian", level: "Full Professional" },
  { name: "Armenian", level: "Native" },
];

// ── Navigation ──────────────────────────────────────────────────────────────

// ── Section headings: the small label, the heading and the line under it ─────

export const sectionCopy = {
  hero: {
    /** Labels of the fact list in the "Record" hero layout. */
    record: { role: "Role", focus: "Focus", basedIn: "Based in", status: "Status" },
  },
  results: {
    eyebrow: "Results · Quota attainment",
    title: "I beat quota in every AE role, and the results grew each time.",
    /** Built from quotaResults above, so the numbers always match the bars. */
    intro: `${quotaResults.map((q) => `${q.attainment}% at ${q.company}`).join(", ")}. Each bar fills to quota, then past it.`,
  },
  howISell: {
    eyebrow: "How I sell · Full-cycle sales",
    title: "From first cold call to closed-won and expansion.",
    intro:
      "I find my own deals, run the whole sales process, and close. Here is how a deal moves through my pipeline, stage by stage.",
  },
  deals: {
    eyebrow: "Deal stories · Closed-won",
    title: "Four wins, start to finish.",
    intro: "Context, what I did, and the result, with the real numbers.",
  },
  experience: {
    eyebrow: "Experience · SDR to AE",
    title: "From Sales Development Representative to Account Executive.",
    intro:
      "Oldest first, so you can see the growth: TCO SDR → Zocdoc SDR → Zocdoc AE → Solicy AE → 10Web AE.",
  },
  aiWorkflow: {
    eyebrow: "AI sales workflow · Claude & Codex",
    title: "My AI-assisted sales workflow.",
    intro:
      "Four steps from first research to a clean CRM, with Claude, Codex and my whole sales stack.",
    aiLabel: "With AI",
    toolsLabel: "In my stack",
  },
  skills: {
    eyebrow: "Skills & sales stack",
    title: "Skills, stack and markets.",
    intro: "What I do in each part of the sales cycle, the tools I do it with, and who I sell to.",
    stackLabel: "My sales stack",
  },
  video: {
    eyebrow: "Video intro",
    title: "Hear it from me.",
  },
  education: {
    eyebrow: "Education · Certifications · Languages",
    title: "Education, certifications and languages.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk about your pipeline.",
    formTitle: "Or send me a message",
    formPlaceholder: "The role, the team, and what you need in your pipeline.",
    formSuccess: "Thanks, your message is in my inbox.",
    formSuccessNote: "I'll reply by email.",
    /** Shown instead of the form if no Formspree ID is set. */
    noFormNote: "The fastest way to reach me is email.",
  },
} as const;

export const navSections = [
  { id: "results", label: "Results" },
  { id: "how-i-sell", label: "How I sell" },
  { id: "deals", label: "Deals" },
  { id: "experience", label: "Experience" },
  { id: "ai-workflow", label: "AI workflow" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

/** Every section, for the ⌘K menu (video only appears when videoUrl is set). */
export const allSections = [
  { id: "top", label: "Top" },
  ...navSections.slice(0, 6),
  { id: "video", label: "Video intro" },
  { id: "education", label: "Education & certifications" },
  { id: "contact", label: "Contact" },
] as const;
