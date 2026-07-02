/**
 * AURA Digital Agency - Premium Content Database (ES6 Module)
 */

// 1. Hero Typing Words
export const heroTypingWords = [
  "SEO Mastery",
  "Meta Ads Scaling",
  "Google PPC Dominance",
  "Brand Architecture",
  "Automated Email Funnels",
  "AI-Driven Marketing"
];

// 2. Trusted Client Logos (Inline SVGs with abstract tech-agency designs)
export const clients = [
  {
    name: "FinTech Labs",
    logo: `<svg viewBox="0 0 120 30" class="client-logo-svg" fill="currentColor" aria-label="FinTech Labs Logo">
      <path d="M10 5h8v4h-8V5zm0 8h12v4H10v-4zm0 8h16v4H10v-4z" opacity="0.8"/>
      <text x="32" y="20" font-family="'Inter', sans-serif" font-weight="800" font-size="12">FINTECH</text>
    </svg>`
  },
  {
    name: "Luxa Retail",
    logo: `<svg viewBox="0 0 120 30" class="client-logo-svg" fill="currentColor" aria-label="Luxa Retail Logo">
      <circle cx="15" cy="15" r="10" stroke="currentColor" stroke-width="2" fill="none"/>
      <circle cx="15" cy="15" r="5" fill="currentColor"/>
      <text x="35" y="20" font-family="'Inter', sans-serif" font-weight="300" font-size="13" letter-spacing="2">LUXA</text>
    </svg>`
  },
  {
    name: "AeroMedia",
    logo: `<svg viewBox="0 0 120 30" class="client-logo-svg" fill="currentColor" aria-label="AeroMedia Logo">
      <path d="M5 25L20 5l5 10L10 25H5z"/>
      <path d="M18 25l10-12 4 5-8 7h-6z" opacity="0.6"/>
      <text x="38" y="20" font-family="'Inter', sans-serif" font-weight="700" font-size="12" italic>AERO</text>
    </svg>`
  },
  {
    name: "Nexus Corp",
    logo: `<svg viewBox="0 0 120 30" class="client-logo-svg" fill="currentColor" aria-label="Nexus Corp Logo">
      <rect x="5" y="5" width="20" height="20" rx="4" stroke="currentColor" stroke-width="2" fill="none"/>
      <path d="M10 10h10v10H10z" fill="currentColor" opacity="0.7"/>
      <text x="32" y="20" font-family="'Inter', sans-serif" font-weight="900" font-size="12">NEXUS</text>
    </svg>`
  },
  {
    name: "CloudScale",
    logo: `<svg viewBox="0 0 120 30" class="client-logo-svg" fill="currentColor" aria-label="CloudScale Logo">
      <path d="M10 20a5 5 0 0 1 5-5h.5a7 7 0 0 1 13.5-2 5 5 0 0 1 1 9.5H10z"/>
      <text x="38" y="20" font-family="'Inter', sans-serif" font-weight="600" font-size="12">CLOUD</text>
    </svg>`
  }
];

// 3. Services (Exactly 8 Premium Services with custom HSL variables)
export const services = [
  {
    id: "seo",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      <line x1="11" y1="8" x2="11" y2="14"></line>
      <line x1="8" y1="11" x2="14" y2="11"></line>
    </svg>`,
    title: "Search Engine Optimization",
    description: "Dominate organic search results and capture high-intent buyers. We engineer technical SEO architectures and content systems that drive exponential growth.",
    features: [
      "Technical Core Web Vitals Optimization",
      "Semantic Content & Entities Engineering",
      "Premium Authority Acquisition Link building"
    ],
    buttonText: "Explore SEO Strategy",
    accentColor: "262, 83%, 64%" // Purple HSL
  },
  {
    id: "social-media",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>`,
    title: "Social Media Marketing",
    description: "Build an active community around your brand. We design high-engagement creative campaigns across platforms that transform followers into brand advocates.",
    features: [
      "Cross-Platform Content Strategy",
      "Community Building & Moderation",
      "Influencer Partnership Management"
    ],
    buttonText: "View Creative Socials",
    accentColor: "330, 81%, 60%" // Pink HSL
  },
  {
    id: "google-ads",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></polygon>
      <line x1="12" y1="22" x2="12" y2="15.5"></line>
      <polyline points="22 8.5 12 15.5 2 8.5"></polyline>
      <polyline points="2 15.5 12 8.5 22 15.5"></polyline>
      <line x1="12" y1="2" x2="12" y2="8.5"></line>
    </svg>`,
    title: "Google PPC Advertising",
    description: "Capture buyers at the exact moment of intent. We build highly targeted Search, Performance Max, and Shopping campaigns optimized for maximum return on spend.",
    features: [
      "Precision Match Keyphrase targeting",
      "Smart-Bidding Algorithm Optimization",
      "Landing Page A/B Testing & Cro"
    ],
    buttonText: "Deploy PPC Campaign",
    accentColor: "201, 96%, 53%" // Blue HSL
  },
  {
    id: "meta-ads",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>`,
    title: "Meta Paid Advertising",
    description: "Scale your revenue on Instagram and Facebook. Our visual and copy creatives combined with advanced conversion API setups unlock premium performance.",
    features: [
      "High-Converting Visual Ads Studio",
      "Lookalike & Custom Audience Modeling",
      "Advanced CAPI & Pixel Engineering"
    ],
    buttonText: "Acquire Paid Customers",
    accentColor: "214, 82%, 51%" // Deep Blue HSL
  },
  {
    id: "brand-identity",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>`,
    title: "Brand Identity Architecture",
    description: "Elevate your market presence. We shape brand identities, logos, visual style guides, and core messaging strategies that resonate globally.",
    features: [
      "Vector Corporate Logo Systems",
      "Visual Design Systems & Guidelines",
      "Brand Narrative & Positioning Strategy"
    ],
    buttonText: "Design Brand System",
    accentColor: "36, 100%, 55%" // Gold HSL
  },
  {
    id: "web-development",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="16 18 22 12 16 6"></polyline>
      <polyline points="8 6 2 12 8 18"></polyline>
      <line x1="14" y1="4" x2="10" y2="20"></line>
    </svg>`,
    title: "Interactive Web Development",
    description: "Award-winning, high-performance web systems. We engineer customized web platforms that tell your story while maintaining flawless user experiences.",
    features: [
      "High-Performance Custom Architectures",
      "Immersive Motion & Micro-interactions",
      "Full API integrations & Custom CMS"
    ],
    buttonText: "Build Premium App",
    accentColor: "142, 71%, 45%" // Green HSL
  },
  {
    id: "email-marketing",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
      <polyline points="22,6 12,13 2,6"></polyline>
    </svg>`,
    title: "Marketing Automation & Email",
    description: "Automate user journeys to drive recurring value. We build segment-targeted email sequences, SMS triggers, and automation pipelines that convert.",
    features: [
      "Customer Lifecycle Automation Maps",
      "Behavioral Cohort Email Segmentation",
      "Copywriting & High-Deliverability Audits"
    ],
    buttonText: "Automate Email Flow",
    accentColor: "17, 98%, 56%" // Orange HSL
  },
  {
    id: "analytics",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"></line>
      <line x1="12" y1="20" x2="12" y2="4"></line>
      <line x1="6" y1="20" x2="6" y2="14"></line>
    </svg>`,
    title: "Data Analytics & BI Systems",
    description: "Decide on metrics, not assumptions. We consolidate your multi-channel marketing data into real-time custom dashboards to pinpoint scale routes.",
    features: [
      "Multi-Channel Data Warehousing",
      "Real-Time Attribution Dashboard Kits",
      "Predictive LTV & Cohort Analytics"
    ],
    buttonText: "Deploy BI Dashboard",
    accentColor: "175, 77%, 40%" // Teal HSL
  }
];

// 4. About Timeline Milestones
export const aboutTimeline = [
  {
    year: "2016",
    title: "Inception of AURA",
    description: "Founded by three digital architects in New York with a simple mission: replace traditional marketing metrics with real revenue metrics.",
    icon: "🚀"
  },
  {
    year: "2019",
    title: "Global Headquarters Expansion",
    description: "Opened regional hubs in London and Singapore, managing international multi-currency budgets for scaling unicorn startups.",
    icon: "🌍"
  },
  {
    year: "2022",
    title: "AI & Data Engine Rollout",
    description: "Integrated custom semantic analysis models into our ad setups, resulting in a 45% reduction in CPA for clients.",
    icon: "🧠"
  },
  {
    year: "2026",
    title: "The $150M Milestone",
    description: "Surpassed $150 Million in tracked customer sales revenue generated for our active partner portfolio.",
    icon: "💎"
  }
];

// 5. Portfolio Case Studies
export const portfolioProjects = [
  {
    id: "proj1",
    client: "Apex Gear",
    industry: "E-Commerce",
    description: "Scaling a premium athletic apparel manufacturer from national distribution to global markets using predictive multi-channel advertising.",
    results: [
      "420% E-commerce Revenue Rise",
      "5.2x Average Ads ROI"
    ],
    category: "Ads",
    image: "linear-gradient(135deg, rgba(99, 102, 241, 0.45) 0%, rgba(168, 85, 247, 0.45) 100%)"
  },
  {
    id: "proj2",
    client: "Zenix Bank",
    industry: "FinTech Mobile App",
    description: "Designing a comprehensive search and download scaling strategy, capturing qualified depositors for a digital savings tool.",
    results: [
      "180k+ Depositor Installs",
      "32% Acquisition Cost Cut"
    ],
    category: "SEO",
    image: "linear-gradient(135deg, rgba(6, 182, 212, 0.45) 0%, rgba(59, 130, 246, 0.45) 100%)"
  },
  {
    id: "proj3",
    client: "Velour Luxury",
    industry: "Premium Fashion Brand",
    description: "Positioning a luxury watches merchant in the global digital landscape via custom identity redesign and content flows.",
    results: [
      "80% Average Cart Lift",
      "9.5M Digital Video Views"
    ],
    category: "Branding",
    image: "linear-gradient(135deg, rgba(236, 72, 153, 0.45) 0%, rgba(244, 63, 94, 0.45) 100%)"
  },
  {
    id: "proj4",
    client: "CloudScale Software",
    industry: "B2B Enterprise SaaS",
    description: "Engineering an organic semantic index system targeting high-intent tech terms, creating consistent enterprise leads.",
    results: [
      "220% Organic Search Growth",
      "1.2k Corporate Demo Leads"
    ],
    category: "Websites",
    image: "linear-gradient(135deg, rgba(16, 185, 129, 0.45) 0%, rgba(20, 184, 166, 0.45) 100%)"
  },
  {
    id: "proj5",
    client: "Sora Skincare",
    industry: "Organic Cosmetics",
    description: "Building an immersive influencer community across Instagram and TikTok that drove continuous social shop volume.",
    results: [
      "35k Influencer Purchases",
      "340% Traffic Spike"
    ],
    category: "Social Media",
    image: "linear-gradient(135deg, rgba(245, 158, 11) 0%, rgba(239, 68, 68, 0.45) 100%)"
  },
  {
    id: "proj6",
    client: "Aero Logistics",
    industry: "Logistics SaaS Engine",
    description: "Architecting interactive supply chain client portals integrated with targeted search ads across major ports.",
    results: [
      "140% Pipeline Scale",
      "4.6x PPC Conversion Lift"
    ],
    category: "Websites",
    image: "linear-gradient(135deg, rgba(99, 102, 241, 0.45) 0%, rgba(59, 130, 246, 0.45) 100%)"
  }
];

// 6. Statistics (7 Key Metrics)
export const statistics = [
  {
    id: "stat-projects",
    label: "Campaigns Executed",
    value: 540,
    prefix: "",
    suffix: "+",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
    </svg>`
  },
  {
    id: "stat-clients",
    label: "Active Corporate Clients",
    value: 120,
    prefix: "",
    suffix: "+",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>`
  },
  {
    id: "stat-countries",
    label: "Geographies Dominated",
    value: 22,
    prefix: "",
    suffix: "+",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>`
  },
  {
    id: "stat-roi",
    label: "Average Account ROI",
    value: 380,
    prefix: "",
    suffix: "%",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>`
  },
  {
    id: "stat-revenue",
    label: "Tracked Client Revenue",
    value: 150,
    prefix: "$",
    suffix: "M+",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"></line>
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
    </svg>`
  },
  {
    id: "stat-spend",
    label: "Annual Ad Spend Managed",
    value: 42,
    prefix: "$",
    suffix: "M+",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
      <line x1="1" y1="10" x2="23" y2="10"></line>
    </svg>`
  },
  {
    id: "stat-leads",
    label: "Qualified Leads Generated",
    value: 8.5,
    prefix: "",
    suffix: "M+",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>`
  }
];

// 7. Testimonials
export const testimonials = [
  {
    id: "t1",
    name: "Catherine Vance",
    company: "CMO, Luxa Retail Group",
    photo: "CV",
    review: "AURA Digital overhauled our entire paid social framework. Their conversion API architecture and creative testing cycles scaled our global sales volume by 4.2x in less than 9 months. They are a true partner, not just a service provider.",
    rating: 5
  },
  {
    id: "t2",
    name: "Marcus Thorne",
    company: "VP of Growth, Zenix FinTech",
    photo: "MT",
    review: "Their technical SEO work was outstanding. We were skeptical about organic growth speeds, but AURA managed to secure indexing for our key FinTech terms, driving continuous App Store installs.",
    rating: 5
  },
  {
    id: "t3",
    name: "Elena Rostova",
    company: "Founder, Sora Cosmetics",
    photo: "ER",
    review: "The custom influencer campaigns managed by AURA felt premium and completely aligned with our brand value. Their attribution dashboard let us scale high-ROI creators instantly.",
    rating: 5
  },
  {
    id: "t4",
    name: "Jonathan Wu",
    company: "CEO, CloudScale Software",
    photo: "JW",
    review: "AURA's full-funnel approach transformed our lead generation model. We went from manual sales outreach to consistent organic enterprise demo requests. Highly recommended.",
    rating: 5
  }
];

// 8. Pricing Plans (Starter, Growth, Enterprise)
export const pricingPlans = [
  {
    name: "Starter Capsule",
    priceMonthly: 990,
    priceYearly: 790,
    description: "Perfect for venture-funded startups seeking product-market fit verification.",
    features: [
      "Management of up to $5,000/mo ad budget",
      "Premium Search Engine Optimization Core Audit",
      "Weekly Attribution & Traffic Report Dashboards",
      "Dedicated Slack Communication Portal",
      "Standard Conversion Tracking API Integrations"
    ],
    buttonText: "Initiate Starter Plan",
    popular: false
  },
  {
    name: "Growth Vanguard",
    priceMonthly: 2490,
    priceYearly: 1990,
    description: "Designed for mid-market leaders ready to capture dominant digital share.",
    features: [
      "Management of up to $25,000/mo ad budget",
      "Full SEO Strategy and Editorial Content Map",
      "Custom Landing Page UI Design and CRO Audits",
      "Lifecycle Automation: Email & SMS Funnels",
      "Bi-Weekly Analytics Strategy Strategy Syncs",
      "Advanced Conversion API and Pixel Setup"
    ],
    buttonText: "Initiate Growth Plan",
    popular: true
  },
  {
    name: "Enterprise Apex",
    priceMonthly: 5990,
    priceYearly: 4790,
    description: "Borders-free full-funnel scaling solutions for global corporate networks.",
    features: [
      "Management of unlimited digital ad budgets",
      "Dedicated Custom Web System Development",
      "Full Branding & Visual Identity Redesign Systems",
      "Global PR and Authority Acquisition Pipelines",
      "Real-Time Corporate Data Warehouse Integrations",
      "Dedicated On-Demand Chief Growth Consultant"
    ],
    buttonText: "Contact Sales Exec",
    popular: false
  }
];

// 9. FAQ accordion database
export const faqs = [
  {
    id: "faq1",
    question: "How does AURA track and attribute campaign revenue?",
    answer: "We avoid reliance on basic browser cookies. Our development team builds server-side integrations utilizing Meta Conversion API, Google offline conversion imports, and direct multi-channel attribution tables in client data warehouses. This ensures a clean feedback loop on actual net sales volume."
  },
  {
    id: "faq2",
    question: "Do you require long-term binding contracts?",
    answer: "No, we believe partnership should rely on mutual growth. We operate on a rolling month-to-month agreement structure for our core services, requiring a standard 30-day exit notification window. Our success maintains our client relationships, not contractual bindings."
  },
  {
    id: "faq3",
    question: "What is your onboarding timeline for new agency partners?",
    answer: "Our standard onboarding takes 14 business days. During this window, we execute full asset connection, conversion API verification, pixel diagnostics, historical search optimization audits, custom dashboard builds, and formulate the launch media assets."
  },
  {
    id: "faq4",
    question: "Which industries does your growth marketing specialize in?",
    answer: "We focus on high-LTV business models. This predominantly includes E-commerce scale-ups, venture-backed B2B SaaS engines, FinTech digital platforms, and premium consumer lifestyle brands requiring sophisticated visual presence."
  },
  {
    id: "faq5",
    question: "How does the annual pricing discount operate?",
    answer: "By choosing our yearly billing cycle, we lock in a 20% discount on your selected service tier. This plan is billed annually at initiation and guarantees dedicated resource allocation throughout the calendar term."
  }
];

// 10. Blog Insights Articles
export const blogs = [
  {
    id: "b1",
    image: "linear-gradient(135deg, rgba(139, 92, 246, 0.5) 0%, rgba(99, 102, 241, 0.5) 100%)",
    date: "June 28, 2026",
    category: "AI Marketing",
    title: "How Large Language Models Are Restructuring B2B Search Arbitrage",
    summary: "Analyze the decline of traditional intent keywords and the rise of semantic intent optimization in B2B enterprise-level search strategies.",
    author: {
      name: "Arthur Pendelton",
      avatar: "AP"
    },
    readingTime: "6 min read"
  },
  {
    id: "b2",
    image: "linear-gradient(135deg, rgba(236, 72, 153, 0.5) 0%, rgba(139, 92, 246, 0.5) 100%)",
    date: "June 14, 2026",
    category: "Paid Advertising",
    title: "Scaling Past $10M ARR: The Death of Interest-Based Meta Targeting",
    summary: "Discover why broad audience architectures combined with creative-led categorization outperforms narrow audience filters at scale.",
    author: {
      name: "Sophia Martinez",
      avatar: "SM"
    },
    readingTime: "5 min read"
  },
  {
    id: "b3",
    image: "linear-gradient(135deg, rgba(6, 182, 212, 0.5) 0%, rgba(16, 185, 129, 0.5) 100%)",
    date: "May 29, 2026",
    category: "Data & Analytics",
    title: "The Cookieless Future: Server-Side Conversion APIs Explained",
    summary: "A practical guide for corporate engineering teams configuring secure server environments to bypass client-side cookie blockades.",
    author: {
      name: "Derrick Vance",
      avatar: "DV"
    },
    readingTime: "8 min read"
  }
];

// 11. Contact Details
export const contactInfo = [
  {
    id: "c-phone",
    type: "Phone",
    value: "+1 (800) 555-AURA",
    subtext: "Mon - Fri, 9am - 6pm EST",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>`
  },
  {
    id: "c-email",
    type: "Email",
    value: "partners@aura.agency",
    subtext: "Expect response within 4 hours",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
      <polyline points="22,6 12,13 2,6"></polyline>
    </svg>`
  },
  {
    id: "c-address",
    type: "Headquarters",
    value: "85 Broad St, New York, NY",
    subtext: "Floor 28, Executive Suite",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>`
  },
  {
    id: "c-hours",
    type: "Consultation Hours",
    value: "Mon - Fri: 9:00 AM - 6:00 PM",
    subtext: "Closed Weekends & Holidays",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>`
  }
];

// 12. Skills / Channel Expertise
export const skillsData = [
  { label: "SEO Architecture & Search Entities", percentage: 96 },
  { label: "Meta & Google Paid Traffic Arbitrage", percentage: 98 },
  { label: "High-Performance Analytics Engineering", percentage: 94 },
  { label: "Visual Identity & Brand Architecture", percentage: 90 }
];
