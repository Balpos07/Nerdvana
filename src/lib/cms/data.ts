import {
  Project,
  ServiceDivision,
  PackageItem,
  CuriousProblem,
  ProcessStep,
  FAQCategoryItem,
  SiteSettings,
  Post,
} from "./types";

export const siteSettings: SiteSettings = {
  agencyName: "nerdvana",
  parentBrand: "nerdvana",
  tagline: "Technology. Creativity. Growth.",
  heroHeadline: "Build better. Grow faster. Stand out.",
  coreBrandStatement:
    "Nerdvana is a global technology and creative agency crafting bold brands, digital experiences and powerful technology solutions through clarity, innovation and timeless craft. We help ambitious businesses build better, move faster and show the world who they are.",
  offices: [
    {
      name: "LAGOS",
      label: "LAGOS, NG",
      timezone: "Africa/Lagos",
      address: "14B Admiralty Way, Lekki Phase 1, Lagos, Nigeria",
      phone: "+234 (1) 880-9214",
      whatsapp: "+23418809214",
    },
  ],
  socials: [
    { name: "LinkedIn", url: "https://linkedin.com/company/nerdvana-global" },
    { name: "Instagram", url: "https://instagram.com/nerdvana.global" },
    { name: "X", url: "https://x.com/nerdvana_hq" },
    { name: "Facebook", url: "https://facebook.com/nerdvanaglobal" },
    { name: "TikTok", url: "https://tiktok.com/@nerdvanahq" },
    { name: "YouTube", url: "https://youtube.com/@nerdvanaglobal" },
  ],
  stats: {
    experienceYears: 10,
    projectsDelivered: 140,
    clientSatisfaction: "99.4%",
    uptimeSLA: "99.99%",
  },
};

export const whatNerdvanaDoes = {
  headline: "Technology + Creativity + Growth",
  descriptor:
    "We bring technical depth, creative execution and commercial growth together under one roof so your business moves faster without communication friction.",
  stages: [
    {
      label: "Imagine",
      description: "Market diagnosis, product ideation and creative narrative.",
    },
    {
      label: "Build",
      description:
        "Full-stack software engineering, scalable cloud and brand systems.",
    },
    {
      label: "Launch",
      description:
        "Production deployments, digital flagships and market rollouts.",
    },
    {
      label: "Automate",
      description:
        "AI workflows, CI/CD pipelines and infrastructure optimization.",
    },
    {
      label: "Market",
      description:
        "Strategic campaigns, SEO, paid performance and audience acquisition.",
    },
    {
      label: "Scale",
      description:
        "Conversion rate optimization, high-availability reliability and growth engines.",
    },
  ],
};

export const serviceDivisions: ServiceDivision[] = [
  {
    name: "Nerdvana Technologies",
    slug: "technologies",
    tagline: "Technology that moves businesses forward.",
    description:
      "Enterprise-grade software engineering, cloud architecture, platform resilience, and intelligent automation built to scale without compromise.",
    services: [
      {
        title: "Cloud & Infrastructure",
        description:
          "We design, migrate, and optimize secure cloud systems on AWS, Azure, and Google Cloud—helping you cut costs and scale without downtime.",
        capabilities: [
          "Custom Multi-Cloud Setup (AWS, GCP, Azure)",
          "Cloud Cost Reduction & Spend Management (FinOps)",
          "Zero-Downtime Cloud Migration",
          "Fast, Scalable App Architecture (Serverless & Microservices)",
        ],
        deliverables: [
          "Automated Cloud Setup Scripts (Terraform)",
          "Cloud Security & Compliance Roadmap",
          "Automated Backup & Disaster Recovery System",
        ],
      },
      {
        title: "DevOps & Platform Engineering",
        description:
          "We automate your software testing and deployment pipelines so your engineering team can ship updates faster, safer, and without manual bottlenecks.",
        capabilities: [
          "Automated Code Deployment Pipelines (CI/CD & GitOps)",
          "Scalable App Hosting & Management (Kubernetes & Docker)",
          "On-Demand Testing Environments for Developers",
          "Automated Security & Quality Checks",
        ],
        deliverables: [
          "End-to-End Automated Deployment Setup",
          "Configured Cloud Server Clusters",
          "Step-by-Step Release & Engineering Playbook",
        ],
      },
      {
        title: "Software Engineering",
        description:
          "We build fast, custom web applications, SaaS platforms, and backend APIs designed to handle heavy traffic and complex business workflows.",
        capabilities: [
          "Modern Web Applications (Next.js, TypeScript, Python, React)",
          "High-Speed Backend Systems (Node.js, Python & Go)",
          "Custom APIs & Third-Party Integrations (GraphQL & REST)",
          "Scalable Multi-Tenant SaaS Platforms",
        ],
        deliverables: [
          "Clean, Production-Ready Codebase (GitHub)",
          "Automated Quality & Bug Testing Suite",
          "Interactive API Documentation",
        ],
      },
      {
        title: "AI & Automation",
        description:
          "We build custom AI tools, internal assistants, and automated workflows that connect to your company data to save hours of manual work.",
        capabilities: [
          "Custom AI Knowledge Bases & Chatbots (LLM & RAG)",
          "Automated AI Workflows for Operations",
          "Automated Data Extraction & Document Processing",
          "Fast, Secure AI Model Deployment",
        ],
        deliverables: [
          "Live Company AI Assistant & Search Pipeline",
          "Automated Business Workflow Integrations",
          "Safe AI Usage & Data Privacy Guidelines",
        ],
      },
      {
        title: "Reliability & Security",
        description:
          "We keep your platform online 24/7 and lock down your applications, cloud environments, and underlying infrastructure against cyber threats—preparing your business for enterprise security standards.",
        capabilities: [
          "Application Security (AppSec): Code vulnerability audits, API protection, and penetration testing",
          "Cloud & Infrastructure Security: Zero-trust access controls, network hardening, and data encryption",
          "24/7 Uptime & Performance Monitoring: Real-time system health tracking and instant outage alerts (Datadog, OpenTelemetry, Dynatrace, New Relic, Prometheus & Grafana)",
          "Attack Defense & Compliance Readiness: DDoS protection and audit preparation (SOC2 & ISO27001)",
        ],
        deliverables: [
          "Full-Stack Security Audit & Hardening Report",
          "Live System Health & Uptime Dashboard",
          "Step-by-Step Incident Response Playbook",
        ],
      },
      {
        title: "Enterprise Systems & Analytics",
        description:
          "We connect your CRM, ERP, and payment systems—and build real-time reconciliation and executive dashboards—so leadership gets full operational control and live visibility.",
        capabilities: [
          "CRM & ERP Implementation and Customization (HubSpot, Salesforce, Zoho)",
          "Automated Financial & Payment Reconciliation Dashboards",
          "Executive Business Intelligence & Live Reporting (Power BI, Looker, Metabase)",
          "Cross-Platform Workflow & Billing Integrations (n8n, Make, Custom APIs)",
        ],
        deliverables: [
          "Integrated CRM & Business Operations System",
          "Automated Reconciliation & Executive KPI Dashboards",
          "Team Onboarding & Admin Training Playbook",
        ],
        ctaText: "CONSULT ON ENTERPRISE SYSTEMS",
      },
    ],
  },
  {
    name: "Figures by Nerdvana",
    slug: "figures",
    tagline:
      "Brands, experiences and marketing that move people and businesses forward.",
    description:
      "World-class visual identities, high-conversion digital experiences, cinematic content, and data-backed performance marketing.",
    services: [
      {
        title: "Branding",
        description:
          "We craft distinctive brand identities, messaging, and visual guidelines that help your business stand out and earn instant trust.",
        capabilities: [
          "Brand Positioning & Core Messaging",
          "Logo Systems & Custom Typography",
          "Color Palettes & Brand Voice Guidelines",
          "Packaging & Print Design",
        ],
        deliverables: [
          "Comprehensive Digital Brand Guidelines",
          "Master Logo & Vector Asset Pack",
          "Brand Voice & Messaging Playbook",
        ],
      },
      {
        title: "UI/UX Design",
        description:
          "We design intuitive, user-friendly websites and digital products that delight customers and turn visitors into loyal users.",
        capabilities: [
          "User Research & Usability Testing",
          "Interactive Wireframes & Clickable Prototypes",
          "Scalable UI Design Systems (Figma)",
          "Accessible, Mobile-First Interface Design",
        ],
        deliverables: [
          "Complete Figma Design System & Component Library",
          "Validated User Flows & Interactive Prototypes",
          "Developer-Ready Handoff & Interaction Specs",
        ],
      },
      {
        title: "Web Design & Development",
        description:
          "We build fast, visually striking corporate websites, landing pages, and e-commerce stores engineered to convert visitors into customers.",
        capabilities: [
          "High-Conversion Corporate & Startup Websites",
          "Custom E-Commerce Stores",
          "Interactive Animations & Smooth Scrolling Experiences",
          "Ultra-Fast Page Speed & Mobile Optimization",
        ],
        deliverables: [
          "Live, Custom-Built Website",
          "Easy-to-Use Content Management System (CMS)",
          "Speed, SEO & Performance Optimization Setup",
        ],
      },
      {
        title: "Creative Production",
        description:
          "We produce scroll-stopping 3D visuals, motion graphics, campaign videos, and investor pitch decks that bring your brand story to life.",
        capabilities: [
          "3D Product Visualizations & Renders",
          "High-Impact Motion Graphics & Brand Videos",
          "Investor Pitch Decks & Keynote Presentations",
          "Social Media & Campaign Visual Kits",
        ],
        deliverables: [
          "4K Master Video & Motion Assets",
          "Custom 3D Product & Brand Renders",
          "Editable Investor & Sales Pitch Deck",
        ],
      },
      {
        title: "Marketing & Growth",
        description:
          "We plan and run data-driven marketing campaigns across paid ads, search, social, and email to bring in qualified leads and grow revenue.",
        capabilities: [
          "Paid Advertising Campaigns (Meta, Google, X, YouTube, LinkedIn)",
          "Search Engine Optimization (SEO) & Content Strategy",
          "Conversion Rate Optimization (CRO) & A/B Testing",
          "Automated Email Marketing & Customer Retention",
        ],
        deliverables: [
          "Multi-Channel Growth & Campaign Roadmap",
          "High-Converting Ad Creatives & Landing Copy",
          "Live Marketing ROI & Attribution Dashboard",
        ],
      },
      {
        title: "Content & Social Strategy",
        description:
          "We build your brand's voice and manage your social presence—turning everyday audiences into an engaged community and loyal customers.",
        capabilities: [
          "Social Media Strategy & Channel Management",
          "Brand Copywriting, Articles & Thought Leadership",
          "Short-Form Video Scripting & Content Calendars",
          "Influencer Partnerships & Community Building",
        ],
        deliverables: [
          "Monthly Content Calendar & Editorial Strategy",
          "Ready-to-Publish Copy & Social Media Kits",
          "Audience Growth & Engagement Performance Report",
        ],
        ctaText: "CONSULT ON CONTENT & SOCIAL",
      },
    ],
  },
];

export const curiousProblems: CuriousProblem[] = [
  {
    id: "curious-1",
    problem: "Your website looks good, but isn't converting?",
    solution: "Let's fix the experience.",
    division: "Figures by Nerdvana",
    capability: "UI/UX & Web Development",
    ctaText: "Fix Your Experience",
    targetHref: "/contacts?interest=web-conversion",
  },
  {
    id: "curious-2",
    problem: "Your brand doesn't reflect the quality of your business?",
    solution: "Let's build one that does.",
    division: "Figures by Nerdvana",
    capability: "Branding & Creative Direction",
    ctaText: "Elevate Your Brand",
    targetHref: "/contacts?interest=branding",
  },
  {
    id: "curious-3",
    problem: "Cloud costs getting out of control?",
    solution: "Let's make your infrastructure work smarter.",
    division: "Nerdvana Technologies",
    capability: "Cloud & Infrastructure FinOps",
    ctaText: "Optimize Cloud Costs",
    targetHref: "/contacts?interest=cloud-finops",
  },
  {
    id: "curious-4",
    problem: "Too much repetitive work?",
    solution: "Let's automate it.",
    division: "Nerdvana Technologies",
    capability: "AI & Intelligent Automation",
    ctaText: "Automate Workflows",
    targetHref: "/contacts?interest=ai-automation",
  },
  {
    id: "curious-5",
    problem: "Have an idea but don't know how to turn it into a product?",
    solution: "Let's build it.",
    division: "Nerdvana Technologies",
    capability: "Software Engineering & MVP Sprint",
    ctaText: "Build Your Product",
    targetHref: "/contacts?interest=software-engineering",
  },
  {
    id: "curious-6",
    problem: "Struggling to turn attention into customers?",
    solution: "Let's build a growth system.",
    division: "Figures by Nerdvana",
    capability: "Marketing & Growth Engine",
    ctaText: "Build Growth System",
    targetHref: "/contacts?interest=growth-marketing",
  },
];

export const whyNerdvana = [
  {
    title: "Technology + Creativity",
    subtitle: "One Unified House",
    description:
      "Deep software engineering and breathtaking creative direction living under one roof. No compromises, no lost context.",
  },
  {
    title: "Strategy + Execution",
    subtitle: "We Don't Just Advise; We Ship",
    description:
      "We write clean, secure production code and build cloud infrastructure, craft scalable design systems, and launch data-driven campaigns. Strategy is proven through real execution.",
  },
  {
    title: "Built Around Your Business",
    subtitle: "Commercial Truth First",
    description:
      "We identify your biggest business bottlenecks before writing a line of code or designing a single asset—ensuring every move drives real revenue.",
  },
  {
    title: "One Connected Partner",
    subtitle: "Zero Provider Fragmentation",
    description:
      "Eliminate the finger-pointing between your marketing agency and tech vendor. Nerdvana synchronizes brand, code, and growth.",
  },
  {
    title: "Built to Scale",
    subtitle: "Future-Proof Architecture",
    description:
      "From your first thousand customers to millions in revenue, our cloud setup, brand systems, and growth engines are built to scale effortlessly.",
  },
  {
    title: "Speed + Clarity",
    subtitle: "Clear Milestones. Fast Launches.",
    description:
      "No black-box timelines or surprise delays. You get direct access to our builders, clear weekly milestones, and fast launches that keep your business moving.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    tagline: "Build a clear starting point for your business, brand and growth.",
    description:
      "We review your business goals, target customers, current tech setup, brand presence, and competitors to create a clear starting point.",
    deliverables: [
      "Tech, Brand & Marketing Audit",
      "Ideal Customer Profiles",
      "Competitor & Market Analysis",
      "Project Alignment Summary",
    ],
  },
  {
    number: "02",
    title: "Define",
    tagline: "Pinpoint the opportunities and requirements that will drive growth.",
    description:
      "We pinpoint your biggest opportunities for growth, locking in the exact technical requirements, brand positioning, and marketing goals needed to win.",
    deliverables: [
      "Feature & Technical Scope",
      "Brand Positioning & Messaging Guide",
      "Marketing & Go-To-Market Plan",
      "Key Success Metrics (KPIs)",
    ],
  },
  {
    number: "03",
    title: "Strategize",
    tagline: "Plan the architecture, experience and rollout.",
    description:
      "We map out your technical architecture, design your brand and user experience, and plan your marketing rollout—complete with clear milestones and delivery dates.",
    deliverables: [
      "System & Cloud Blueprint",
      "Brand & UI/UX Design Plan",
      "Marketing Channel & Content Strategy",
      "Project Timeline & Risk Plan",
    ],
  },
  {
    number: "04",
    title: "Create",
    tagline: "Bring the strategy to life across every front.",
    description:
      "We bring the plan to life across every front—building fast, secure, and reliable software, crafting your visual brand identity, and producing high-converting marketing assets.",
    deliverables: [
      "Production Web & Cloud Setup",
      "Brand Identity & Design System",
      "Interactive UI & 3D Visuals",
      "Launch & Marketing Campaign Assets",
    ],
  },
  {
    number: "05",
    title: "Launch",
    tagline: "Prepare, deploy and unveil your new platform and brand.",
    description:
      "We run final quality checks, deploy your platform with zero downtime, unveil your new brand, and kick off your go-to-market campaigns for a seamless public debut.",
    deliverables: [
      "Live Platform & Cloud Launch",
      "Brand Rollout & Style Guidelines",
      "Go-To-Market Campaign Activation",
      "Team Training & Handover",
    ],
  },
  {
    number: "06",
    title: "Grow",
    tagline: "Continuously optimize performance, campaigns and brand presence.",
    description:
      "We track live performance, optimize your marketing campaigns to boost conversions, refine your brand presence, and continuously monitor your system so it stays fast and reliable.",
    deliverables: [
      "24/7 System Uptime & Speed Monitoring",
      "Conversion & Ad Campaign Optimization",
      "Brand Evolution & Creative Refreshes",
      "Live Analytics & Monthly Strategy Review",
    ],
  },
];

export const packages: PackageItem[] = [
  {
    id: "launchcraft",
    name: "Launchcraft",
    category: "All-in-One",
    shortDescription:
      "Establish a distinctive brand and launch a polished digital presence with the foundations needed to enter the market confidently.",
    idealFor:
      "Early-stage startups, founders and growing businesses preparing to launch, reposition or professionalise their presence.",
    whatsIncluded: [
      "Brand strategy, positioning, core messaging and visual identity system",
      "Logo suite, colour palette, typography and digital brand guidelines",
      "UI/UX design and a custom responsive website",
      "CMS setup, basic on-page SEO, analytics and performance optimisation",
      "Cloud hosting deployment and SSL configuration",
      "Launch-ready social media and advertising creative kit",
      "Handover session and agreed rounds of revisions",
    ],
    startingPrice: "$3,500/month",
    setupFee: "$6,000",
    minimumTerm: "Three-month minimum",
    optionalAddons: [
      "Custom 3D product renders or motion identity",
      "Extended content production or launch campaign",
      "Additional website pages or functionality",
    ],
    ctaText: "Launch Your Brand",
    featured: true,
  },
  {
    id: "scaleforge",
    name: "Scaleforge",
    category: "All-in-One",
    shortDescription:
      "Build the digital product and operating systems your business needs, supported by a coherent brand and go-to-market foundation.",
    idealFor:
      "Scaling startups and established businesses launching a SaaS product, web application, e-commerce platform or major digital transformation.",
    whatsIncluded: [
      "Brand identity refinement and scalable design system",
      "Custom web application, SaaS platform or e-commerce engineering",
      "Cloud architecture and infrastructure setup",
      "Infrastructure as Code and CI/CD implementation",
      "CRM, payment gateway and third-party API integrations",
      "Analytics, reporting and conversion tracking",
      "Go-to-market support and coordinated creative assets",
    ],
    startingPrice: "$7,500/month",
    setupFee: "$12,000",
    minimumTerm: "Three-month minimum",
    optionalAddons: [
      "Custom AI assistant or workflow automation",
      "Advanced analytics or reconciliation dashboard",
      "Ongoing growth marketing and paid advertising",
    ],
    ctaText: "Build & Scale With Us",
  },
  {
    id: "ascend",
    name: "Ascend",
    category: "All-in-One",
    shortDescription:
      "Extend your team with coordinated engineering, security, product and creative capabilities built around your business priorities.",
    idealFor:
      "Established enterprises and high-growth companies that need continuous product development, reliable cloud operations and ongoing creative execution.",
    whatsIncluded: [
      "Cloud and platform architecture",
      "DevOps, SRE practices and deployment automation",
      "Security engineering and compliance-readiness support",
      "Custom software, AI workflows and data pipeline development",
      "Product design and creative support",
      "Dedicated communication channel and sprint reviews",
      "Defined service levels, reporting and governance",
    ],
    startingPrice: "$10,000/month",
    setupFee: "$20,000",
    minimumTerm: "Three-month minimum",
    optionalAddons: [
      "Hybrid or on-premises infrastructure migration",
      "Executive technology advisory",
      "Additional engineering or creative capacity",
    ],
    ctaText: "Become a Nerdvana Partner",
  },
  {
    id: "cloudforge",
    name: "Cloudforge",
    category: "Technology",
    shortDescription:
      "Build a secure, reliable and cost-conscious technology foundation for the applications and services your business depends on.",
    idealFor:
      "Startups and established businesses that need better cloud architecture, deployment automation, security or operational visibility.",
    whatsIncluded: [
      "Cloud architecture and infrastructure assessment",
      "Cloud cost review and optimisation recommendations",
      "Infrastructure as Code and environment provisioning",
      "CI/CD pipeline design and deployment automation",
      "Cloud, application and infrastructure security hardening",
      "Monitoring, logging and observability setup",
      "Operational documentation and incident-response playbook",
    ],
    startingPrice: "$2,500/month",
    setupFee: "$6,000",
    minimumTerm: "Three-month minimum",
    optionalAddons: [
      "Zero-downtime cloud migration",
      "SOC 2 or ISO 27001 readiness support",
      "Website or simple application development",
    ],
    ctaText: "Build Your Cloud Foundation",
  },
  {
    id: "buildlab",
    name: "BuildLab",
    category: "Technology",
    shortDescription:
      "Turn ideas, manual processes and operational challenges into useful digital products, connected systems and intelligent workflows.",
    idealFor:
      "Businesses launching a new digital product, modernising an existing application or automating complex operations.",
    whatsIncluded: [
      "Custom web applications, SaaS platforms and API engineering",
      "Frontend, backend and database architecture",
      "Cloud hosting and deployment automation",
      "Automated testing and release workflows",
      "AI integrations, assistants and workflow automation",
      "CRM, ERP, payment and third-party integrations",
      "Reporting, analytics and reconciliation dashboards",
    ],
    startingPrice: "$5,500/month",
    setupFee: "$9,000",
    minimumTerm: "Three-month minimum",
    optionalAddons: [
      "Dedicated mobile application",
      "Game development",
      "Ongoing DevOps, security and feature-development retainer",
    ],
    ctaText: "Build & Scale Your Product",
  },
  {
    id: "nexus",
    name: "Nexus",
    category: "Technology",
    shortDescription:
      "Your extended technology department for continuous engineering, cloud operations, security and product innovation.",
    idealFor:
      "Scaling businesses and enterprises that need sustained access to experienced engineering capabilities.",
    whatsIncluded: [
      "Dedicated engineering resources based on agreed capacity",
      "Continuous product development and feature delivery",
      "Cloud infrastructure, DevOps and platform operations",
      "Security engineering and agreed security testing",
      "AI, data engineering and integration work",
      "Monitoring, reliability and incident management",
      "Direct collaboration channel, sprint reviews and reporting",
    ],
    startingPrice: "$7,000/month",
    setupFee: "$12,000",
    minimumTerm: "Three-month minimum",
    optionalAddons: [
      "Legacy system modernisation",
      "Additional engineering capacity",
      "Extended-hours or 24/7 operational coverage",
    ],
    ctaText: "Partner With Our Engineering Team",
  },
  {
    id: "brandprint",
    name: "Brandprint",
    category: "Branding & Creative",
    shortDescription:
      "Give your business a distinctive identity, a clear voice and a consistent visual system people can recognise and trust.",
    idealFor:
      "New ventures, founders and established businesses launching a brand or undertaking a strategic rebrand.",
    whatsIncluded: [
      "Brand discovery, positioning and core messaging",
      "Brand voice and communication guidelines",
      "Master logo suite and supporting brand marks",
      "Colour palette, typography and visual identity system",
      "Digital brand guidelines and social media templates",
      "Company profile or investor presentation",
      "Launch content plan and digital brand assets",
    ],
    startingPrice: "$1,500/month",
    setupFee: "$4,500",
    minimumTerm: "Three-month minimum",
    optionalAddons: [
      "Packaging and print collateral",
      "Custom 3D brand visuals and motion logo",
      "Five-page responsive website and SEO",
    ],
    ctaText: "Build Your Brand Identity",
  },
  {
    id: "pixelcraft",
    name: "Pixelcraft",
    category: "Branding & Creative",
    shortDescription:
      "Transform your brand into a compelling digital experience designed to attract attention, guide users and convert interest into action.",
    idealFor:
      "Growing businesses that need a stronger website, e-commerce experience or digital platform.",
    whatsIncluded: [
      "Discovery, information architecture and user journey planning",
      "UI/UX design and responsive interface system",
      "Custom responsive website or e-commerce store",
      "CMS setup and content integration",
      "Motion and interaction design",
      "Technical SEO foundations and analytics",
      "Conversion-focused content and lead capture",
    ],
    startingPrice: "$2,200/month",
    setupFee: "$6,000",
    minimumTerm: "Three-month minimum",
    optionalAddons: [
      "3D product renders and promotional video",
      "Social media content and paid-ad launch kit",
      "Advanced e-commerce, integrations or custom functionality",
    ],
    ctaText: "Create Your Digital Experience",
  },
  {
    id: "brandfluence",
    name: "Brandfluence",
    category: "Branding & Creative",
    shortDescription:
      "Turn brand visibility into meaningful engagement and customer acquisition through strategic content, creative campaigns and performance marketing.",
    idealFor:
      "Businesses with an established brand or live digital presence that need consistent marketing execution and measurable growth.",
    whatsIncluded: [
      "Marketing strategy and campaign planning",
      "Monthly social media strategy and content calendar",
      "Content production, copywriting and creative direction",
      "Paid advertising management across agreed platforms",
      "Ad creative production and campaign optimisation",
      "SEO and content marketing activities",
      "Funnel and marketing automation setup",
      "Performance reporting and growth reviews",
    ],
    startingPrice: "$4,000/month",
    setupFee: "$9,500",
    minimumTerm: "Three-month minimum",
    optionalAddons: [
      "Influencer campaign management and PR rollout",
      "Additional video or motion production",
      "Landing-page experimentation and conversion optimisation",
    ],
    ctaText: "Scale Your Growth",
  },
];

export const faqCategories: FAQCategoryItem[] = [
  {
    category: "About Nerdvana",
    question: "What does Nerdvana do?",
    answer:
      "Nerdvana is a global technology, creative and digital growth agency. We combine deep technology capabilities (cloud, DevOps, software, AI) with high-end creative execution (branding, UI/UX, web design) and performance marketing to help ambitious businesses build, grow, and stand out.",
  },
  {
    category: "About Nerdvana",
    question: "Who do we work with?",
    answer:
      "We partner with startups establishing their initial presence, small and medium businesses modernizing their operations, growth-stage scaleups expanding infrastructure, and forward-thinking organizations requiring specialized cross-disciplinary expertise.",
  },
  {
    category: "Services",
    question: "What technology and branding services do we provide?",
    answer:
      "Under Nerdvana Technologies, we engineer Cloud & Infrastructure, DevOps & Platform Engineering, Software Engineering, AI & Automation, Reliability & Security, and Enterprise Systems & Analytics. Under Figures by Nerdvana, we deliver Branding, UI/UX Design, Web Design & Development, Creative Production, Marketing & Growth, and Content & Social Strategy.",
  },
  {
    category: "Services",
    question: "Can I combine technology and creative services?",
    answer:
      "Absolutely. In fact, that is Nerdvana's greatest superpower. By uniting engineering and creative execution under one connected partner, we eliminate communication gaps, reduce provider friction, and ship cohesive digital products in half the time.",
  },
  {
    category: "Projects",
    question: "How does a project begin?",
    answer:
      "Every engagement starts with Phase 01: Discover. We schedule an alignment deep-dive to understand your business objectives, technical constraints, and growth targets. We then deliver a clear Scope of Work, sprint timeline, and architecture plan before production begins.",
  },
  {
    category: "Projects",
    question: "How long does a project take?",
    answer:
      "Focused brand identity or web development sprints typically take 3 to 5 weeks. Comprehensive software platforms, custom 3D web flagships, and enterprise cloud migrations range between 6 to 12 weeks with weekly demo milestones.",
  },
  {
    category: "Packages",
    question: "Can packages be customized?",
    answer:
      "Yes. While our pre-packaged offerings give transparent starting scopes, we frequently tailor custom scopes and add-on modules to match your exact timeline and commercial requirements.",
  },
  {
    category: "Working With Nerdvana",
    question: "How do I get started?",
    answer:
      "Click 'Let's Talk' or 'Get Started' to submit your project details. Our principals will review your brief and schedule an exploratory strategy call within 24 hours.",
  },
];

// TODO: Restore only after verified project names and approved images exist.
/*
export const heroProjects = [
  {
    id: "hp-1",
    title: "Aura Intelligence",
    division: "Nerdvana Technologies",
    category: "AI & Platform Engineering",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=85",
    slug: "aura-intelligence",
    offset: "0px",
  },
  {
    id: "hp-2",
    title: "Vesper Spatial Audio",
    division: "Figures by Nerdvana",
    category: "UI/UX & Web Development",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85",
    slug: "vesper-audio",
    offset: "40px",
  },
  {
    id: "hp-3",
    title: "Nerve Protocol",
    division: "Nerdvana Technologies",
    category: "Cloud, DevOps & Security",
    image:
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=900&q=85",
    slug: "nerve-protocol",
    offset: "-20px",
  },
  {
    id: "hp-4",
    title: "Kalon Living",
    division: "Figures by Nerdvana",
    category: "Branding & E-Commerce Flagship",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
    slug: "kalon-living",
    offset: "20px",
  },
];
*/

export const heroProjects = [];

/*
export const projects: Project[] = [
  {
    id: "proj-1",
    title: "Aura Intelligence",
    slug: "aura-intelligence",
    client: "Aura Corp",
    industry: "Humanoid Robotics & AI",
    year: "2025",
    division: "Nerdvana Technologies",
    category: "Technology",
    services: [
      "AI & Automation",
      "Cloud & Infrastructure",
      "Software Engineering",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=85",
    heroImage:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1800&q=85",
    summary:
      "Cloud-native edge inference platform and interactive control portal for humanoid robotics.",
    challenge:
      "Aura required a zero-latency telemetry pipeline to coordinate autonomous sensory inputs across distributed industrial robotics fleets.",
    approach:
      "Nerdvana Technologies engineered a microservices Kubernetes architecture with WebRTC data channels, sub-10ms edge processing, and automated failover.",
    results:
      "Aura onboarded 3 Fortune 500 manufacturing pilots and closed an oversubscribed $42M funding round with 99.999% uptime.",
    metrics: [
      { label: "Series B Raised", value: "$42M" },
      { label: "Edge Nodes", value: "1,200+" },
    ],
    technologyStack: [
      "Kubernetes",
      "Go",
      "Terraform",
      "WebSockets",
      "AWS IoT Core",
    ],
    creativeStrategy:
      "High-contrast technical visualization giving operators instant glanceable clarity.",
    gallery: [
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=85",
    ],
    testimonial: {
      quote:
        "Nerdvana delivered the engineering infrastructure that made our robotics technology viable for industrial deployment.",
      author: "Elena Rostova",
      role: "CEO, Aura Intelligence",
    },
    featured: true,
    order: 1,
  },
  {
    id: "proj-2",
    title: "Vesper Spatial Audio",
    slug: "vesper-audio",
    client: "Vesper Audio",
    industry: "Consumer Electronics & Audio",
    year: "2024",
    division: "Figures by Nerdvana",
    category: "Web",
    services: [
      "UI/UX Design",
      "Web Design & Development",
      "Creative Production",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85",
    heroImage:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1800&q=85",
    summary:
      "Immersive WebGL soundscape visualizer and high-conversion e-commerce flagship.",
    challenge:
      "Vesper developed breakthrough acoustic hardware but lacked a digital experience that demonstrated spatial sound visually.",
    approach:
      "Figures by Nerdvana designed a bespoke WebGL sound wave visualizer responding dynamically to cursor movement, paired with a sub-second checkout experience.",
    results:
      "Conversion increased by 142% within 60 days of launch, achieving an Awwwards Site of the Day.",
    metrics: [
      { label: "Conversion Lift", value: "+142%" },
      { label: "Session Duration", value: "4m 45s" },
      { label: "AOV", value: "$320" },
      { label: "Award", value: "Awwwards SOTD" },
    ],
    technologyStack: [
      "Next.js 16",
      "Three.js / WebGL",
      "Tailwind CSS",
      "Shopify Headless",
    ],
    creativeStrategy:
      "Dark, tactile Swiss aesthetic with visceral acoustic vibrations.",
    gallery: [
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=85",
    ],
    testimonial: {
      quote:
        "The digital flagship Figures built for us turned casual website visitors into die-hard audiophile brand advocates.",
      author: "Julian Meier",
      role: "Head of Product, Vesper",
    },
    featured: true,
    order: 2,
  },
  {
    id: "proj-3",
    title: "Nerve Protocol",
    slug: "nerve-protocol",
    client: "Nerve Foundation",
    industry: "Fintech & Web3 Infrastructure",
    year: "2024",
    division: "Nerdvana Technologies",
    category: "Technology",
    services: [
      "Cloud & Infrastructure",
      "Reliability & Security",
      "Software Engineering",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=900&q=85",
    heroImage:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1800&q=85",
    summary:
      "Institutional-grade validator infrastructure, SRE observability, and developer SDK documentation.",
    challenge:
      "Enterprise financial partners required guaranteed 99.99% network uptime and verified security posture.",
    approach:
      "Nerdvana Technologies implemented automated multi-region failover, automated penetration testing pipelines, and real-time observability.",
    results:
      "Over $1.8B in total value secured across 400+ institutional validation nodes.",
    metrics: [
      { label: "Value Locked", value: "$1.8B" },
      { label: "Network Uptime", value: "99.99%" },
      { label: "Validator Nodes", value: "400+" },
      { label: "Security Score", value: "100/100" },
    ],
    technologyStack: [
      "Kubernetes",
      "Terraform",
      "Rust",
      "Datadog",
      "Cloudflare Magic Transit",
    ],
    creativeStrategy: "Mathematical clarity with zero fluff.",
    gallery: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85",
    ],
    testimonial: {
      quote:
        "Their infrastructure engineering is rock-solid. They are the only partner we trust with our mission-critical deployments.",
      author: "Dr. Kemi Adeleke",
      role: "Founding Researcher, Nerve",
    },
    featured: true,
    order: 3,
  },
  {
    id: "proj-4",
    title: "Kalon Living",
    slug: "kalon-living",
    client: "Kalon Studios",
    industry: "Luxury Architecture & Interiors",
    year: "2024",
    division: "Figures by Nerdvana",
    category: "Branding",
    services: ["Branding", "UI/UX", "Marketing & Growth"],
    coverImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
    heroImage:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=85",
    summary:
      "Complete rebrand and global growth marketing funnel for Scandinavian architectural furnishings.",
    challenge:
      "High-ticket bespoke furniture was struggling with long digital sales cycles and unclear brand identity.",
    approach:
      "Figures by Nerdvana designed a warm, editorial visual identity and engineered an interactive spatial room visualizer paired with targeted paid campaigns.",
    results:
      "Global sales surged 215%, with customer acquisition cost decreasing by 38%.",
    metrics: [
      { label: "Revenue Surge", value: "+215%" },
      { label: "CAC Reduction", value: "-38%" },
      { label: "Avg Order Value", value: "$2,950" },
      { label: "Lighthouse", value: "99/100" },
    ],
    technologyStack: [
      "Next.js 16",
      "Tailwind CSS",
      "Figma Design System",
      "Meta Ads API",
    ],
    creativeStrategy:
      "Warm editorial minimalism highlighting tactile natural timber and stone.",
    gallery: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
    ],
    testimonial: {
      quote:
        "Figures by Nerdvana completely transformed our commercial trajectory. The new brand and web experience changed how our market views us.",
      author: "Astrid Lindholm",
      role: "Founder, Kalon Living",
    },
    featured: true,
    order: 4,
  },
];
*/

export const projects: Project[] = [
  {
    id: "work-miseva",
    title: "Miseva OS",
    slug: "miseva-os",
    client: "Miseva",
    industry: "Restaurant Technology",
    year: "2026",
    division: "Nerdvana Technologies",
    category: "Technology",
    services: ["Enterprise Systems", "Software Engineering", "Analytics"],
    coverImage: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=85",
    heroImage: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=2000&q=85",
    summary: "The operating system for restaurant success.",
    challenge: "Restaurant teams need one clear system for inventory, food management, waste prevention, and profitability.",
    approach: "Miseva OS brings restaurant operations and data-driven insights into a unified management platform.",
    results: "A cutting-edge solution that helps managers and chefs streamline operations and focus on exceptional dining experiences.",
    metrics: [],
    technologyStack: ["Inventory Intelligence", "Operations", "Analytics"],
    gallery: [],
    featured: true,
    order: 1,
  },
  {
    id: "work-revora",
    title: "Revora",
    slug: "revora",
    client: "Revora",
    industry: "Customer Retention",
    year: "2026",
    division: "Nerdvana Technologies",
    category: "Marketing",
    services: ["Loyalty", "Gamification", "Growth"],
    coverImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85",
    heroImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=2000&q=85",
    summary: "Stop Discounting. Start Compounding.",
    challenge: "B2C businesses need repeat-purchase growth without relying on constant discounting.",
    approach: "Revora connects loyalty and gamification across app, web, and retail with managed launch and optimization.",
    results: "Turn engagement into lasting growth and build customer behavior that increases lifetime value.",
    metrics: [],
    gallery: [],
    featured: true,
    order: 2,
  },
  {
    id: "work-settle", 
    title: "Settle",
    slug: "settle",
    client: "Settle",
    industry: "Global Workforce",
    year: "2026",
    division: "Nerdvana Technologies",
    category: "Technology",
    services: ["EOR", "Payroll", "Reconciliation"],
    coverImage: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
    heroImage: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=85",
    summary: "Hire, Pay and Reconcile Everywhere.",
    challenge: "Distributed teams create complexity across employment, payroll, spend, compliance, and reconciliation.",
    approach: "Settle unifies workforce and financial operations in one connected source of truth.",
    results: "A simpler way for finance and people leaders to hire, pay, manage, and scale across borders.",
    metrics: [],
    gallery: [],
    featured: true,
    order: 3,
  },
  {
    id: "work-deskos",
    title: "DeskOS",
    slug: "deskos",
    client: "DeskOS",
    industry: "Workplace Operations",
    year: "2026",
    division: "Nerdvana Technologies",
    category: "Technology",
    services: ["Task Management", "Performance", "Client Service"],
    coverImage: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
    heroImage: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85",
    summary: "Every request. Every task. Every person. One system.",
    challenge: "Requests, employee performance, and client service are often scattered across disconnected tools.",
    approach: "DeskOS brings requests, tasks, ratings, rankings, and client operations into one office-wide platform.",
    results: "One system for operational accountability across every office device.",
    metrics: [],
    gallery: [],
    featured: true,
    order: 4,
  },
  {
    id: "work-stockiq",
    title: "StockIQ",
    slug: "stockiq",
    client: "StockIQ",
    industry: "Retail Intelligence",
    year: "2026",
    division: "Nerdvana Technologies",
    category: "Technology",
    services: ["Inventory", "Analytics", "Retail"],
    coverImage: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1400&q=85",
    heroImage: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=2000&q=85",
    summary: "Know what's moving. Move what's not.",
    challenge: "Supermarkets need a clear view of what sells, what stalls, and where inventory attention is needed.",
    approach: "StockIQ turns unit movement into built-in performance analytics for faster merchandising decisions.",
    results: "Inventory becomes intelligence for marketing, retargeting, and action.",
    metrics: [],
    gallery: [],
    featured: true,
    order: 5,
  },
  {
    id: "work-resolva",
    title: "Resolva",
    slug: "resolva",
    client: "Resolva",
    industry: "Payments",
    year: "2026",
    division: "Nerdvana Technologies",
    category: "Technology",
    services: ["Transaction Monitoring", "Diagnostics", "Resolution"],
    coverImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1400&q=85",
    heroImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=2000&q=85",
    summary: "Every Failure Has a Resolution.",
    challenge: "Failed transactions can become lost revenue and lost trust before teams identify and resolve them.",
    approach: "Resolva detects failures, explains what went wrong, and initiates resolution from one platform.",
    results: "Transaction failures are fixed before they cost customers.",
    metrics: [],
    gallery: [],
    featured: true,
    order: 6,
  },
  {
    id: "work-bizora",
    title: "Bizora",
    slug: "bizora",
    client: "Bizora",
    industry: "Business Operations",
    year: "2026",
    division: "Nerdvana Technologies",
    category: "Technology",
    services: ["Multi-Branch", "Orders", "Reconciliation"],
    coverImage: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85",
    heroImage: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2000&q=85",
    summary: "Your whole business, in view.",
    challenge: "Branch activity, orders, sales, check-ins, and reconciliation are difficult to compare in one clear view.",
    approach: "Bizora gives teams a unified view of every location and business activity.",
    results: "Spot attention points early and act before small issues become bigger ones.",
    metrics: [],
    gallery: [],
    featured: true,
    order: 7,
  },
  {
    id: "work-privault",
    title: "Privault",
    slug: "privault",
    client: "Privault",
    industry: "Document Security",
    year: "2026",
    division: "Nerdvana Technologies",
    category: "Technology",
    services: ["Secure Sharing", "Document Analysis", "Approval"],
    coverImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=85",
    heroImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=2000&q=85",
    summary: "Share, analyze, approve. Stay Secure.",
    challenge: "Internal document collaboration often moves sensitive information outside approved company walls.",
    approach: "Privault keeps sharing, document analysis, and approvals entirely inside a secure vault.",
    results: "Internal work moves forward without documents leaving the company environment.",
    metrics: [],
    gallery: [],
    featured: true,
    order: 8,
  },
  {
    id: "work-platform",
    title: "Platform",
    slug: "platform",
    client: "Platform",
    industry: "Visitor Management",
    year: "2026",
    division: "Nerdvana Technologies",
    category: "Technology",
    services: ["Visitor Check-in", "Appointments", "Workplace Security"],
    coverImage: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85",
    heroImage: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=85",
    summary: "Visitor access, managed professionally.",
    challenge: "Reception teams need efficient check-ins, controlled access, and reliable appointment coordination.",
    approach: "Platform automates visitor processes and provides real-time workplace access information.",
    results: "A simpler, more secure and professional reception experience.",
    metrics: [],
    gallery: [],
    featured: true,
    order: 9,
  },
  {
    id: "work-lobby",
    title: "Lobby",
    slug: "lobby",
    client: "Lobby",
    industry: "Visitor Management",
    year: "2026",
    division: "Nerdvana Technologies",
    category: "Technology",
    services: ["Check-ins", "Appointments", "Security"],
    coverImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
    heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=85",
    summary: "Every visitor, seamlessly managed.",
    challenge: "Reception teams need to check in visitors and strengthen security without slowing the experience.",
    approach: "Lobby combines automated check-ins, appointment management, real-time updates, and controlled access.",
    results: "Welcome. Verify. Manage.",
    metrics: [],
    gallery: [],
    featured: true,
    order: 10,
  },
  {
    id: "work-vetly",
    title: "Vetly",
    slug: "vetly",
    client: "Vetly",
    industry: "Human Resources",
    year: "2026",
    division: "Nerdvana Technologies",
    category: "Technology",
    services: ["Applicant Tracking", "AI Evaluation", "Recruitment"],
    coverImage: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=85",
    heroImage: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2000&q=85",
    summary: "Vet hundreds of applicants in seconds.",
    challenge: "High-volume application screening takes time away from strategic hiring decisions.",
    approach: "Vetly applies AI-powered applicant tracking and intelligent candidate evaluation to large applicant queues.",
    results: "Less screening. Better hires. Faster.",
    metrics: [],
    gallery: [],
    featured: true,
    order: 11,
  },
  {
    id: "work-hostly",
    title: "Hostly",
    slug: "hostly",
    client: "Hostly",
    industry: "Events",
    year: "2026",
    division: "Figures by Nerdvana",
    category: "Web",
    services: ["Ticketing", "Guest Management", "Event Operations"],
    coverImage: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=85",
    heroImage: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=2000&q=85",
    summary: "Every event, effortlessly hosted.",
    challenge: "Events require coordinated ticket sales, guests, food, and drink orders.",
    approach: "Hostly brings ticketing and event management into one platform from sale to service.",
    results: "Host Better. Experience More.",
    metrics: [],
    gallery: [],
    featured: true,
    order: 12,
  },
  {
    id: "work-heypal",
    title: "HeyPal",
    slug: "heypal",
    client: "HeyPal",
    industry: "AI Productivity",
    year: "2026",
    division: "Nerdvana Technologies",
    category: "Technology",
    services: ["Voice AI", "Transcription", "Writing"],
    coverImage: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1400&q=85",
    heroImage: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=2000&q=85",
    summary: "Speak it. Don't type it.",
    challenge: "People need to capture thoughts and produce clean written text without slowing down to type.",
    approach: "HeyPal uses AI to turn speech into clear, grammatically refined written content.",
    results: "More talking. Less typing. More done.",
    metrics: [],
    gallery: [],
    featured: true,
    order: 13,
  },
];

export const posts: Post[] = [
  {
    id: "post-1",
    title: "Cloud & DevOps Architecture: Scaling Infrastructure without Bloat",
    slug: "scaling-cloud-infrastructure-without-bloat",
    subtitle:
      "How Nerdvana Technologies designs GitOps pipelines, multi-cloud topologies, and Kubernetes clusters that cut operational expenditure by 40%.",
    date: "OCTOBER 2026",
    readTime: "6 MIN READ",
    cover:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85",
    author: {
      name: "Tariq Adele",
      role: "Head of Technology",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=85",
    },
    tags: ["Cloud", "DevOps", "Infrastructure"],
    content: `
### Beyond Infrastructure Sprawl

Engineering teams frequently scale compute resources as a blunt instrument to solve throughput bottlenecks, resulting in runaway AWS invoices and fragile deployment states.

At Nerdvana Technologies, our philosophy centers on surgical platform engineering: Terraform Infrastructure as Code, automated ephemeral testing environments, and strict FinOps telemetry.

### The Three Laws of Resilient Cloud Scaling

1. **GitOps as Single Source of Truth:** No manual console clicks. Every container ingress rule, VPC peering connection, and IAM policy is version-controlled and verified via automated CI pipelines.
2. **Container Density & Auto-Scaling:** Right-size Kubernetes pods based on observed P99 memory footprints rather than arbitrary resource requests.
3. **Multi-Region Observability:** Establish centralized distributed tracing with Datadog and OpenTelemetry before introducing complex microservices.
    `,
    featured: true,
  },
  {
    id: "post-2",
    title:
      "Why High-Performance Digital Flagships Out-Convert Generic SaaS Templates",
    slug: "why-digital-flagships-out-convert",
    subtitle:
      "Figures by Nerdvana breaks down the intersection of sub-second load times, tactile motion design, and commercial conversion.",
    date: "OCTOBER 2026",
    readTime: "5 MIN READ",
    cover:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85",
    author: {
      name: "Darius Sterling",
      role: "Creative Director",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=85",
    },
    tags: ["Branding", "UI/UX", "Web"],
    content: `
### The Homogeny Problem

Look across the modern B2B tech landscape: everyone uses the same Bento grid templates, the same sterile illustrations, and the same interchangeable corporate copy.

When every business looks identical, buyers default to comparing price.

A bespoke digital flagship engineered by Figures by Nerdvana establishes instant credibility, commands pricing authority, and guides visitors through intuitive, problem-led conversion pathways.
    `,
    featured: true,
  },
];
