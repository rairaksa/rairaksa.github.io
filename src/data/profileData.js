export const profileData = {
  name: 'Rai Raksa Muhamad',
  shortName: 'Rai Raksa M',
  role: 'Backend Software Engineer (Go | AWS | Distributed Systems)',
  location: 'Bandung, Indonesia • Open to Relocation: New Zealand (Auckland preferred, all NZ regions), Japan & Germany',
  visaNote: 'Open to NZ Accredited Employers (Tier 1 Green List), Japan Engineer Visa & Germany EU Blue Card',
  avatar: './assets/img/rai.jpg',
  resumeUrl: './file/Rai_Raksa_Backend_Engineer_CV.pdf?v=20270103',
  coverLetterUrl: './file/Rai_Raksa_Backend_Engineer_Cover_Letter.pdf?v=20270103',
  bio: [
    "I've spent 9+ years in software engineering, including 4+ years as a Backend Engineer (Golang) writing Go services on AWS (SNS, SQS, S3), PostgreSQL, MySQL, and Redis. I prefer plain, readable Go over heavy abstractions because production bugs are hard enough to trace without fighting a framework. Based in Bandung, Indonesia with a BSc in Informatics Engineering from Widyatama University, I'm open to relocating to New Zealand (Auckland preferred, open to all NZ regions via the Tier 1 Green List pathway), Japan (Engineer visa sponsorship), or Germany (EU Blue Card sponsorship).",
    "Most of my recent work sits where money moves between systems: payment gateways, bank mutation polling, async worker queues, and settlement checks. At Evermos, finance used to spend a full workday matching gateway payouts by hand; I built the Go settlement service mostly from scratch and cut that routine to under an hour. I don't stay strictly in the backend, either. When a product needs UI or PHP work, I jump into TypeScript, ReactJS, Next.js, or Laravel, using Claude Code and Antigravity for scaffolding and refactoring.",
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
          "Built Go backend services for payments, order ingestion, product search, and financial reconciliation. The biggest lift was building the Settlement Reconciliation Service mostly from scratch, cutting finance's daily manual check from a full workday to under an hour. I also handled the NuBi to UFT integration for 70K-row off-app spreadsheets and rewrote blocking invoice generation into an async AWS SNS/SQS pipeline to stop >1-minute HTTP timeouts and OOM restarts. Alongside Midtrans, direct bank API polling (AWS SNS/SQS, Redis), and Elasticsearch typo correction on GraphQL product search, I wired Grafana error alerts into Google Chat and built Next.js dashboard views when frontend bandwidth was tight.",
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
          'Stepped up from Fullstack PHP Developer to work directly with the CEO and CIO on product scope and release priorities, running day-to-day delivery for the web team maintaining halosis.co.id.',
      },
      {
        year: '2020 - 2022',
        position: 'Fullstack PHP Developer',
        description:
          'Worked primarily on Halosis Central (halosis.co.id), a multi-tenant e-commerce builder for mid-to-upper-tier businesses supporting shared product, order, checkout, and shipping flows plus subdomain or custom-domain routing (brand.halosis.co.id and brand.com), with supporting work on Halo Retail in Laravel, Yii, and MySQL. Built self-service merchant onboarding so store owners could register storefronts on their own instead of waiting on internal admin or CS staff. When new UI/UX storefront designs became painful to build on Bootstrap, we kept Laravel Blade and swapped Bootstrap out for TailwindCSS to make custom theming much faster; I also integrated Xendit payments and Biteship multi-courier shipping.',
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
          'Managed airport ICT operations and daily infrastructure reliability at Kertajati International Airport, coordinating across internal teams to keep operational systems running.',
      },
      {
        year: '2017 - 2020',
        position: 'System Development',
        description:
          'Built internal airport web applications at Kertajati International Airport, including the Operational Dashboard, E-Procurement portal, and Security Access Control system.',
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
          'Maintained research centre IT infrastructure and built web applications for academic quality assurance and accreditation tracking.',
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
          'Installed and maintained enterprise wireless networks and client connectivity.',
      },
    ],
  },
];

export const educationData = [
  {
    name: 'Widyatama University, Bandung',
    data: [
      {
        year: '2013 - 2017',
        position: 'Bachelor of Science (BSc) in Informatics Engineering (S.T.)',
        description:
          'Studied software engineering, algorithms, relational databases, and distributed systems.',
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
      'Before this Go service existed, finance spent an entire workday checking gateway settlements against internal orders by hand. Building it mostly from scratch brought that down to under an hour.',
    points: [
      'Multi-source ingestion: daily jobs scrape gateway dashboards, pull partner APIs, and parse settlement emails via n8n workflows, archiving raw files in AWS S3 before running idempotent upserts.',
      'Order matching: links settlement rows to internal orders by order code and external reference, tagging each item as Open, Settled, Orphan, or Need Review.',
      'Bank validation: lets finance resolve Need Review discrepancies, sums reconciled totals per settlement ID, and checks those figures against bank mutations prior to accounting sync.',
      'Dashboard: wrote frontend views in Next.js (with Claude Code and Antigravity) whenever the UI team lacked capacity.',
    ],
    technologies: ['Golang', 'Next.js', 'n8n', 'AWS S3', 'REST API', 'Web Scraping'],
  },
  {
    name: 'NuBi to UFT Integration & Async Invoice Pipeline',
    year: 'Nov 2022 - Nov 2026',
    type: 'company',
    context: 'Evermos',
    description:
      'Go and PostgreSQL service that ingests off-app business spreadsheets (up to 70K rows per file) and syncs validated orders into UFT. Large uploads used to stall past 1-minute HTTP timeouts and trigger OOM restarts until I moved invoice creation to an async AWS SNS/SQS worker pipeline.',
    points: [
      'Schema decoupling: classifies uploaded spreadsheets by filename, checks mandatory UFT financial fields while keeping flexible initiative metadata in NuBi PostgreSQL, and syncs clean orders on upload or in background workers.',
      'Async state machine: replaced blocking bulk invoice requests with an AWS SNS/SQS worker flow moving through Pending, Creating, and Draft states, eliminating >1-minute timeouts and OOM crashes on 70K-row batches.',
      'Bank mutation view: surfaced already-crawled bank mutations directly inside UFT so finance can verify manual transfers by amount and date without logging into bank portals.',
    ],
    technologies: ['Golang', 'PostgreSQL', 'AWS SNS', 'AWS SQS', 'REST API'],
  },
  {
    name: 'Payment Service',
    year: 'Nov 2022 - Nov 2026',
    type: 'company',
    context: 'Evermos',
    description:
      'Added Midtrans and direct bank API transfers to checkout, publishing confirmed order-paid events over AWS SNS/SQS with Redis locking.',
    points: [
      'Midtrans: wired a new payment option through the existing callback pipeline.',
      'Direct bank transfer: connected directly to bank APIs without a gateway to cut transaction fees, using a configurable cron job to poll bank mutations and match payments by unique order code.',
      'Order events: published validated order-paid messages to the Order Service over AWS SNS/SQS backed by Redis.',
    ],
    technologies: ['Golang', 'Midtrans', 'Bank API', 'Cron Jobs', 'AWS SNS', 'AWS SQS', 'Redis'],
  },
  {
    name: 'Product Discovery Service',
    year: 'Nov 2022 - Nov 2026',
    type: 'company',
    context: 'Evermos',
    description:
      'Maintained Go and GraphQL product-search endpoints backed by Elasticsearch. Misspelled searches used to return empty catalog pages, so I added keyword typo correction to surface relevant products instead.',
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
      'Industrial maintenance web app built for factory operations, covering preventive and corrective work orders, equipment BOM and runtime logs, multi-step approvals, purchase requisitions, SLA reports, and role-based access.',
    technologies: ['Laravel', 'ReactJS', 'TypeScript', 'TailwindCSS', 'MySQL'],
  },
  {
    name: 'Joinan Securities Crowdfunding',
    year: '2022 - 2023',
    type: 'independent',
    context: 'Freelance • Joinan',
    description:
      'Backend APIs and back-office services for a securities crowdfunding platform: investor onboarding, KYC checks, issuer campaign workflows, transaction processing, and scheduled reporting.',
    technologies: ['Laravel', 'MySQL', 'Redis', 'AWS S3', 'REST API'],
  },
  {
    name: 'Snapinn Property Agent',
    year: '2021',
    type: 'independent',
    context: 'Freelance Project',
    thumbnail: 'assets/portfolio/2021-snapinn.jpg',
    description:
      'Property listing web app built for real estate agents to publish inventory and connect with buyers.',
    technologies: ['Laravel', 'TailwindCSS', 'MySQL'],
  },
  {
    name: 'Halo Retail',
    year: '2021',
    type: 'company',
    context: 'Halosis',
    thumbnail: 'assets/portfolio/2021-retail.jpg',
    description:
      'Back-office content and inventory admin panel supporting Halosis online retail storefronts.',
    technologies: ['Yii', 'TailwindCSS', 'MySQL'],
  },
  {
    name: 'Halosis Central',
    year: '2021',
    type: 'company',
    context: 'Halosis',
    thumbnail: 'assets/portfolio/2021-central.jpg',
    description:
      'Multi-tenant e-commerce builder (halosis.co.id) for mid-to-upper-tier businesses with shared product, order, checkout, and shipping flows plus subdomain or custom-domain routing. Built self-service merchant onboarding to replace manual admin/CS setup, swapped Bootstrap for TailwindCSS inside Laravel Blade for custom themes, and integrated Xendit payments and Biteship shipping.',
    technologies: ['Laravel', 'TailwindCSS', 'Bootstrap', 'MySQL'],
  },
  {
    name: 'Akansah Wedding Invitation',
    year: '2020',
    type: 'independent',
    context: 'Freelance Project',
    thumbnail: 'assets/portfolio/2020-akansah.jpg',
    description:
      'Digital wedding invitation builder with guest RSVP tracking and customizable themes.',
    technologies: ['Laravel', 'TailwindCSS', 'Bootstrap', 'MySQL'],
  },
  {
    name: 'Airport Operational Dashboard',
    year: '2020',
    type: 'company',
    context: 'PT BIJB (Kertajati Airport)',
    thumbnail: 'assets/portfolio/2020-aod.jpg',
    description:
      'Executive operations dashboard tracking daily flight activity and airport metrics at Kertajati International Airport.',
    technologies: ['CodeIgniter', 'Bootstrap', 'MySQL'],
  },
  {
    name: 'BIJB E-Procurement',
    year: '2019',
    type: 'company',
    context: 'PT BIJB (Kertajati Airport)',
    thumbnail: 'assets/portfolio/2019-eproc.jpg',
    description:
      'Web portal for vendor registration, tender submissions, and procurement contract tracking.',
    technologies: ['CodeIgniter', 'Bootstrap', 'MySQL'],
  },
  {
    name: 'Access Control System',
    year: '2018',
    type: 'company',
    context: 'PT BIJB (Kertajati Airport)',
    thumbnail: 'assets/portfolio/2018-acs.jpg',
    description:
      'Airport security clearance and pass issuance app for restricted operational zones.',
    technologies: ['CodeIgniter', 'Bootstrap', 'MySQL'],
  },
  {
    name: 'BIJB Information System',
    year: '2017',
    type: 'company',
    context: 'PT BIJB (Kertajati Airport)',
    thumbnail: 'assets/portfolio/2017-bis.jpg',
    description:
      'Internal company web system handling corporate workflows and multi-level approvals.',
    technologies: ['CodeIgniter', 'Bootstrap', 'MySQL'],
  },
  {
    name: 'Educational Quality Assurance',
    year: '2016',
    type: 'company',
    context: 'Pusat Teknologi Instrumentasi & Otomasi ITB',
    thumbnail: 'assets/portfolio/2016-eqa.jpg',
    description:
      'Web application built at ITB for academic accreditation records and quality assurance reviews.',
    technologies: ['CodeIgniter', 'Bootstrap', 'MySQL'],
  },
];
