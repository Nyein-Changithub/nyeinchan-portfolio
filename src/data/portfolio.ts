import type { Project } from '../types/portfolio'

declare const __PUBLIC_CV_URL__: string | null

export const profile = {
  name: 'Nyein Chan Aung',
  portraitUrl: '/profile/portrait.png' as string | null,
  role: 'Full-Stack & Mobile Engineer',
  focus: 'Laravel · Flutter · REST APIs · MySQL · Redis',
  availability: 'Open to full-time onsite opportunities',
  location: 'Yangon, Myanmar',
  email: 'nyeinchanos400@gmail.com',
  phone: '+959 257 412 865',
  phoneUri: 'tel:+959257412865',
  github: 'https://github.com/Nyein-Changithub',
  linkedin: 'https://www.linkedin.com/in/nyein-chan-aung-4ba726250/',
  // Build-time detection; no link is shown until a public-safe PDF exists.
  cvUrl: typeof __PUBLIC_CV_URL__ === 'undefined' ? null : __PUBLIC_CV_URL__,
}

export const contributionDisclaimer =
  'This case study describes my contribution at a high level. Company names, source code, private endpoints, customer data, internal screenshots, and release credentials are excluded.'

export const projectLabels = {
  professional: 'Professional Contribution',
  independent: 'Independent Portfolio Project',
  planned: 'Planned Technical Experiment',
} as const

export const proofPoints = [
  { title: 'Laravel APIs', basis: 'Professional work' },
  { title: 'Server Setup', basis: 'Linux / Ubuntu' },
  { title: 'MySQL Data Models', basis: 'Professional work' },
  { title: 'REST Integrations', basis: 'Professional work' },
  { title: 'Production Maintenance', basis: 'Existing applications' },
  { title: 'Flutter Releases', basis: 'Google Play / App Store' },
]

export const engineeringEvidence = [
  {
    title: 'Backend APIs & business logic',
    summary: 'API endpoints, access control, and business workflows',
    detail:
      'Laravel REST APIs, authentication, authorization, request validation, and role / permission management.',
  },
  {
    title: 'Relational data & transactions',
    summary: 'MySQL schemas, relationships, and transactional updates',
    detail:
      'MySQL database design, relational modeling, and database transactions. Project-specific locking rules are not disclosed.',
  },
  {
    title: 'Queues & real-time communication',
    summary: 'Background jobs, scheduled tasks, and live updates',
    detail: 'Redis, Laravel queues, jobs, scheduler, Reverb, and WebSocket-based workflows.',
  },
  {
    title: 'Third-party integrations',
    summary: 'External APIs, notifications, video, and media storage',
    detail:
      'External hotel APIs, OneSignal push notifications, ZEGOCLOUD audio / video integration, Cloudflare image uploads, and R2 object storage.',
  },
  {
    title: 'Server setup & deployment',
    summary: 'Linux environments, application setup, and deployment',
    detail:
      'Linux / Ubuntu, DigitalOcean Droplets, application environment configuration, basic server deployment, and object storage integration.',
  },
  {
    title: 'Flutter apps & store releases',
    summary: 'Mobile features, API integration, and release contributions',
    detail:
      'Flutter features and API integration, Google Play publishing, and participation in Apple App Store releases.',
  },
  {
    title: 'Production maintenance',
    summary: 'Web interfaces, admin dashboards, and application fixes',
    detail:
      'Feature updates and fixes across customer-facing web interfaces, responsive mobile web layouts, admin dashboards, and Flutter apps in existing booking and commerce systems.',
  },
  {
    title: 'Git & delivery workflows',
    summary: 'Version control, team collaboration, and CI/CD configuration',
    detail:
      'Git-based collaboration using GitHub, Bitbucket, and company-owned Git servers (Gitea), CI/CD pipeline configuration, application version updates, and release preparation.',
  },
]

// Working principles express an approach, not unverified production outcomes.
export const workingPrinciples = [
  {
    title: 'Understand the workflow',
    detail: 'Clarify states and data relationships before implementation.',
  },
  {
    title: 'Protect the boundaries',
    detail: 'Keep input validation and access decisions at the API boundary.',
  },
  {
    title: 'Make failures clear',
    detail: 'Treat integration errors and recovery paths as part of the workflow.',
  },
]

export const deliveryScope = [
  { title: 'Model the data', detail: 'MySQL schemas and relational workflows.' },
  { title: 'Build & integrate', detail: 'Laravel APIs, business logic, and external services.' },
  { title: 'Connect the app', detail: 'Flutter features and backend API integration.' },
  { title: 'Deploy & release', detail: 'Server setup, application updates, and mobile releases.' },
]

export const techStack = [
  {
    icon: 'backend',
    number: '01',
    title: 'Backend & APIs',
    description: 'Laravel application logic and integrations.',
    skills: [
      'PHP / Laravel',
      'REST APIs / Authentication / Validation',
      'Service layer / Repository / DTOs',
      'Transactions / Roles & permissions',
      'Queues / Jobs / Scheduler / Reverb',
      'Third-party APIs / Postman',
      'KBZ / AYA payment gateway integration',
    ],
  },
  {
    icon: 'cloud',
    number: '02',
    title: 'Database & Server',
    description: 'Data modeling, server setup, and deployment.',
    skills: [
      'MySQL / Relational database design',
      'Redis / Caching',
      'Linux / Ubuntu / Environment setup',
      'DigitalOcean Droplets / Basic deployment',
      'Cloudflare R2 / Object storage',
      'Cloudflare Image Upload',
      'Cloudflare Workers',
      'Git / GitHub / Bitbucket',
      'Gitea / Company-owned Git server',
      'CI/CD configuration',
    ],
  },
  {
    icon: 'mobile',
    number: '03',
    title: 'Mobile & Web',
    description: 'Flutter development, store releases, and web maintenance.',
    skills: [
      'Flutter / Dart / GetX / Provider',
      'Firebase Auth / FCM / Push notifications',
      'OneSignal Push Notifications',
      'ZEGOCLOUD Audio / Video',
      'Google Play publishing / App Store participation',
      'Blade / jQuery / Bootstrap',
      'JavaScript / HTML / CSS',
      'Responsive web views / Admin dashboards',
      'Vue.js / TypeScript',
    ],
  },
]

export const experience = [
  {
    period: 'Apr 2025 — Present',
    title: 'Backend & Mobile Application Developer',
    organization: 'Yangon, Myanmar · Professional contributions',
    detail:
      'Database, backend, integration, and mobile delivery across new and existing business applications.',
    contributions: [
      'Designed relational MySQL data models and developed Laravel REST APIs, authentication, authorization, and business logic.',
      'Contributed Flutter features and API integrations to healthcare, transport booking, and commerce workflows.',
      'Maintained customer-facing web interfaces, responsive mobile layouts, and admin dashboards across transport, hotel booking, and e-commerce applications.',
      'Worked with Redis, queues, jobs, scheduling, notifications, and third-party service integrations.',
      'Contributed to hotel inventory and booking API integration, and an ongoing AI-assisted sales workflow with a development team.',
      'Supported Linux server setup, application deployment, Google Play publishing, and Apple App Store release processes.',
    ],
    current: true,
  },
  {
    period: 'Earlier experience',
    title: 'Finance & Banking',
    organization: 'Business operations',
    detail:
      'Financial workflows and structured operations before transitioning into software development.',
    contributions: [
      'Experience with credit administration, financial workflows, and data accuracy.',
      'Business process knowledge that informs application workflows and relational data design.',
    ],
    current: false,
  },
]

// Payment integration skills supplied directly by the owner; no private project details.
export const toolkit = [
  'PHP / Laravel',
  'Dart',
  'Flutter',
  'MySQL',
  'JavaScript',
  'HTML',
  'CSS',
  'jQuery',
  'Bootstrap',
  'Laravel Blade',
  'Tailwind CSS',
  'REST APIs',
  'API authentication & authorization',
  'Request validation',
  'Roles & permissions',
  'Service layer / Repository / DTOs',
  'Database transactions',
  'Relational data modeling',
  'Redis',
  'Laravel Queues / Jobs / Scheduler',
  'Laravel Reverb / WebSockets',
  'Third-party API integration',
  'KBZ Payment Gateway',
  'AYA Payment Gateway',
  'GetX / Provider',
  'Firebase Authentication',
  'Google Sign-In',
  'FCM / Push notifications',
  'OneSignal Push Notifications',
  'ZEGOCLOUD Audio / Video',
  'Supabase',
  'Git / GitHub',
  'Bitbucket',
  'Gitea / Company-owned Git server',
  'Postman / REST API testing',
  'Linux / Ubuntu',
  'CI/CD configuration',
  'DigitalOcean Droplets',
  'Environment setup / Basic deployment',
  'Cloudflare R2',
  'Cloudflare Image Upload',
  'Cloudflare Workers',
  'Google Play releases',
  'App Store release participation',
  'Vue.js / TypeScript',
]

// Add only owner-confirmed academic credentials. No course or degree is inferred.
export interface EducationEntry {
  qualification: string
  institution: string
  period: string
  status: 'Completed' | 'In progress'
  skills?: string
}
export const education: EducationEntry[] = [
  {
    qualification: 'Professional Web Developer Course',
    institution: 'Fairway Technology',
    period: 'March–June 2023',
    status: 'Completed',
    skills: 'HTML, CSS, JavaScript, Bootstrap, jQuery, MySQL, PHP, Laravel',
  },
  {
    qualification: 'Bachelor of Arts (Myanmar)',
    institution: 'Magway University',
    period: '2019',
    status: 'Completed',
  },
]

export const about = {
  introduction: 'Backend foundations. Connected applications.',
  description:
    'I work across Laravel backends, relational databases, third-party integrations, and Flutter applications. My experience includes developing new features, extending existing production systems, and supporting deployment and mobile releases.',
  background:
    'Before software development, I worked in finance and banking. That background shapes how I approach business workflows and data accuracy.',
  strengths: [
    {
      title: 'Backend & data',
      detail: 'Laravel REST APIs, authentication, business logic, and MySQL models.',
    },
    {
      title: 'Infrastructure & integrations',
      detail: 'Redis, background jobs, external APIs, server setup, and deployment.',
    },
    {
      title: 'Mobile & releases',
      detail: 'Flutter features, Google Play publishing, and App Store release participation.',
    },
  ],
}

// Publish only evidence-backed work. Unbuilt experiments have no public entry.
export const projects: Project[] = [
  {
    slug: 'telemedicine-workflows',
    title: 'Real-Time Healthcare & Consultation Platform',
    shortTitle: 'Connecting care, from API to app.',
    type: 'professional',
    published: true,
    categories: ['backend', 'mobile', 'integrations'],
    domain: 'Healthcare',
    status: 'Ongoing in CV',
    evidence: 'cv_reported',
    featured: true,
    visual: 'health',
    summary:
      'Laravel APIs, Flutter features, real-time consultation updates, and queued background workflows for healthcare.',
    context:
      'Appointment and consultation workflows need connected patient, doctor, prescription, payment, and notification data. Mobile features also need consultation status updates, video communication, and document uploads. My contribution covered relational data design, Laravel APIs, integrations, and Flutter features.',
    role: 'Database design, Laravel APIs, backend workflows, and Flutter features.',
    cardHighlights: [
      'Designed relational healthcare data models.',
      'Developed Laravel APIs and appointment workflows.',
      'Integrated queues, real-time updates, and storage.',
    ],
    contributions: [
      'Designed relational database structures for telemedicine workflows.',
      'Developed Laravel REST APIs and backend business logic across patient, doctor, appointment, consultation, prescription, payment, and notification workflows.',
      'Developed Flutter features and integrated them with Laravel APIs.',
      'Worked on video consultation workflows, external-service integration, and Cloudflare R2 media storage.',
      'Worked with Redis, Laravel Queues, Jobs, Scheduler, and Reverb / WebSockets.',
    ],
    overview: [
      'Flutter application and Laravel REST APIs',
      'MySQL data, Redis queues, and Reverb / WebSocket communication',
      'Background processing and real-time communication',
      'External video consultation and media storage services',
    ],
    flow: {
      caption:
        'Anonymized conceptual flow of the contribution. Supporting capabilities are grouped separately; this is not the private production topology or an exact request sequence.',
      steps: [
        { title: 'Flutter app', detail: 'Appointment and consultation interactions.' },
        { title: 'Laravel APIs', detail: 'Access checks and healthcare workflow logic.' },
        { title: 'MySQL', detail: 'Related patient, doctor, appointment, and prescription data.' },
      ],
      supporting: [
        {
          title: 'Redis queues & scheduler',
          detail: 'Background notifications, media tasks, and scheduled reminders.',
        },
        { title: 'Laravel Reverb', detail: 'Real-time consultation status updates.' },
        {
          title: 'ZEGOCLOUD & Cloudflare R2',
          detail: 'Video consultation integration and document/media storage.',
        },
      ],
    },
    technicalNotes: [
      {
        title: 'Relational data and API workflows',
        confirmed:
          'Designed relational healthcare data models and developed Laravel REST APIs for appointment and consultation workflows.',
        rationale:
          'Relational models express connected business records, while API access checks keep authorization at the application boundary.',
        limitation:
          'Private schemas, endpoint contracts, and exact transaction or locking rules are excluded.',
      },
      {
        title: 'Why background jobs and Redis?',
        confirmed:
          'Used Redis-backed Laravel queues and scheduled tasks for notifications, media processing, and reminders.',
        rationale:
          'Queues allow background work to run separately from an interactive request. Scheduling supports work that needs to run later or at recurring times.',
        limitation:
          'No measured latency improvement is claimed. Worker topology, retry policies, and job payloads are not disclosed.',
      },
      {
        title: 'Real-time updates and external services',
        confirmed:
          'Worked with Laravel Reverb for live updates, ZEGOCLOUD for video consultations, and Cloudflare R2 for media storage.',
        rationale:
          'Status updates, video sessions, and stored documents serve different workflow needs and can be explained as separate capabilities.',
        limitation:
          'This describes integration contributions, not ownership of the external services or all architecture decisions.',
      },
    ],
    stack: [
      'Laravel',
      'PHP',
      'REST APIs',
      'MySQL',
      'Redis',
      'Flutter',
      'Dart',
      'Laravel Queues',
      'Laravel Reverb',
      'Cloudflare R2',
      'ZEGOCLOUD',
    ],
    outcome:
      'Contributions support connected appointment and consultation workflows across APIs and Flutter, including live updates, video, media storage, and background tasks. The work remains ongoing; no launch date or measured performance result is claimed.',
    repository: null,
    liveDemo: null,
    disclosure: contributionDisclaimer,
  },
  {
    slug: 'transport-mobile-maintenance',
    title: 'Intercity Booking & Mobile Release Workflows',
    shortTitle: 'Keeping booking apps moving.',
    type: 'professional',
    published: true,
    categories: ['backend', 'frontend', 'mobile', 'integrations'],
    domain: 'Transport',
    status: 'Contribution',
    evidence: 'cv_reported',
    featured: true,
    visual: 'transport',
    summary:
      'Web and admin dashboard maintenance, responsive mobile views, API integration, and Flutter release contributions across existing booking applications.',
    context:
      'Established transport applications need ongoing feature work, integrations, and application updates. My work involved feature development and maintenance within existing production codebases.',
    role: 'Web frontend and admin dashboard maintenance, Flutter features, REST API integration, and mobile releases.',
    cardHighlights: [
      'Updated booking web interfaces, mobile layouts, and admin dashboards.',
      'Integrated REST APIs and OneSignal notifications.',
      'Contributed to mobile updates and store releases.',
    ],
    contributions: [
      'Analyzed an existing Flutter codebase, continued feature development, integrated REST APIs, and integrated push notifications.',
      'Contributed to Flutter development, prepared and uploaded production releases, published versions to Google Play, and participated in Apple App Store release processes.',
      'Added features, updated existing functionality, and prepared and released a new application version.',
      'Contributed to backend and application features across existing transport booking systems.',
      'Maintained customer-facing web interfaces, responsive mobile web views, and admin dashboards within existing transport booking systems.',
    ],
    overview: [
      'Existing Flutter booking applications',
      'Customer-facing web interfaces, responsive layouts, and admin dashboards',
      'Backend REST API integration',
      'Application-specific feature and notification work',
      'Version updates and store release processes',
    ],
    flow: {
      caption:
        'Anonymized conceptual booking flow. Release preparation is a separate delivery workflow; this is not a production infrastructure diagram.',
      steps: [
        {
          title: 'Web & Flutter interfaces',
          detail: 'Customer booking views and mobile app features.',
        },
        {
          title: 'Laravel APIs',
          detail: 'Existing booking workflows and application integration.',
        },
        { title: 'MySQL', detail: 'Relational booking data used by the existing applications.' },
      ],
      supporting: [
        { title: 'OneSignal', detail: 'Booking confirmations and trip-alert notifications.' },
        {
          title: 'Admin dashboards',
          detail: 'Maintenance of existing operational web interfaces.',
        },
        {
          title: 'Mobile release workflow',
          detail:
            'OS/SDK compliance updates, version preparation, Google Play publishing, and App Store release contributions.',
        },
      ],
    },
    technicalNotes: [
      {
        title: 'Extend existing booking workflows',
        confirmed:
          'Maintained existing Flutter applications, customer-facing web views, admin dashboards, and backend integration workflows.',
        rationale:
          'Working within an existing application requires understanding its current business flow before extending features and connected interfaces.',
        limitation:
          'No high-concurrency throughput, seat-locking strategy, or ownership of the full booking product is claimed.',
      },
      {
        title: 'Booking communication',
        confirmed:
          'Integrated REST APIs and OneSignal notification workflows for booking confirmations and trip alerts.',
        rationale:
          'In-app booking data and push notifications address different interaction needs: opening a workflow and receiving an update.',
        limitation: 'Private payloads, notification routing, and delivery guarantees are excluded.',
      },
      {
        title: 'Prepare mobile releases',
        confirmed:
          'Worked on OS/SDK compliance, application version updates, Google Play publishing, and Apple App Store release contributions.',
        rationale:
          'Maintaining an app includes keeping it compatible with platform requirements and preparing updates for distribution.',
        limitation:
          'Store credentials, signing material, internal release processes, and exact release versions are excluded.',
      },
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Flutter', 'Dart', 'REST APIs', 'OneSignal'],
    outcome:
      'Delivered feature and maintenance contributions across existing booking interfaces and mobile apps, notification integrations, and production mobile updates. No release-frequency, booking-volume, or performance metrics are claimed.',
    repository: null,
    liveDemo: null,
    disclosure: contributionDisclaimer,
  },
  {
    slug: 'hotel-api-integration',
    title: 'Hotel Inventory & Booking API Integration',
    shortTitle: 'Connecting hotel services.',
    type: 'professional',
    published: true,
    categories: ['backend', 'frontend', 'integrations'],
    domain: 'Travel',
    status: 'Contribution',
    evidence: 'cv_reported',
    featured: false,
    visual: 'hotel',
    summary:
      'Hotel API integration alongside web interface, responsive layout, and admin dashboard maintenance in an existing booking platform.',
    context:
      'An existing production hotel booking platform. The CV describes contribution to international hotel-service integration through external hotel APIs, including hotel-related data and booking workflows.',
    role: 'Laravel backend, third-party API integration, web frontend, and admin dashboard maintenance.',
    cardHighlights: [
      'Integrated external hotel-service APIs.',
      'Handled API request and response workflows.',
      'Maintained booking web views and admin dashboards.',
    ],
    contributions: [
      'Worked within the existing hotel booking platform.',
      'Integrated international hotel services through external hotel APIs.',
      'Handled API request and response workflows.',
      'Supported hotel data, booking, and external-system integration requirements.',
      'Updated customer-facing hotel booking web views, responsive mobile layouts, and admin dashboard interfaces within the existing application.',
    ],
    overview: [
      'Existing Laravel hotel booking application',
      'External API requests and responses',
      'Hotel-related data and booking integration',
      'Booking web views, responsive layouts, and admin dashboards',
    ],
    technicalNotes: [
      {
        title: 'Provider response mapping',
        confirmed:
          'The CV reports external API integration, request / response handling, and hotel data and booking integration.',
        limitation:
          'Specific fields, payload transformations, and provider-to-application mappings are not detailed in the CV.',
      },
      {
        title: 'Failure handling',
        confirmed:
          'The CV reports external API integration and request / response workflow support.',
        limitation:
          'Specific timeout, retry, failure, and uncertain-booking handling details are not specified in the CV.',
      },
    ],
    stack: ['Laravel', 'PHP', 'REST APIs', 'MySQL', 'Third-party APIs'],
    outcome:
      'Integration work is reported in the CV. Detailed delivery milestones and measured outcomes are not provided.',
    repository: null,
    liveDemo: null,
    disclosure: contributionDisclaimer,
  },
  {
    slug: 'ecommerce-maintenance',
    title: 'E-commerce Platform Maintenance',
    shortTitle: 'Extending an existing storefront.',
    type: 'professional',
    published: true,
    categories: ['backend', 'frontend', 'mobile', 'integrations'],
    domain: 'Commerce',
    status: 'Contribution',
    evidence: 'cv_reported',
    featured: false,
    visual: 'commerce',
    summary:
      'Cross-layer feature and maintenance contributions to the existing e-commerce platform.',
    context:
      'An existing production e-commerce platform requiring maintenance and feature enhancements across frontend, backend, and mobile application layers.',
    role: 'Laravel, Blade / jQuery storefront and admin dashboard maintenance, responsive layouts, and Flutter contributions.',
    cardHighlights: [
      'Maintained Laravel backend functionality.',
      'Updated storefront views, mobile layouts, and admin dashboards.',
      'Contributed to Flutter features and notifications.',
    ],
    contributions: [
      'Added features and maintained existing application functionality.',
      'Developed frontend functionality with Blade, jQuery, JavaScript, HTML, and CSS.',
      'Maintained responsive storefront layouts and admin dashboard interfaces in the existing e-commerce application.',
      'Developed and maintained Laravel backend functionality.',
      'Participated in Flutter mobile feature development and push notification integration.',
    ],
    overview: [
      'Existing web frontend and Flutter mobile application',
      'Laravel backend and API workflows',
      'MySQL data and push notification integration',
    ],
    technicalNotes: [
      {
        title: 'Cross-layer maintenance',
        confirmed: 'The CV describes work across frontend, backend, APIs, and Flutter features.',
        limitation:
          'Specific checkout, payment, inventory, and concurrency implementations are not detailed in the CV.',
      },
    ],
    stack: [
      'Laravel',
      'PHP',
      'MySQL',
      'Blade',
      'jQuery',
      'JavaScript',
      'Flutter',
      'Push notifications',
    ],
    outcome:
      'Feature and maintenance contributions are reported in the CV; measured commercial outcomes are not provided.',
    repository: null,
    liveDemo: null,
    disclosure: contributionDisclaimer,
  },
  {
    slug: 'ai-sales-agent',
    title: 'AI-Assisted Sales & Booking Integration',
    shortTitle: 'Connecting sales and booking systems.',
    type: 'professional',
    published: true,
    categories: ['backend', 'integrations'],
    domain: 'Sales & transport',
    status: 'Ongoing in CV',
    evidence: 'cv_reported',
    featured: true,
    visual: 'integration',
    summary:
      'Ongoing team-based integration of an AI sales workflow with existing booking APIs and webhooks, using Python and Laravel.',
    context:
      'An AI-assisted sales workflow needs to connect booking enquiries with an existing transport system. The contribution focuses on understanding legacy workflows and integrating backend APIs and webhook handlers without describing the private system architecture.',
    role: 'Backend API and webhook integration contributor in an ongoing team project, assigned as after-hours freelance work.',
    cardHighlights: [
      'Analyze legacy booking integration requirements.',
      'Contribute Laravel APIs and webhook handlers.',
      'Collaborate on a Python / LLM-agent integration.',
    ],
    contributions: [
      'Collaborate with an engineering team on AI-assisted sales integration for an existing booking ecosystem.',
      'Analyze legacy architecture and booking-query workflows to identify backend integration requirements.',
      'Contribute to Laravel API endpoints, webhook handlers, and booking-query integration tasks.',
      'Participate in technical planning and implementation discussions with teammates.',
    ],
    overview: [
      'AI-assisted sales enquiries and a Python agent integration',
      'Laravel API and webhook integration boundaries',
      'Existing booking-system query workflows',
    ],
    flow: {
      caption:
        'Conceptual integration scope for ongoing work, not a completed or publicly deployed agent. Arrows show the intended relationship between capabilities, not private endpoints or an exact execution sequence.',
      steps: [
        {
          title: 'Sales enquiry',
          detail: 'A customer question related to an existing booking workflow.',
        },
        {
          title: 'Python / agent integration',
          detail: 'Team-based AI-assisted sales integration work.',
        },
        {
          title: 'Laravel API boundary',
          detail: 'Backend endpoints and booking-query integration.',
        },
        { title: 'Existing booking system', detail: 'Legacy workflows used by the integration.' },
      ],
      supporting: [
        {
          title: 'Webhook handlers',
          detail:
            'Part of the ongoing backend integration scope; private event contracts are excluded.',
        },
        {
          title: 'Team contribution',
          detail: 'After-hours freelance collaboration, not sole product or model ownership.',
        },
      ],
    },
    technicalNotes: [
      {
        title: 'Integrate at the API boundary',
        confirmed:
          'Analyze legacy workflows and contribute backend API endpoints and webhook handlers for automated booking queries.',
        rationale:
          'An API boundary lets an integration interact with application workflows without exposing the private system directly in this case study.',
        limitation:
          'Exact contracts, authentication details, provider choices, and production rollout are not disclosed or claimed.',
      },
      {
        title: 'Separate agent scope from backend contribution',
        confirmed:
          'Collaborate on an integration project whose technologies include Python, Laravel, REST APIs, webhooks, and LLM/agent integration.',
        rationale:
          'Describing the agent integration separately from API work makes the team responsibility and backend contribution easier to assess.',
        limitation:
          'No sole ownership of the Python agent, AI model development, deployed automation, or measured sales outcome is claimed.',
      },
    ],
    stack: ['Python', 'Laravel', 'PHP', 'REST APIs', 'Webhooks', 'LLM / Agent integration'],
    outcome:
      'Ongoing team integration work covering legacy workflow analysis, API endpoints, and webhook integration. A completed launch, automated-booking success rate, and measured sales results are not claimed.',
    repository: null,
    liveDemo: null,
    disclosure: contributionDisclaimer,
  },
  {
    slug: 'payment-gateway-package',
    title: 'PHP / Laravel Payment Gateway Package',
    shortTitle: 'Reusable payment integration.',
    type: 'independent',
    independentKind: 'Independent Library / Package',
    published: true,
    categories: ['backend', 'integrations'],
    domain: 'Payment tooling',
    status: 'Published',
    evidence: 'repository_demonstrated',
    featured: false,
    visual: 'integration',
    summary:
      'A reusable PHP payment client with Laravel integration, hosted checkout requests, response handling, and signed webhook verification.',
    context:
      'Payment integration needs clear request handling and verified callbacks while leaving order data and fulfillment rules in the consuming application.',
    role: 'Developer of this independent PHP / Laravel integration package.',
    cardHighlights: [
      'Implemented payment requests and response decoding.',
      'Added timestamped HMAC webhook verification.',
      'Included mocked contract tests and compatibility workflow configuration.',
    ],
    contributions: [
      'Implemented configuration, token requests, payment initiation, transaction queries, and response decoding.',
      'Added webhook verification using HMAC signatures, timestamp checks, and merchant validation.',
      'Provided an optional Laravel service provider, setup documentation, and offline contract tests.',
    ],
    overview: [
      'Consuming PHP / Laravel application',
      'Payment gateway client and response decoder',
      'Hosted checkout and signed webhook verification',
    ],
    technicalNotes: [
      {
        title: 'Keep fulfillment outside the package',
        confirmed:
          'The gateway client handles integration requests; the consuming application owns orders, customers, and fulfillment rules.',
        rationale:
          'A narrow package boundary keeps domain workflows separate from gateway transport.',
        limitation:
          'No merchant credentials, customer data, or completed real-money transaction is demonstrated here.',
      },
      {
        title: 'Verification and test scope',
        confirmed:
          'Public source includes HMAC verification, mocked HTTP contract tests, and a PHP/Laravel compatibility workflow.',
        limitation:
          'Source was reviewed; the package tests and CI matrix were not executed as part of this portfolio update. Workflow configuration is not a guarantee that every target passes.',
      },
    ],
    stack: ['PHP', 'Laravel', 'Guzzle', 'HMAC', 'GitHub Actions'],
    outcome:
      'Published source and package documentation are available for reviewing the integration API and test cases. No merchant adoption, payment volume, or production certification is claimed.',
    repository: 'https://github.com/Nyein-Changithub/kbz-payment-gateway',
    liveDemo: null,
    resource: {
      label: 'View package',
      url: 'https://packagist.org/packages/nca/kbz-payment-gateway',
      note: 'Package registry and installation documentation; this is not an interactive checkout demo.',
    },
    disclosure:
      'Independent integration package. No company project source, merchant credentials, private endpoints, or customer data are included in this case study.',
  },
  {
    slug: 'employee-self-assessment',
    title: 'Employee Self-Assessment Application',
    shortTitle: 'Structured assessment workflows.',
    type: 'independent',
    independentKind: 'Independent Application',
    published: true,
    categories: ['backend', 'frontend'],
    domain: 'Business applications',
    status: 'Published',
    evidence: 'repository_demonstrated',
    featured: false,
    visual: 'lab',
    summary:
      'A Laravel assessment application with bilingual forms, configurable questions, permission-controlled admin pages, and exports.',
    context:
      'An assessment workflow needs configurable questions, consistent submission handling, and administrative access that matches each role.',
    role: 'Developer of this independent Laravel business application.',
    cardHighlights: [
      'Built bilingual assessment forms and admin interfaces.',
      'Applied permission checks to management and export routes.',
      'Included submission, localization, and RBAC feature tests.',
    ],
    contributions: [
      'Implemented assessment periods, dynamic questions, department/position lookups, and bilingual form views.',
      'Used database transactions for assessment submission and handled duplicate submissions.',
      'Added permission-protected admin routes, role management, and Excel/CSV/PDF export paths.',
      'Included feature tests for assessment workflows, localization, and role-based access.',
    ],
    overview: [
      'Employee assessment form',
      'Laravel validation and transactional submission',
      'Assessment records and answers',
      'Permission-controlled dashboard and exports',
    ],
    technicalNotes: [
      {
        title: 'Submission boundaries',
        confirmed:
          'The submission controller validates form data and saves assessment records inside a database transaction.',
        rationale:
          'Grouping related writes prevents a partial assessment record when an operation fails.',
        limitation:
          'This is not evidence of high-concurrency load testing or a production throughput target.',
      },
      {
        title: 'Access control and tests',
        confirmed:
          'Routes use authentication and permission middleware. Public feature tests exercise submission behavior and RBAC restrictions.',
        limitation:
          'The public demo is a session-only fixture preview, not access to the database-backed admin application. Employee records and real admin credentials are excluded.',
      },
    ],
    stack: [
      'Laravel',
      'PHP',
      'Blade',
      'Tailwind CSS',
      'Alpine.js',
      'MySQL',
      'PostgreSQL',
      'PHPUnit',
    ],
    outcome:
      'Public source demonstrates forms, transactional submissions, admin permissions, and exports. A separate sample-only sandbox demonstrates form submission and review without granting real admin access.',
    repository: 'https://github.com/Nyein-Changithub/employee-self-assessment',
    liveDemo: null,
    resource: {
      label: 'Try sample demo',
      url: 'https://employee-self-assessment-psi.vercel.app/demo/login',
      note: 'Separate portfolio sandbox: fictional assessment data and browser-session submissions. Full admin workflows remain outside public demo access.',
    },
    demoAccess: {
      email: 'demo@example.com',
      password: 'PortfolioDemo2026!',
      note: 'Public sample credentials. Try the form, review the result, and reset your sample. Use fictional answers only; this does not sign in to the real admin application.',
    },
    disclosure:
      'Independent application, confirmed by the owner. This case study excludes employee records, internal screenshots, access credentials, and company identities.',
  },
  {
    slug: 'flutter-engineering-guide',
    title: 'Flutter Engineering Guide',
    shortTitle: 'Engineering practices, documented.',
    type: 'independent',
    independentKind: 'Engineering Writing',
    published: true,
    categories: ['frontend'],
    domain: 'Technical writing',
    status: 'Published',
    evidence: 'repository_demonstrated',
    featured: false,
    visual: 'lab',
    summary:
      'An engineering guide with Markdown source and an interactive HTML reader covering Flutter structure, state management, quality, and delivery.',
    context:
      'Engineering guidance needs to be readable by different roles and easy to navigate without presenting every suggested practice as shipped project experience.',
    role: 'Author and maintainer of this independent engineering guide and its generated reader.',
    cardHighlights: [
      'Organized Flutter practices into practical guidance.',
      'Provided searchable HTML and Markdown versions.',
      'Included state-management examples and review checklists.',
    ],
    contributions: [
      'Structured guidance on project organization, state management, networking, error handling, testing, and delivery.',
      'Included GetX, Provider, Riverpod, and Bloc examples for comparing approaches.',
      'Maintained Markdown source and a Python generator for the interactive HTML reader.',
    ],
    overview: [
      'Markdown engineering guide',
      'Python HTML generator',
      'Browser reader with search, filters, and checklists',
    ],
    technicalNotes: [
      {
        title: 'One source, multiple reading formats',
        confirmed:
          'The repository contains Markdown guidance, a Python generator, and generated HTML with role filters and searchable content.',
        rationale: 'Generating the reader from a source document helps keep the formats aligned.',
        limitation:
          'This is engineering writing and a web reader, not a runnable Flutter application or proof that every discussed tool was used in production.',
      },
    ],
    stack: ['Flutter guidance', 'Dart examples', 'Markdown', 'Python', 'HTML', 'JavaScript'],
    outcome:
      'A public engineering reference is available as source and a hosted reader. No team adoption metrics, certification, or production use of every described pattern is claimed.',
    repository: 'https://github.com/Nyein-Changithub/flutter-dev-guidelines',
    liveDemo: null,
    resource: {
      label: 'Read guide',
      url: 'https://flutter-dev-guidelines.vercel.app',
      note: 'Opens the published engineering guide, not a Flutter app demo.',
    },
    disclosure:
      'Independent engineering writing. Examples and recommendations describe approaches rather than additional production experience.',
  },
  {
    slug: 'qr-vcard',
    title: 'QR vCard Contact Application',
    shortTitle: 'From QR scan to saved contact.',
    type: 'independent',
    independentKind: 'Independent Application',
    published: true,
    categories: ['backend', 'frontend', 'integrations'],
    domain: 'Contact tools',
    status: 'Published',
    evidence: 'repository_demonstrated',
    featured: false,
    visual: 'lab',
    summary:
      'A PHP and Supabase application for editable contact cards, QR customization, and downloadable vCard contact files.',
    context:
      'A printed QR code needs a stable contact link while the underlying contact details remain editable. Contact export also needs a format that devices can import.',
    role: 'Developer of this independent PHP contact-card application.',
    cardHighlights: [
      'Implemented contact pages and vCard generation.',
      'Added QR customization and downloadable QR assets.',
      'Connected PHP routes to Supabase data and storage.',
    ],
    contributions: [
      'Implemented contact-card routes, vCard 3.0 output, and QR design views.',
      'Connected PHP handlers to Supabase REST data and storage helpers.',
      'Added sign-in-protected management routes and CSRF checks for administrative changes.',
      'Implemented contact information and image handling without exposing private records in this portfolio.',
    ],
    overview: [
      'QR code contains a contact-card URL',
      'PHP route renders the selected card',
      'Supabase data and storage supply card content',
      'vCard output lets a visitor import contact details',
    ],
    technicalNotes: [
      {
        title: 'Stable link and contact export',
        confirmed:
          'The public source includes slug-based card routes, vCard generation, and customizable QR views.',
        rationale:
          'Keeping the contact data behind a URL allows edits without changing a printed QR code, provided the card slug stays unchanged.',
        limitation:
          'Device-specific contact import behavior was not tested during this portfolio update.',
      },
      {
        title: 'Management boundary',
        confirmed:
          'Management routes require sign-in and POST routes perform CSRF checks. Supabase access is handled by server-side helpers.',
        limitation:
          'No security audit or automated test coverage is claimed. Hosted contact records and credentials are not reproduced.',
      },
    ],
    stack: ['PHP', 'Supabase', 'JavaScript', 'CSS', 'vCard', 'Vercel'],
    outcome:
      'Public source demonstrates editable contact cards, QR customization, and vCard export. A separate read-only sandbox provides a fictional contact card, working QR designer, and sample vCard download.',
    repository: 'https://github.com/Nyein-Changithub/qr-vcard',
    liveDemo: null,
    resource: {
      label: 'Try sample demo',
      url: 'https://qr-vcard-cyan.vercel.app/demo/login',
      note: 'Separate read-only sample workspace. Card preview, QR customization, and vCard export use a fictional contact without loading company or staff records.',
    },
    demoAccess: {
      password: 'PortfolioDemo2026!',
      note: 'Password only; no email is required. Public sample access opens the card, QR designer, and vCard download. Real workspace admin access and data changes are excluded.',
    },
    disclosure:
      'Independent application, confirmed by the owner. Company identities, staff records, private images, and credentials are excluded from this case study.',
  },
  {
    slug: 'developer-portfolio',
    independentKind: 'Independent Frontend Project',
    title: 'Vue.js Developer Portfolio',
    shortTitle: 'Vue.js interfaces in practice.',
    type: 'independent',
    published: true,
    categories: ['frontend'],
    domain: 'Web development',
    status: 'Published',
    evidence: 'repository_demonstrated',
    featured: false,
    visual: 'lab',
    summary:
      'The Vue 3 and TypeScript application you are browsing, built with reusable components and responsive layouts.',
    context:
      'An independent frontend portfolio for presenting professional contributions without disclosing company or client information.',
    role: 'Developer of this portfolio frontend.',
    cardHighlights: [
      'Built reusable Vue 3 and TypeScript components.',
      'Implemented routes and shareable project filters.',
      'Added Vitest content and page-render checks.',
    ],
    contributions: [
      'Implemented Vue components for navigation, project cards, filtering, CV access, and contact composition.',
      'Used Vue Router for project pages and shareable category filters.',
      'Added Vitest checks for project data, page rendering, links, and confidentiality boundaries.',
      'Used Tailwind CSS and responsive styles with keyboard focus and reduced-motion support.',
    ],
    overview: [
      'Vue 3 components and TypeScript content contracts',
      'Vue Router pages and URL-based filtering',
      'Static Vite build with locally bundled fonts',
    ],
    technicalNotes: [
      {
        title: 'Frontend evidence',
        confirmed:
          'Vue components, router configuration, and project filters are implemented in this repository.',
        limitation:
          'This demonstrates independent frontend work. It does not establish Vue.js production experience in a company project.',
      },
      {
        title: 'Verification',
        confirmed: 'Vitest checks cover content, filters, routes, and rendered page behavior.',
        limitation:
          'Render tests do not replace browser accessibility and responsive checks. No automated production backend testing experience is claimed.',
      },
    ],
    stack: ['Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite', 'Vitest'],
    outcome:
      'Implemented as this public portfolio. No performance, business-impact, or client-delivery metrics are claimed.',
    repository: 'https://github.com/Nyein-Changithub/nyeinchan-portfolio',
    liveDemo: null,
    disclosure:
      'Independent frontend work. Professional contribution summaries are anonymized and kept separate from this project.',
  },
]

// This boundary is shared by lists, direct case-study routes, and next-project links.
export const publicProjects = projects.filter(
  (project) => project.published && project.type !== 'planned',
)
