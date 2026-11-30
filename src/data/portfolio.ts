import type { Project } from '../types/portfolio'

declare const __PUBLIC_CV_URL__: string | null

export const profile = {
  name: 'Nyein Chan Aung',
  role: 'Backend & Mobile Application Developer',
  location: 'Yangon, Myanmar',
  email: 'nyeinchanos400@gmail.com',
  github: 'https://github.com/Nyein-Changithub',
  // Build-time detection; no link is shown until a public-safe PDF exists.
  cvUrl: typeof __PUBLIC_CV_URL__ === 'undefined' ? null : __PUBLIC_CV_URL__,
}

export const strengths = [
  {
    icon: 'backend',
    number: '01',
    title: 'Backend & APIs',
    description: 'Business workflows with clear boundaries.',
    skills: [
      'PHP / Laravel',
      'REST APIs',
      'Validation & authorization',
      'Service layer / Repository / DTOs',
    ],
  },
  {
    icon: 'data',
    number: '02',
    title: 'Async, real-time & data',
    description: 'Work beyond the request-response cycle.',
    skills: ['MySQL / Redis', 'Transactions', 'Queues, jobs & scheduler', 'Reverb / WebSockets'],
  },
  {
    icon: 'mobile',
    number: '03',
    title: 'Flutter & mobile releases',
    description: 'From API integration to application updates.',
    skills: [
      'Flutter / Dart',
      'GetX / Provider',
      'FCM / OneSignal',
      'Google Play & App Store releases',
    ],
  },
  {
    icon: 'cloud',
    number: '04',
    title: 'Server & cloud basics',
    description: 'Practical setup and deployment experience.',
    skills: ['Linux / Ubuntu', 'DigitalOcean Droplets', 'Cloudflare R2', 'CI/CD configuration'],
  },
]

export const standards = [
  {
    number: '01',
    title: 'Validate at the boundary',
    description: 'Check inputs and permissions before changing application state.',
  },
  {
    number: '02',
    title: 'Respect data consistency',
    description: 'Consider related writes, transaction boundaries, and conflicting updates.',
  },
  {
    number: '03',
    title: 'Make failures understandable',
    description: 'Return useful errors while keeping sensitive implementation details private.',
  },
  {
    number: '04',
    title: 'Keep change manageable',
    description:
      'Use focused business logic, readable code, and abstractions that fit the problem.',
  },
  {
    number: '05',
    title: 'Leave a clear Git history',
    description: 'Aim for focused changes and commits that explain their purpose.',
  },
]

export const experience = [
  {
    period: 'Apr 2025 — Present',
    title: 'Backend & Mobile Application Developer',
    organization: 'GMBF Group Co., Ltd.',
    detail:
      'Development and maintenance across Laravel backends, Flutter applications, APIs, and production releases.',
    current: true,
  },
  {
    period: 'Project-based · dates not specified',
    title: 'Freelance Software Developer',
    organization: 'Integration & collaboration',
    detail:
      'Hotel booking integration with TBO APIs, alongside backend and system integration contributions to an ongoing AI Sales Agent project.',
    current: false,
  },
  {
    period: 'Earlier experience',
    title: 'Finance & Banking',
    organization: 'Business operations',
    detail:
      'A background in financial workflows, credit administration, and structured operations before transitioning into software development.',
    current: false,
  },
]

// Add verified public URLs to repository/liveDemo when available. Keep planned
// work marked Planned until implementation is actually complete.
export const projects: Project[] = [
  {
    slug: 'telemedicine-workflows',
    title: 'Telemedicine Appointment & Consultation Workflows',
    shortTitle: 'Connecting care, from API to app.',
    type: 'professional',
    categories: ['backend', 'mobile', 'integrations'],
    domain: 'Healthcare',
    status: 'Ongoing in CV',
    evidence: 'cv_reported',
    featured: true,
    visual: 'health',
    summary: 'Laravel APIs and Flutter features supporting appointment and consultation workflows.',
    context:
      'The SayarWun telemedicine platform brings together patient, doctor, appointment, consultation, prescription, payment, and notification workflows. The CV describes development from the ground up across database, backend, API, and mobile layers.',
    role: 'Database design, Laravel backend and REST API development, and Flutter feature development.',
    contributions: [
      'Designed relational database structures for telemedicine workflows.',
      'Developed Laravel REST APIs and backend business logic across patient, doctor, appointment, consultation, prescription, payment, and notification workflows.',
      'Developed Flutter features and integrated them with Laravel APIs.',
      'Worked on video consultation workflows, external-service integration, and Cloudflare R2 media storage.',
      'Worked with Redis, Laravel Queues, Jobs, Scheduler, and Reverb / WebSockets.',
    ],
    overview: [
      'Flutter application and Laravel REST APIs',
      'Relational data and backend workflow logic',
      'Background processing and real-time communication',
      'External video consultation and media storage services',
    ],
    technicalNotes: [
      {
        title: 'Business-logic boundaries',
        confirmed: 'Covered across Laravel APIs and workflow logic as noted in the CV.',
        limitation:
          'Specific per-workflow Service, Repository, and DTO class boundaries are not detailed in the CV.',
      },
      {
        title: 'State consistency',
        confirmed:
          'The CV describes appointment and consultation workflows and backend business-logic development.',
        limitation:
          'Exact transaction, locking, and race-condition implementation details are not specified in the CV.',
      },
      {
        title: 'Background work & integrations',
        confirmed:
          'The CV reports work with Redis, Laravel Queues / Jobs / Scheduler, Reverb, Cloudflare R2, and ZEGOCLOUD.',
        limitation: 'Specific job-by-job retry and failure rules are not detailed in the CV.',
      },
    ],
    stack: [
      'Laravel',
      'PHP',
      'Flutter',
      'Dart',
      'MySQL',
      'Redis',
      'Laravel Queues',
      'Laravel Reverb',
      'Cloudflare R2',
      'ZEGOCLOUD',
    ],
    outcome:
      'Described as ongoing in the CV. The available material does not include measured performance results or a confirmed launch date.',
    repository: null,
    liveDemo: null,
    publicReferences: [],
    disclosure:
      'This is a CV-based contribution summary. Workflow illustrations are conceptual; patient data, private schemas, endpoints, and company code are excluded.',
  },
  {
    slug: 'transport-mobile-maintenance',
    title: 'Transport Booking Mobile Maintenance & Releases',
    shortTitle: 'Keeping booking apps moving.',
    type: 'professional',
    categories: ['mobile', 'integrations'],
    domain: 'Transport',
    status: 'Contribution',
    evidence: 'cv_reported',
    featured: true,
    visual: 'transport',
    summary:
      'Feature development, API integration, and release participation across existing Flutter booking applications.',
    context:
      'Established transport applications need ongoing feature work, integrations, and application updates. The CV describes contribution work across Famous Traveller International, Shwe Mandalar Express, and BNF Express within existing production codebases.',
    role: 'Flutter feature development, existing-codebase maintenance, API integration, and mobile release contributions.',
    contributions: [
      'Famous Traveller: analyzed an existing Flutter codebase, continued feature development, integrated REST APIs, and integrated OneSignal notifications.',
      'Shwe Mandalar: contributed to Flutter development, prepared and uploaded production releases, published versions to Google Play, and participated in Apple App Store release processes.',
      'BNF Express: added features, updated existing functionality, and prepared and released a new application version.',
    ],
    overview: [
      'Existing Flutter booking applications',
      'Backend REST API integration',
      'Application-specific feature and notification work',
      'Version updates and store release processes',
    ],
    technicalNotes: [
      {
        title: 'Working within existing codebases',
        confirmed:
          'Worked within existing Flutter codebases to add features, integrate APIs and notifications, and prepare updates as listed in the CV.',
        limitation:
          'Specific regression-prevention procedures and application-by-application state-management choices are not detailed in the CV.',
      },
      {
        title: 'Release responsibility',
        confirmed:
          'Shwe Mandalar work includes Google Play publishing and Apple App Store release participation. BNF work includes preparing and releasing an application version.',
        limitation:
          'Exact store-account ownership, signing responsibility, release versions, and dates are not specified in the CV.',
      },
    ],
    stack: ['Flutter', 'Dart', 'REST APIs', 'OneSignal'],
    outcome:
      'The CV reports feature updates and release contributions. Exact version numbers, release dates, and measured outcomes are not provided.',
    repository: null,
    liveDemo: null,
    publicReferences: [
      { label: 'Shwe Mandalar Express', url: 'https://shwemandalarexpress.com.mm/' },
      { label: 'Famous Traveller', url: 'https://famoustravellerinternational.com/' },
      { label: 'BNF Express', url: 'https://bnfexpress.com/' },
    ],
    disclosure:
      'Public product links provide domain context. They are not source repositories or evidence of sole authorship. Internal code and release credentials are excluded.',
  },
  {
    slug: 'hotel-api-integration',
    title: 'Hotel Booking API Integration',
    shortTitle: 'Connecting hotel services.',
    type: 'professional',
    categories: ['backend', 'integrations'],
    domain: 'Travel',
    status: 'Contribution',
    evidence: 'cv_reported',
    featured: true,
    visual: 'hotel',
    summary: 'TBO API request and response workflows for an existing hotel booking platform.',
    context:
      'Book Myanmar Hotels is an existing hotel booking platform. The CV describes contribution to international hotel-service integration through TBO APIs, including hotel-related data and booking workflows.',
    role: 'Laravel backend and third-party API integration contribution.',
    contributions: [
      'Worked within the existing hotel booking platform.',
      'Integrated international hotel services through TBO APIs.',
      'Handled API request and response workflows.',
      'Supported hotel data, booking, and external-system integration requirements.',
    ],
    overview: [
      'Existing Laravel hotel booking application',
      'External TBO API requests and responses',
      'Hotel-related data and booking integration',
    ],
    technicalNotes: [
      {
        title: 'Provider response mapping',
        confirmed:
          'The CV reports TBO API integration, request / response handling, and hotel data and booking integration.',
        limitation:
          'Specific fields, payload transformations, and provider-to-application mappings are not detailed in the CV.',
      },
      {
        title: 'Failure handling',
        confirmed: 'The CV reports TBO API integration and request / response workflow support.',
        limitation:
          'Specific timeout, retry, failure, and uncertain-booking handling details are not specified in the CV.',
      },
    ],
    stack: ['Laravel', 'PHP', 'REST APIs', 'MySQL', 'TBO APIs'],
    outcome:
      'Integration work is reported in the CV. Detailed delivery milestones and measured outcomes are not provided.',
    repository: null,
    liveDemo: null,
    publicReferences: [],
    disclosure:
      'This summary excludes supplier credentials, contracted rates, private payloads, and customer booking data.',
  },
  {
    slug: 'ecommerce-maintenance',
    title: 'E-commerce Feature Development & Maintenance',
    shortTitle: 'Extending an existing storefront.',
    type: 'professional',
    categories: ['backend', 'mobile', 'integrations'],
    domain: 'Commerce',
    status: 'Contribution',
    evidence: 'cv_reported',
    featured: false,
    visual: 'commerce',
    summary:
      'Cross-layer feature and maintenance contributions to the Padesar e-commerce platform.',
    context:
      'An existing production e-commerce platform requiring maintenance and feature enhancements across frontend, backend, and mobile application layers.',
    role: 'Laravel, Blade / jQuery, and Flutter contribution work.',
    contributions: [
      'Added features and maintained existing application functionality.',
      'Developed frontend functionality with Blade, jQuery, JavaScript, HTML, and CSS.',
      'Developed and maintained Laravel backend functionality.',
      'Participated in Flutter mobile feature development and OneSignal integration.',
    ],
    overview: [
      'Existing web frontend and Flutter mobile application',
      'Laravel backend and API workflows',
      'MySQL data and OneSignal notification integration',
    ],
    technicalNotes: [
      {
        title: 'Cross-layer maintenance',
        confirmed: 'The CV describes work across frontend, backend, APIs, and Flutter features.',
        limitation:
          'Specific checkout, payment, inventory, and concurrency implementations are not detailed in the CV.',
      },
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Blade', 'jQuery', 'JavaScript', 'Flutter', 'OneSignal'],
    outcome:
      'Feature and maintenance contributions are reported in the CV; measured commercial outcomes are not provided.',
    repository: null,
    liveDemo: null,
    publicReferences: [],
    disclosure:
      'Existing-system contribution summary. Internal source code, customer data, and company-specific business rules are excluded.',
  },
  {
    slug: 'booking-consistency-demo',
    title: 'Booking Consistency Lab',
    shortTitle: 'One seat. Two requests.',
    type: 'demo',
    categories: ['backend'],
    domain: 'Engineering lab',
    status: 'Planned',
    evidence: 'proposed_not_built',
    featured: false,
    visual: 'lab',
    summary:
      'A planned public demo exploring concurrent booking requests and duplicate submissions with synthetic data.',
    context:
      'A proposed standalone learning project to make booking consistency behavior reproducible. It has not been built or published and does not represent a production implementation.',
    role: 'Proposed personal demo — implementation has not started.',
    contributions: [
      'Planned: validate booking requests using synthetic seat inventory.',
      'Planned: explore transactions and row locking for seat confirmation.',
      'Planned: handle duplicate submissions using an idempotency key.',
      'Planned: explore notification dispatch after a successful commit.',
    ],
    overview: [
      'Synthetic booking requests',
      'Proposed Laravel workflow and MySQL transaction',
      'A single confirmed booking and post-commit notification',
    ],
    technicalNotes: [
      {
        title: 'Proposed transaction boundary',
        confirmed:
          'Plan: keep the availability check and confirmation in a short transaction with row locking.',
        limitation:
          'This is a proposed approach, not a completed implementation. Requests for the same seat would serialize.',
      },
      {
        title: 'Proposed duplicate handling',
        confirmed: 'Plan: use a database uniqueness constraint for idempotency keys.',
        limitation:
          'Key reuse with changed payloads and concurrent retries still need an explicit design and implementation.',
      },
    ],
    stack: ['Laravel (planned)', 'MySQL (planned)', 'Queues (planned)'],
    outcome:
      'Not built. Planned verification: concurrent requests cannot confirm the same seat; repeated submissions return the same booking; rolled-back writes do not dispatch confirmation jobs.',
    repository: null,
    liveDemo: null,
    publicReferences: [],
    disclosure:
      'Planned personal project using synthetic data and independently written code. No repository or working demo is currently available.',
  },
]
