/**
 * Dedicated content definitions for Evostackr's custom engineering service pages.
 * Written with direct, concrete engineering copy (no hype buzzwords or boilerplate).
 */

export interface ServiceScopeItem {
  number: string;
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  title: string;
  eyebrow: string;
  h1Main: string;
  h1Accent: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  summaryEyebrow: string;
  summaryHeadline: string;
  summarySub: string;
  summaryBullets: Array<{ label: string; value: string }>;
  scopeSubtitle: string;
  scopeItems: ServiceScopeItem[];
  processSubtitle: string;
  processSteps: ServiceProcessStep[];
  deliverablesTitle: string;
  deliverablesLead: string;
  deliverables: Array<{ title: string; description: string }>;
  techStack: string[];
  faqs: ServiceFaqItem[];
  ctaHeadlineMain: string;
  ctaHeadlineAccent: string;
  ctaLead: string;
  emailSubject: string;
}

export const servicePages: Record<string, ServicePageData> = {
  'custom-website-development': {
    slug: 'custom-website-development',
    title: 'Custom Website Development',
    eyebrow: 'WEB ENGINEERING',
    h1Main: 'Fast custom websites built to',
    h1Accent: 'load and convert.',
    lead: 'We build responsive marketing sites, product landing pages, and documentation hubs in React, TypeScript, and static-first architectures—with clean markup, technical SEO, and full source code ownership.',
    metaTitle: 'Custom Website Development Services | Evostackr',
    metaDescription:
      'Custom websites built in React, TypeScript, and Next.js for sub-second loads, Core Web Vitals, technical SEO, and full source code ownership.',
    serviceType: 'Custom Website Development',
    summaryEyebrow: 'Project Format',
    summaryHeadline: 'Fixed-Scope',
    summarySub: 'Milestone-based quote',
    summaryBullets: [
      { label: 'Code Ownership', value: '100% repository transfer' },
      { label: 'Performance Target', value: 'Sub-second load, lean bundle' },
      { label: 'SEO Ready', value: 'Semantic HTML, sitemap, JSON-LD' },
      { label: 'Typical Timeline', value: '1–3 weeks depending on pages' },
    ],
    scopeSubtitle:
      'Every site is hand-coded around your content structure and conversion goals instead of adapting a heavy theme.',
    scopeItems: [
      {
        number: '01',
        title: 'Responsive layout & mobile parity',
        description:
          'Fluid CSS grids tested across small phones (320px+), tablets, and desktop monitors so navigation, typography, and CTAs never clip or overflow.',
      },
      {
        number: '02',
        title: 'Core Web Vitals engineering',
        description:
          'Lean JavaScript bundles, explicit image dimensions to eliminate layout shift (CLS), font preloading, and edge caching headers.',
      },
      {
        number: '03',
        title: 'Technical SEO & structured data',
        description:
          'Per-route canonical tags, Open Graph metadata, XML sitemaps, clean robots.txt rules, and Schema.org JSON-LD ready for search and AI crawlers.',
      },
      {
        number: '04',
        title: 'Deployment & zero-lock-in handoff',
        description:
          'Production builds wired to Cloudflare Pages, Vercel, or your preferred host with documentation so your team can update content freely.',
      },
    ],
    processSubtitle:
      'Three direct steps from your brief to a fast, live production site.',
    processSteps: [
      {
        number: '01',
        title: 'Share pages & goals',
        description:
          'Send your target pages, copy outline, brand colors, and any live reference sites. We identify exact sections and integrations needed.',
      },
      {
        number: '02',
        title: 'Confirm scope & quote',
        description:
          'You receive a clear written quote listing deliverables, milestone dates, and hosting setup before any development begins.',
      },
      {
        number: '03',
        title: 'Build, verify & launch',
        description:
          'We build in React/TypeScript, verify mobile responsiveness and build output, deploy to your domain, and transfer the full codebase.',
      },
    ],
    deliverablesTitle: 'What you receive at handoff',
    deliverablesLead:
      'No monthly site-builder lock-in or hidden plugin licenses. You own the source code and deployment pipeline.',
    deliverables: [
      {
        title: 'Clean TypeScript Repository',
        description:
          'Modular components, typed data files, and zero unnecessary runtime dependencies so future edits stay predictable.',
      },
      {
        title: 'Prerendered SEO Routes',
        description:
          'Static route HTML with self-referencing canonicals and metadata so search engines index every page accurately on first crawl.',
      },
      {
        title: 'Direct Engineer Support',
        description:
          'Work straight with the engineer writing your site over WhatsApp or email, with replies typically within 24 business hours.',
      },
    ],
    techStack: ['React 19', 'TypeScript', 'Vite', 'Next.js', 'Tailwind / CSS Variables', 'Cloudflare Pages'],
    faqs: [
      {
        question: 'Do you use WordPress or drag-and-drop templates?',
        answer:
          'No. We write custom React, TypeScript, and CSS so sites stay fast, secure, and free of bloated plugin stacks or recurring builder fees.',
      },
      {
        question: 'Will I own the source code after launch?',
        answer:
          'Yes. Once final milestones are complete, the full Git repository and deployment configuration belong 100% to you.',
      },
      {
        question: 'Can you redesign my existing website without hurting SEO?',
        answer:
          'Yes. We preserve existing URL paths, add 301 redirects for any moved pages, and keep canonical tags, sitemaps, and structured data aligned.',
      },
    ],
    ctaHeadlineMain: 'Need a fast website without',
    ctaHeadlineAccent: 'template bloat?',
    ctaLead:
      'Send us your page list, target launch date, and existing URL (if redesigning). We will reply with a clear fixed-scope quote.',
    emailSubject: 'Custom%20Website%20Development%20Inquiry',
  },

  'web-application-development': {
    slug: 'web-application-development',
    title: 'Web Application Development',
    eyebrow: 'APPLICATION ENGINEERING',
    h1Main: 'Interactive web apps built for',
    h1Accent: 'real daily use.',
    lead: 'We design and engineer browser-based applications with complex client state, dashboards, authentication, and backend APIs—built in TypeScript for teams and customers who rely on them every day.',
    metaTitle: 'Web Application Development Services | Evostackr',
    metaDescription:
      'Full-stack web application development in React 19, TypeScript, Node.js, and PostgreSQL with real-time state, auth, and full source code ownership.',
    serviceType: 'Web Application Development',
    summaryEyebrow: 'Project Format',
    summaryHeadline: 'Sprint / Fixed',
    summarySub: 'Clear milestone billing',
    summaryBullets: [
      { label: 'Architecture', value: 'Modular frontend + typed APIs' },
      { label: 'Data & Auth', value: 'Role-based access, PostgreSQL/SQL' },
      { label: 'Code Ownership', value: 'Full Git repository transfer' },
      { label: 'Typical Timeline', value: '2–8 weeks based on modules' },
    ],
    scopeSubtitle:
      'From internal admin tools to customer-facing portals, every screen is engineered around predictable state and clean data flow.',
    scopeItems: [
      {
        number: '01',
        title: 'Complex state & real-time UI',
        description:
          'Responsive tables, filters, multi-step forms, optimistic updates, and WebSocket-driven live views without sluggish re-renders.',
      },
      {
        number: '02',
        title: 'Authentication & role permissions',
        description:
          'Secure sign-in flows, protected routes, session handling, and granular permissions separating admins, staff, and end users.',
      },
      {
        number: '03',
        title: 'Backend APIs & database schemas',
        description:
          'Normalized relational schemas, validated REST or RPC endpoints, input sanitization, and reliable error handling.',
      },
      {
        number: '04',
        title: 'Testing, builds & monitoring',
        description:
          'Type-checked builds, automated lint/test gates, environment separation (dev/prod), and straightforward deployment scripts.',
      },
    ],
    processSubtitle:
      'A pragmatic build cycle that keeps architecture visible before writing production code.',
    processSteps: [
      {
        number: '01',
        title: 'Map workflows & data',
        description:
          'We review your core user roles, screen list, data entities, and third-party services to prevent surprise scope changes mid-build.',
      },
      {
        number: '02',
        title: 'Agree milestones & stack',
        description:
          'We confirm the tech stack, sprint milestones, acceptance criteria, and commercial terms in writing before implementation starts.',
      },
      {
        number: '03',
        title: 'Ship in testable drops',
        description:
          'Each milestone delivers working software you can click through, followed by final hardening, documentation, and code handoff.',
      },
    ],
    deliverablesTitle: 'Built to stay maintainable',
    deliverablesLead:
      'We avoid fragile shortcuts so another developer can clone the repository and understand how it works within minutes.',
    deliverables: [
      {
        title: 'Typed Frontend & API Contracts',
        description:
          'Shared TypeScript interfaces across UI and API payloads reduce runtime bugs when requirements evolve.',
      },
      {
        title: 'Database Migrations & Docs',
        description:
          'Reproducible schema files, environment variable templates, and concise setup instructions for local and production runs.',
      },
      {
        title: 'Production Deployment Ready',
        description:
          'Configured build pipelines targeting Cloudflare, VPS, or your chosen cloud provider with zero hidden infrastructure fees.',
      },
    ],
    techStack: ['React 19', 'TypeScript', 'Node.js', 'Next.js', 'PostgreSQL', 'WebSockets'],
    faqs: [
      {
        question: 'Can you build an internal dashboard to replace spreadsheets?',
        answer:
          'Yes. We regularly turn multi-tab spreadsheets and manual trackers into structured web apps with user roles, search, filters, and exportable reports.',
      },
      {
        question: 'How do you handle changes during development?',
        answer:
          'We break work into clear milestones. Small polish items fit into the active sprint; larger feature additions are scoped and quoted separately before work begins.',
      },
      {
        question: 'Can this connect to our existing database or API?',
        answer:
          'Yes. We can integrate directly with existing REST/GraphQL endpoints, SQL databases, or third-party SaaS webhooks while keeping credentials isolated.',
      },
    ],
    ctaHeadlineMain: 'Have a web app you need',
    ctaHeadlineAccent: 'built cleanly?',
    ctaLead:
      'Share your feature list, user roles, and target timeline. We will respond with an honest architectural plan and quote.',
    emailSubject: 'Web%20Application%20Development%20Inquiry',
  },

  'saas-platform-development': {
    slug: 'saas-platform-development',
    title: 'SaaS Platform Development',
    eyebrow: 'PLATFORM ENGINEERING',
    h1Main: 'Multi-tenant SaaS built from',
    h1Accent: 'day one to scale.',
    lead: 'We build subscription software platforms with workspace isolation, role-based access control, billing webhooks, and admin consoles—so you can onboard paying customers reliably without rewriting your MVP.',
    metaTitle: 'SaaS Platform Development Services | Evostackr',
    metaDescription:
      'Multi-tenant SaaS engineering with tenant isolation, RBAC, subscription billing webhooks, admin dashboards, and full source code ownership.',
    serviceType: 'SaaS Platform Development',
    summaryEyebrow: 'Project Format',
    summaryHeadline: 'MVP to Production',
    summarySub: 'Milestone-based roadmap',
    summaryBullets: [
      { label: 'Tenancy', value: 'Isolated workspaces & RBAC' },
      { label: 'Billing', value: 'Webhook-verified subscriptions' },
      { label: 'Admin Control', value: 'Plans, users & usage logs' },
      { label: 'Typical Timeline', value: '4–10 weeks for v1 launch' },
    ],
    scopeSubtitle:
      'SaaS products fail on boring edge cases—tenant leaks, failed webhooks, and messy permissions. We handle those foundations upfront.',
    scopeItems: [
      {
        number: '01',
        title: 'Multi-tenant data isolation',
        description:
          'Strict workspace/organization scoping on every query and route so one customer can never read or modify another customer’s records.',
      },
      {
        number: '02',
        title: 'Subscription billing & webhooks',
        description:
          'Plan tiers, checkout integration, idempotent webhook processing, renewal/cancellation sync, and clear grace-period states.',
      },
      {
        number: '03',
        title: 'Onboarding & role-based access',
        description:
          'Account signup, email verification, team invites, and owner/admin/member permissions wired consistently across frontend and backend.',
      },
      {
        number: '04',
        title: 'Admin console & audit trail',
        description:
          'Internal screens to inspect accounts, manage feature flags or plans, monitor errors, and trace key billing/access events.',
      },
    ],
    processSubtitle:
      'We focus v1 on the exact workflow customers pay for, while keeping the core schema ready to grow.',
    processSteps: [
      {
        number: '01',
        title: 'Define v1 & pricing model',
        description:
          'We lock down your tenant model (solo vs. team workspaces), subscription tiers, and the minimum workflow needed for paying users.',
      },
      {
        number: '02',
        title: 'Build core tenancy & billing',
        description:
          'Authentication, isolated data models, and webhook-driven plan enforcement come first so every feature sits on real foundations.',
      },
      {
        number: '03',
        title: 'Launch & hand over the keys',
        description:
          'We verify edge cases (upgrades, downgrades, failed payments), deploy to production, and transfer full repository and infra docs.',
      },
    ],
    deliverablesTitle: 'Foundations built for paying users',
    deliverablesLead:
      'No tangled boilerplate glued together overnight. Every SaaS deliverable separates tenant data, billing state, and UI cleanly.',
    deliverables: [
      {
        title: 'Production Auth & Tenancy',
        description:
          'Organization-scoped database queries, protected API middleware, and clean invite flows ready for B2B or prosumer use.',
      },
      {
        title: 'Idempotent Billing Sync',
        description:
          'Webhook handlers designed to safely process duplicate or out-of-order events without corrupting customer subscription status.',
      },
      {
        title: '100% Ownership & Zero Royalty',
        description:
          'You keep the entire source code, brand, and customer database—no revenue share or platform lock-in.',
      },
    ],
    techStack: ['React 19', 'TypeScript', 'Next.js', 'PostgreSQL', 'Edge APIs', 'Webhook Billing'],
    faqs: [
      {
        question: 'Should I build a single-workspace or team-workspace SaaS first?',
        answer:
          'Even for solo users, modeling an organization/workspace ID on core tables early makes adding team invites later straightforward without a risky database migration.',
      },
      {
        question: 'Do you store customer card details inside the SaaS app?',
        answer:
          'No. Payment checkouts and card storage stay with your Merchant of Record or payment gateway; the app stores only verified subscription status and billing metadata.',
      },
      {
        question: 'Can you help launch an MVP quickly without over-engineering?',
        answer:
          'Yes. We keep v1 focused on auth, tenancy, billing, and the primary paid feature—skipping microservices or complex infra until traffic actually requires it.',
      },
    ],
    ctaHeadlineMain: 'Planning to launch a new',
    ctaHeadlineAccent: 'SaaS product?',
    ctaLead:
      'Send us your product concept, target pricing tiers, and launch goal. We will reply with a pragmatic v1 scope and milestone quote.',
    emailSubject: 'SaaS%20Platform%20Development%20Inquiry',
  },

  'business-software-automation': {
    slug: 'business-software-automation',
    title: 'Business Software & Automation',
    eyebrow: 'AUTOMATION ENGINEERING',
    h1Main: 'Eliminate repetitive manual work',
    h1Accent: 'with custom tools.',
    lead: 'We build operational software, scheduled background jobs, and native Android or desktop utilities that automate repetitive business tasks—reducing human error and saving hours every week.',
    metaTitle: 'Business Software & Workflow Automation | Evostackr',
    metaDescription:
      'Custom business software, workflow automation, scheduled data pipelines, and Android utilities built to eliminate repetitive manual work.',
    serviceType: 'Business Software & Automation',
    summaryEyebrow: 'Project Format',
    summaryHeadline: 'Task-Focused',
    summarySub: 'ROI-driven fixed scope',
    summaryBullets: [
      { label: 'Focus', value: 'Remove manual copy-paste work' },
      { label: 'Platforms', value: 'Web, API, Scripts & Android' },
      { label: 'Reliability', value: 'Retries, deduplication & logs' },
      { label: 'Typical Timeline', value: '1–4 weeks per workflow' },
    ],
    scopeSubtitle:
      'Built from the same engineering discipline behind our own utilities like SMS Campaign Manager and browser automation tools.',
    scopeItems: [
      {
        number: '01',
        title: 'Workflow & scheduler automation',
        description:
          'Automated report generation, invoice triggers, contact deduplication, and timed background routines that run without babysitting.',
      },
      {
        number: '02',
        title: 'Data pipelines & format conversion',
        description:
          'Pull, clean, validate, and export CSV/Excel/JSON/SQL records across tools while preserving clear audit trails.',
      },
      {
        number: '03',
        title: 'Native Android operational tools',
        description:
          'Offline-capable Kotlin utilities with foreground services, local SQLite storage, and hardware features for field and outreach teams.',
      },
      {
        number: '04',
        title: 'Error handling & retry safety',
        description:
          'Rate limiting, idempotent job execution, and plain-language failure logs so partial runs never create duplicate records.',
      },
    ],
    processSubtitle:
      'We start by documenting the exact manual steps your team repeats today, then automate the bottleneck cleanly.',
    processSteps: [
      {
        number: '01',
        title: 'Walk through the manual task',
        description:
          'Show us the inputs, rules, exceptions, and outputs of the workflow your team handles manually right now.',
      },
      {
        number: '02',
        title: 'Specify rules & safeguards',
        description:
          'We define retry logic, rate limits, duplicate checks, and who gets notified if an external service is down.',
      },
      {
        number: '03',
        title: 'Deliver, test & document',
        description:
          'We run the tool on realistic sample data, verify edge cases, and hand over simple run instructions with full source code.',
      },
    ],
    deliverablesTitle: 'Practical automation that keeps running',
    deliverablesLead:
      'No fragile macro chains that break on the next update. We engineer deterministic tools your team can inspect and control.',
    deliverables: [
      {
        title: 'Deterministic Job Runners',
        description:
          'Clear input validation, deduplication keys, and status logs so every run reports exactly what succeeded or failed.',
      },
      {
        title: 'Simple Operator Interface',
        description:
          'When non-technical staff need to run jobs, we add a clean web or Android interface with straightforward controls.',
      },
      {
        title: 'No Per-Task SaaS Markup',
        description:
          'Run your automation directly on your own infrastructure or devices instead of paying steep per-operation third-party fees.',
      },
    ],
    techStack: ['Node.js', 'Python', 'TypeScript', 'Kotlin (Android)', 'SQLite / PostgreSQL', 'Cron / Workers'],
    faqs: [
      {
        question: 'Can you automate tasks that currently use CSV or Excel files?',
        answer:
          'Yes. We build tools that validate, merge, deduplicate, and transform CSV/Excel sheets automatically and output clean reports or database updates.',
      },
      {
        question: 'What happens if an external API or internet connection drops mid-run?',
        answer:
          'We use checkpointing, rate-limit backoff, and deduplication checks so restarting the job picks up safely without duplicating finished items.',
      },
      {
        question: 'Do we need a cloud server for small operational tools?',
        answer:
          'Not always. Depending on the workflow, tools can run locally on a laptop, inside an Android device, or on a lightweight low-cost cloud worker.',
      },
    ],
    ctaHeadlineMain: 'Still doing repetitive tasks',
    ctaHeadlineAccent: 'by hand?',
    ctaLead:
      'Describe the workflow taking up your team’s time. We will tell you honestly whether it should be a lightweight script, web tool, or Android utility.',
    emailSubject: 'Business%20Software%20%26%20Automation%20Inquiry',
  },

  'api-integrations-custom-engineering': {
    slug: 'api-integrations-custom-engineering',
    title: 'API Integrations & Custom Engineering',
    eyebrow: 'SYSTEMS INTEGRATION',
    h1Main: 'Connect your systems with',
    h1Accent: 'reliable APIs.',
    lead: 'We build custom REST and WebSocket APIs, webhook handlers, payment integrations, and bidirectional data sync layers—giving your apps clean contracts and predictable failure recovery.',
    metaTitle: 'API Integrations & Custom Engineering | Evostackr',
    metaDescription:
      'Custom REST and WebSocket API development, webhook verification, payment gateway integrations, and reliable data synchronization.',
    serviceType: 'API Integrations & Custom Engineering',
    summaryEyebrow: 'Project Format',
    summaryHeadline: 'Contract-First',
    summarySub: 'Clear payload & SLA specs',
    summaryBullets: [
      { label: 'Protocols', value: 'REST, JSON, Webhooks, WebSockets' },
      { label: 'Security', value: 'HMAC signatures, auth & rate limits' },
      { label: 'Reliability', value: 'Idempotency & retry queues' },
      { label: 'Typical Timeline', value: '3–14 days per integration' },
    ],
    scopeSubtitle:
      'Clean API glue keeps separate products, databases, and payment providers aligned without silent data loss.',
    scopeItems: [
      {
        number: '01',
        title: 'Custom REST & WebSocket APIs',
        description:
          'Well-typed endpoints with clear validation errors, pagination, versioning, and real-time event streaming where low latency matters.',
      },
      {
        number: '02',
        title: 'Webhook ingestion & verification',
        description:
          'Cryptographic signature verification (HMAC), idempotency keys to ignore duplicate deliveries, and replay-safe event logging.',
      },
      {
        number: '03',
        title: 'Payment & third-party connectors',
        description:
          'Connect Merchant of Record billing, transactional email providers, CRMs, or storage APIs with isolated environment credentials.',
      },
      {
        number: '04',
        title: 'Bidirectional data sync & docs',
        description:
          'Controlled conflict resolution, rate-limit handling, and concise API documentation your developers can consume immediately.',
      },
    ],
    processSubtitle:
      'We define exact request/response schemas and failure modes first, then build and test against sandbox endpoints.',
    processSteps: [
      {
        number: '01',
        title: 'Audit endpoints & auth',
        description:
          'We review the API documentation, rate limits, authentication headers, and webhook payloads of every system involved.',
      },
      {
        number: '02',
        title: 'Implement & handle failures',
        description:
          'We write the integration with strict validation, signature checks, timeouts, and structured error logs—tested on sandbox data.',
      },
      {
        number: '03',
        title: 'Verify live & hand off',
        description:
          'After end-to-end testing, we help switch to production keys, verify webhook delivery, and deliver clear maintenance notes.',
      },
    ],
    deliverablesTitle: 'Clean boundaries between every service',
    deliverablesLead:
      'Good integrations stay invisible when they work and tell you immediately why when a third-party service hiccups.',
    deliverables: [
      {
        title: 'Signature-Verified Webhooks',
        description:
          'Reject spoofed payloads early and safely deduplicate retried deliveries from upstream providers.',
      },
      {
        title: 'Structured Error Telemetry',
        description:
          'Actionable logs showing HTTP status, request ID, and failure context—without ever leaking secrets or API keys.',
      },
      {
        title: 'Clear Integration Docs',
        description:
          'Exact environment variables, sample payloads, and endpoint contracts ready for your internal team.',
      },
    ],
    techStack: ['Node.js', 'TypeScript', 'REST APIs', 'WebSockets', 'Cloudflare Workers', 'HMAC Webhooks'],
    faqs: [
      {
        question: 'Can you fix an unreliable webhook or payment sync in an existing app?',
        answer:
          'Yes. We audit signature checks, timeout responses, and duplicate-event handling, then patch the handler so updates stay accurate under retries.',
      },
      {
        question: 'How do you handle API rate limits from third-party platforms?',
        answer:
          'We add request queuing, exponential backoff, caching where appropriate, and batch endpoints to stay cleanly inside provider quotas.',
      },
      {
        question: 'Will my API keys stay secure during development?',
        answer:
          'Yes. Development uses sandbox keys and environment variables—credentials are never hardcoded into source repositories.',
      },
    ],
    ctaHeadlineMain: 'Need two systems talking',
    ctaHeadlineAccent: 'without brittle glue?',
    ctaLead:
      'Share the API docs or integration goal you are working with. We will review feasibility and reply with a clear implementation quote.',
    emailSubject: 'API%20Integration%20%26%20Custom%20Engineering%20Inquiry',
  },
};

export const servicePageList: ServicePageData[] = Object.values(servicePages);
