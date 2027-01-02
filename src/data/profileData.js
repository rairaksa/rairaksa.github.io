export const profileData = {
  name: 'Rai Raksa Muhamad',
  shortName: 'Rai Raksa M',
  role: 'Backend Software Engineer (Go | AWS | Distributed Systems)',
  location: 'Bandung, Indonesia • Open to Relocation: New Zealand (Auckland preferred, all NZ regions), Japan & Germany',
  visaNote: 'Open to NZ Accredited Employers (Tier 1 Green List), Japan Engineer Visa & Germany EU Blue Card',
  avatar: './assets/img/rai.jpg',
  resumeUrl: './file/Rai_Raksa_Backend_Engineer_CV.pdf?v=20270102',
  coverLetterUrl: './file/Rai_Raksa_Backend_Engineer_Cover_Letter.pdf?v=20270102',
  bio: [
    "Software Engineer with 4+ years as a Backend Engineer (Golang) and 9+ years in software engineering, building idiomatic Go backend services on AWS (SNS, SQS, S3), PostgreSQL, MySQL, and Redis. Based in Bandung, Indonesia (BSc in Informatics Engineering, Widyatama University) and open to relocating to New Zealand (Auckland preferred, open to all NZ regions, Tier 1 Green List pathway), Japan (Engineer visa sponsorship), or Germany (EU Blue Card sponsorship).",
    'Proven track record in payment integrations, event-driven transaction processing, and automated financial reconciliation across e-commerce, fintech/crowdfunding, and aviation operations—including building Evermos’s Settlement Reconciliation Service from scratch to cut manual finance reconciliation from a full day to under 1 hour. A pragmatic engineer who prefers clean, lightweight Go architectures over heavy frameworks, backed by full-stack experience in TypeScript, ReactJS, Next.js, and Laravel alongside AI-assisted development tools (Claude Code, Antigravity).',
  ],
  stats: [
    { value: '4+', description: 'Years as Backend Engineer (Golang)' },
    { value: '9+', description: 'Years in Software Engineering' },
    { value: '15+', description: 'Projects completed' },
    { value: '5', description: 'Companies worked' },
  ],
  socials: [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/rairaksa',
      icon: 'linkedin',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/rairaksa',
      icon: 'github',
    },
  ],
  contacts: [
    {
      name: 'Email',
      url: 'mailto:rairaksa7@gmail.com',
      icon: 'email',
      external: false,
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/raydeon',
      icon: 'instagram',
      external: true,
    },
  ],
};

export const skillsData = [
  {
    category: 'Primary (Production)',
    data: [
      { name: 'Golang (Idiomatic)' },
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
      { name: 'Redis' },
      { name: 'AWS SNS' },
      { name: 'AWS SQS' },
      { name: 'AWS S3' },
      { name: 'RESTful APIs' },
      { name: 'GraphQL' },
      { name: 'Grafana (Logging & Alerting)' },
      { name: 'Linux CLI' },
      { name: 'Git' },
    ],
  },
  {
    category: 'Integrations & Payments',
    data: [
      { name: 'Midtrans' },
      { name: 'Xendit' },
      { name: 'Bank APIs' },
      { name: 'Biteship' },
      { name: 'Settlement Reconciliation' },
      { name: 'Cron-Based Mutation Polling' },
      { name: 'Event-Driven Workflows' },
    ],
  },
  {
    category: 'Secondary / Supporting',
    data: [
      { name: 'TypeScript' },
      { name: 'ReactJS' },
      { name: 'Next.js' },
      { name: 'PHP / Laravel' },
      { name: 'CodeIgniter' },
      { name: 'Yii' },
      { name: 'TailwindCSS' },
      { name: 'n8n' },
      { name: 'AI-Assisted Development (Claude Code, Antigravity)' },
    ],
  },
];

export const experiencesData = [
  {
    name: 'PT Setiap Hari Dipakai (Evermos)',
    data: [
      {
        year: 'Nov 2022 - Nov 2026',
        position: 'Backend Engineer',
        description:
          'Built idiomatic Go backend services across automated financial reconciliation (built from scratch, cutting manual reconciliation from a full day to under 1 hour), NuBi → UFT off-app order ingestion and async AWS SNS/SQS invoice processing (eliminating >1-minute timeouts and OOM restarts on 70K-row batches), payment integrations (Midtrans & direct bank API transfers via AWS SNS/SQS & Redis), and GraphQL product discovery. Monitored services with Grafana alerting to Google Chat and delivered Next.js reconciliation dashboard views using AI-assisted tooling.',
      },
    ],
  },
  {
    name: 'PT Hasil Sukses Indonesia (Halosis)',
    data: [
      {
        year: '2022',
        position: 'Web Development Team Lead',
        description:
          "Promoted from Fullstack PHP Developer to serve as the direct engineering liaison with the CEO and CIO—guiding the web development team to deliver features, maintain production reliability, and meet release goals across Halosis's multi-tenant e-commerce platform (halosis.co.id).",
      },
      {
        year: '2020 - 2022',
        position: 'Fullstack PHP Developer',
        description:
          'Developed and maintained Halosis Central (halosis.co.id), a multi-tenant e-commerce platform for mid-to-upper-tier businesses with unified product, order, checkout, and shipping flows and subdomain/custom-domain routing (brand.halosis.co.id / brand.com). Built a self-service merchant onboarding flow eliminating manual admin/CS provisioning, modernised storefront theming by migrating from Bootstrap to TailwindCSS on the existing Laravel Blade stack for faster UI/UX customisation, and integrated Xendit payments and Biteship multi-courier shipping—plus supporting work on Halo Retail (Laravel, Yii, MySQL).',
      },
    ],
  },
  {
    name: 'PT Bandarudara Internasional Jawa Barat',
    data: [
      {
        year: '2020',
        position: 'Manager of ICT Area Management',
        description:
          'Spearheaded airport ICT operations, mission-critical system reliability, and cross-functional infrastructure governance at Kertajati International Airport.',
      },
      {
        year: '2017 - 2020',
        position: 'System Development',
        description:
          'Architected and delivered core airport enterprise platforms—including the Operational Dashboard, E-Procurement, and Security Access Control systems.',
      },
    ],
  },
  {
    name: 'Pusat Teknologi Instrumentasi dan Otomasi ITB',
    data: [
      {
        year: '2014 - 2016',
        position: 'IT Staff',
        description:
          'Administered research center IT infrastructure and developed web platforms for academic quality assurance and institutional accreditation.',
      },
    ],
  },
  {
    name: 'PT Jalawave Cakrawala',
    data: [
      {
        year: '2012 - 2013',
        position: 'Wireless Engineer',
        description:
          'Deployed, optimized, and maintained enterprise wireless networks and high-availability connectivity infrastructure.',
      },
    ],
  },
];

export const educationData = [
  {
    name: 'Widyatama University — Bandung',
    data: [
      {
        year: '2013 - 2017',
        position: 'Bachelor of Science (BSc) in Informatics Engineering (S.T.)',
        description:
          'Focused on software engineering, algorithms, relational database design, and distributed systems architecture.',
      },
    ],
  },
];

export const portfolioHighlightsData = [
  {
    name: 'Settlement Reconciliation Service',
    year: 'Nov 2022 - Nov 2026',
    type: 'company',
    context: 'Evermos',
    description:
      'Built from scratch in Go to reconcile internal orders with payment gateway settlements—cutting manual finance reconciliation time from a full day to under 1 hour.',
    points: [
      'Multi-source ingestion: settlement data is scraped daily from gateway dashboards, pulled over API, or crawled from settlement emails via n8n workflows, archived in AWS S3, and ingested with idempotent upserts.',
      'Automatic matching: settlement records are linked to orders by internal order code and external reference number with statuses: Open, Settled, Orphan, and Need Review.',
      'Finance review & settlement validation: supports finance review for Need Review items, sums reconciled amounts per settlement ID, and validates totals against bank mutations for accounting sync.',
      'Dashboard: built frontend views of the reconciliation dashboard in Next.js using AI-assisted development (Claude Code, Antigravity) when needed.',
    ],
    technologies: ['Golang', 'Next.js', 'n8n', 'AWS S3', 'REST API', 'Web Scraping'],
  },
  {
    name: 'NuBi → UFT Integration & Async Invoice Pipeline',
    year: 'Nov 2022 - Nov 2026',
    type: 'company',
    context: 'Evermos',
    description:
      'Go + PostgreSQL service ingesting off-app business spreadsheets (up to 70K rows/file) and syncing normalised order data into UFT, redesigned onto an async AWS SNS/SQS worker pipeline to eliminate >1-minute HTTP timeouts and OOM restarts.',
    points: [
      'Schema normalisation & decoupling: classifies uploaded spreadsheets by filename, validates mandatory financial fields required by UFT while isolating flexible initiative-specific metadata in NuBi PostgreSQL, and syncs validated orders via upload or background workers.',
      'Async invoice state machine: replaced blocking synchronous bulk invoice creation with an event-driven AWS SNS/SQS worker pipeline (Pending → Creating → Draft), eliminating >1-minute timeouts and OOM service restarts on up to 70K-row batches.',
      'Finance visibility: surfaced already-crawled bank mutations directly inside the UFT dashboard so finance verifies manual bank transfers by invoice amount and date without logging into bank portals.',
    ],
    technologies: ['Golang', 'PostgreSQL', 'AWS SNS', 'AWS SQS', 'REST API'],
  },
  {
    name: 'Payment Service',
    year: 'Nov 2022 - Nov 2026',
    type: 'company',
    context: 'Evermos',
    description:
      'Integrated Midtrans and direct bank API transfers for order checkouts, publishing reliable order-paid events over AWS SNS/SQS with Redis support.',
    points: [
      'Midtrans integration: added a new payment method through the Midtrans payment gateway, reusing the existing callback flow.',
      'Direct bank transfer: built a payment method connecting directly to bank APIs without a gateway to reduce fees, using a configurable cron job to poll bank mutations and match orders by unique order code.',
      'Event-driven order updates: published validated order-paid notifications reliably over AWS SNS/SQS to the Order Service with Redis caching/locking support.',
    ],
    technologies: ['Golang', 'Midtrans', 'Bank API', 'Cron Jobs', 'AWS SNS', 'AWS SQS', 'Redis'],
  },
  {
    name: 'Product Discovery Service',
    year: 'Nov 2022 - Nov 2026',
    type: 'company',
    context: 'Evermos',
    description:
      'Maintained Go + GraphQL product-search endpoints backed by Elasticsearch and implemented keyword typo/search correction, helping users reach relevant catalog results from misspelled queries instead of hitting zero-result dead ends.',
    technologies: ['Golang', 'GraphQL'],
  },
];

export const portfolioCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'company', label: 'Company / Enterprise' },
  { id: 'independent', label: 'Freelance & Independent' },
];

export const portfolioProjectsData = [
  {
    name: 'Maintenance Management System (MMS)',
    year: '2026',
    type: 'independent',
    context: 'Freelance • PT Peroksida Indonesia Pratama',
    description:
      'Industrial maintenance management platform covering preventive & corrective work orders, equipment BOM & runtime tracking, multi-step approval workflows, purchase requisitions, SLA analytics, and role-based access control.',
    technologies: ['Laravel', 'ReactJS', 'TypeScript', 'TailwindCSS', 'MySQL'],
  },
  {
    name: 'Joinan Securities Crowdfunding',
    year: '2022 - 2023',
    type: 'independent',
    context: 'Freelance • Joinan',
    description:
      'Modular backend API and back-office microservices for a securities crowdfunding investment platform, handling investor onboarding, KYC verification, issuer campaign management, transaction processing, and automated reporting.',
    technologies: ['Laravel', 'MySQL', 'Redis', 'AWS S3', 'REST API'],
  },
  {
    name: 'Snapinn Property Agent',
    year: '2021',
    type: 'independent',
    context: 'Freelance Project',
    thumbnail: 'assets/portfolio/2021-snapinn.jpg',
    description:
      'A modern property listing platform connecting real estate agents with prospective buyers.',
    technologies: ['Laravel', 'TailwindCSS', 'MySQL'],
  },
  {
    name: 'Halo Retail',
    year: '2021',
    type: 'company',
    context: 'Halosis',
    thumbnail: 'assets/portfolio/2021-retail.jpg',
    description:
      'Back-office content and inventory management platform for online retail storefronts.',
    technologies: ['Yii', 'TailwindCSS', 'MySQL'],
  },
  {
    name: 'Halosis Central',
    year: '2021',
    type: 'company',
    context: 'Halosis',
    thumbnail: 'assets/portfolio/2021-central.jpg',
    description:
      'Multi-tenant e-commerce platform (halosis.co.id) for mid-to-upper-tier businesses featuring self-service merchant storefront onboarding (replacing manual admin/CS provisioning), customizable themes modernised from Bootstrap to TailwindCSS on Laravel Blade, unified product/order/checkout/shipping flows, subdomain/custom-domain routing, Xendit payments, and Biteship multi-courier logistics.',
    technologies: ['Laravel', 'TailwindCSS', 'Bootstrap', 'MySQL'],
  },
  {
    name: 'Akansah Wedding Invitation',
    year: '2020',
    type: 'independent',
    context: 'Freelance Project',
    thumbnail: 'assets/portfolio/2020-akansah.jpg',
    description:
      'Interactive digital wedding invitation and RSVP management platform.',
    technologies: ['Laravel', 'TailwindCSS', 'Bootstrap', 'MySQL'],
  },
  {
    name: 'Airport Operational Dashboard',
    year: '2020',
    type: 'company',
    context: 'PT BIJB (Kertajati Airport)',
    thumbnail: 'assets/portfolio/2020-aod.jpg',
    description:
      'Executive real-time dashboard monitoring flight operations and daily metrics at Kertajati International Airport.',
    technologies: ['CodeIgniter', 'Bootstrap', 'MySQL'],
  },
  {
    name: 'BIJB E-Procurement',
    year: '2019',
    type: 'company',
    context: 'PT BIJB (Kertajati Airport)',
    thumbnail: 'assets/portfolio/2019-eproc.jpg',
    description:
      'End-to-end digital procurement portal for vendor registration, tendering, and contract workflows.',
    technologies: ['CodeIgniter', 'Bootstrap', 'MySQL'],
  },
  {
    name: 'Access Control System',
    year: '2018',
    type: 'company',
    context: 'PT BIJB (Kertajati Airport)',
    thumbnail: 'assets/portfolio/2018-acs.jpg',
    description:
      'Security clearance and airport pass issuance platform for restricted operational zones.',
    technologies: ['CodeIgniter', 'Bootstrap', 'MySQL'],
  },
  {
    name: 'BIJB Information System',
    year: '2017',
    type: 'company',
    context: 'PT BIJB (Kertajati Airport)',
    thumbnail: 'assets/portfolio/2017-bis.jpg',
    description:
      'Integrated enterprise resource system streamlining internal corporate workflows and approvals.',
    technologies: ['CodeIgniter', 'Bootstrap', 'MySQL'],
  },
  {
    name: 'Educational Quality Assurance',
    year: '2016',
    type: 'company',
    context: 'Pusat Teknologi Instrumentasi & Otomasi ITB',
    thumbnail: 'assets/portfolio/2016-eqa.jpg',
    description:
      'Academic accreditation tracking and continuous quality assurance monitoring platform.',
    technologies: ['CodeIgniter', 'Bootstrap', 'MySQL'],
  },
];
