import React, { useState } from 'react';
import {
  ArrowRight, Mail, Menu, X, CheckCircle, Layers,
  Server, Database, Shield, Github, Linkedin,
  Youtube, MapPin, Play, BookOpen
} from 'lucide-react';

const EV_CHARGING_PLAYLIST_URL = 'https://www.youtube.com/playlist?list=PLGIYgfGOuJfM';
const EV_CHARGING_EPISODE_1_URL = 'https://www.youtube.com/watch?v=M53ejCLtMdM';
const INITIAL_VISIBLE_EPISODES = 4;
const EPISODE_LOAD_INCREMENT = 4;

function XBrandIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        fill="currentColor"
        d="M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9Zm-1.3 19.4h2L6.5 3.2H4.3l13.3 17.4Z"
      />
    </svg>
  );
}

const ARCHITECTURE_PLAYLISTS = [
  {
    id: 'ev-charging-platform',
    title: 'EV Charging Platform',
    label: 'System Design Series',
    status: 'Now playing',
    description:
      'Designing an EV charging platform across requirements, charger commissioning, OCPP integration, reliability, and operating boundaries.',
    image: '/series/ev-charging-platform/playlist_thumbnail.webp',
    url: EV_CHARGING_PLAYLIST_URL,
    focus: ['Architecture', 'Workflows', 'Reliability', 'OCPP'],
    episodes: [
      {
        n: 1,
        title: 'Understanding the EV Charging Platform',
        description: 'Business requirements, actors, system boundaries, constraints, and external systems.',
        image: '/series/ev-charging-platform/episode1_thumbnail.webp',
        url: EV_CHARGING_EPISODE_1_URL,
        tags: ['Requirements', 'Boundaries']
      },
      {
        n: 2,
        title: 'Installing and Onboarding a Charging Station',
        description: 'Register a site, install an OEM charger, configure OCPP, verify the device, and publish EVSEs.',
        image: '/series/ev-charging-platform/episode2_thumbnail.webp',
        url: 'https://www.youtube.com/watch?v=1GM0a1aIFL4',
        tags: ['Commissioning', 'OCPP']
      },
      {
        n: 3,
        title: 'How Drivers Discover Available Chargers',
        description: 'Find nearby stations, view connectors, check live availability, pricing, compatibility, and navigation.',
        tags: ['Discovery', 'Availability'],
        comingSoon: true
      },
      {
        n: 4,
        title: 'Starting a Charging Session',
        description: 'Scan an EVSE QR code or select a charger, authenticate, choose payment, and request charging.',
        tags: ['Sessions', 'Payment'],
        comingSoon: true
      },
      {
        n: 5,
        title: 'Live Charging and Telemetry',
        description: 'Trace meter values, status updates, OCPP gateway flow, telemetry storage, and live driver progress.',
        tags: ['Telemetry', 'OCPP'],
        comingSoon: true
      },
      {
        n: 6,
        title: 'Ending the Session and Processing Payment',
        description: 'Handle termination, final meter readings, cost calculation, capture, receipts, and operational updates.',
        tags: ['Billing', 'Records'],
        comingSoon: true
      },
      {
        n: 7,
        title: 'Designing for Failures and Resilience',
        description: 'Plan for outages, offline chargers, duplicates, payment interruptions, delayed telemetry, and reconciliation.',
        tags: ['Reliability', 'Recovery'],
        comingSoon: true
      },
      {
        n: 8,
        title: 'The Complete Architecture, Stack and Engineering Team',
        description: 'Bring the gateway, services, databases, events, deployment stack, and engineering roles together.',
        tags: ['Architecture', 'Team'],
        comingSoon: true
      }
    ]
  }
];

const NAV_ITEMS = ['About', 'Series', 'Builds', 'Experience', 'Capabilities', 'Ideas'];

const BUILDS = [
  {
    title: 'FocusLane',
    url: 'https://focuslane.princeomonu.com/',
    type: 'Personal build',
    summary: 'A schedule management tool with AI assistance for planning, prioritising, and managing focused work.',
    tags: ['Scheduling', 'AI assistance', 'Productivity']
  },
  {
    title: 'Wiggly',
    url: 'https://wiggly.princeomonu.com/',
    type: 'Personal build',
    summary: 'A diagram management tool for creating, organising, and working with visual system diagrams.',
    tags: ['Diagrams', 'Knowledge work', 'Visual tools']
  },
  {
    title: 'fscope',
    url: 'https://fscope.princeomonu.com/',
    type: 'Personal build',
    summary: 'A local-first workflow viewer for software teams to understand codebases, workflows, stations, and implementation intent.',
    tags: ['Codebase understanding', 'Workflows', 'CLI']
  },
  {
    title: 'IssueTask',
    url: 'https://issuetask.com',
    type: 'Product build',
    summary: 'A project management tool for teams to track issues, tasks, ownership, and delivery progress in one workspace.',
    tags: ['Project management', 'Issues', 'Teams']
  },
  {
    title: 'SIRz',
    url: 'https://sirz.ai',
    type: 'Platform build',
    summary: 'An AI marketing infrastructure platform for brand content, automation, funnels, and campaign operations.',
    tags: ['AI', 'Marketing', 'Automation']
  },
  {
    title: 'Movara',
    url: 'https://movara.ng',
    type: 'Client build',
    summary: 'A hyperlocal food delivery platform for Nigeria, connecting customers, restaurants, and riders on one real-time operating system.',
    tags: ['Food delivery', 'Marketplace', 'Real-time']
  },
  {
    title: 'PulseNet Africa',
    url: 'https://pulsenetafrica.com',
    type: 'Client build',
    summary: 'A public-facing platform for a regional health network, built to communicate mission, membership, and program work.',
    tags: ['Public health', 'Content', 'Platform']
  }
];

// Capabilities Matrix
const CAPABILITIES = [
  {
    title: 'Software Architecture',
    icon: Layers,
    skills: ['System decomposition', 'Domain boundaries', 'Distributed systems', 'Data flow design', 'Offline-first architecture']
  },
  {
    title: 'Backend and Data',
    icon: Server,
    skills: ['Service design', 'API architecture', 'Data modelling', 'PostgreSQL', 'Reliability and performance']
  },
  {
    title: 'Platform Engineering',
    icon: Database,
    skills: ['Linux', 'Containers', 'Networking', 'Deployment', 'Observability and recovery']
  },
  {
    title: 'Technical Leadership',
    icon: Shield,
    skills: ['Technical strategy', 'Team leadership', 'Architecture reviews', 'Requirement clarification', 'Mentoring and delivery']
  }
];

// Experience Timeline
const EXPERIENCES = [
  {
    role: 'Business Automation & Systems Lead',
    company: 'Premium Power Solutions Limited',
    companyUrl: 'https://premiumpower.org/',
    period: 'Feb 2026 — Present',
    location: 'Lagos State, Nigeria · Remote',
    type: 'Full-time',
    summary:
      'Architecting and building the software, automation, and digital systems supporting operations across a power solutions company.',
    contributions: [
      'Built a multi-platform business system on a shared Convex backend spanning an admin portal, public website, and field operations mobile app.',
      'Designed the unified data model and workflows for customers, technicians, rentals, service requests, invoicing, payments, and role-based access.',
      'Implemented multi-stage service operations, BudPay payment integration, AI-assisted quote generation, and a customer booking assistant.',
      'Built internal rental, inventory, billing, and performance systems using Zoho Sheet and Excel.',
      'Designed reliable operational dashboards and tooling within spreadsheet performance and compatibility constraints.',
      'Translate business operations into maintainable software systems, workflows, and internal tools.'
    ]
  },
  {
    role: 'Chief Technology Officer',
    company: 'KadMap',
    companyUrl: 'https://kadmap.com/',
    period: 'Jul 2022 — Nov 2025',
    location: 'Abuja, Federal Capital Territory, Nigeria · On-site',
    type: 'Full-time',
    summary:
      'Owned the technical direction and led the architecture and development of KadMap, an offline-first enterprise computing platform for secure application deployment, data management, and collaboration in constrained network environments.',
    contributions: [
      'Defined the architecture across identity, licensing, workspaces, deployment, storage, logging, device management, and infrastructure operations.',
      'Designed secure local connectivity using WireGuard, controlled networking, and split DNS.',
      'Architected the device lifecycle covering registration, activation, licensing, updates, rollback, and recovery.',
      'Led the design of an A/B operating-system update process using RAUC.',
      'Established service boundaries across backend, client, infrastructure, and system components.',
      'Translated product requirements into technical roadmaps and led engineering execution while remaining hands-on.',
      'Core platform built primarily in Go, with supporting components in TypeScript, Shell, and C.'
    ]
  },
  {
    role: 'Product & Engineering Lead',
    company: 'La Chariz Groups',
    companyUrl: 'https://lacharizgroup.com/',
    period: 'Aug 2024 — Jan 2025',
    type: 'Leadership',
    summary: 'Led backend and frontend teams delivering production web platforms across education, real estate, and sports management.',
    contributions: [
      'Translated business goals and product requirements into clear technical priorities, delivery plans, and implementation scopes.',
      'Coordinated frontend and backend engineers across multiple products and concurrent delivery cycles.',
      'Reviewed system designs, technical approaches, and implementation progress to maintain quality and architectural consistency.',
      'Worked across product, design, engineering, and business stakeholders to clarify requirements and resolve delivery risks.',
      'Defined feature priorities, acceptance criteria, release goals, and team responsibilities.',
      'Supported engineers through planning, technical decision-making, reviews, testing, and production delivery.',
      'Helped establish reusable patterns and shared engineering practices across the product portfolio.',
      'Maintained alignment between product direction, technical constraints, team capacity, and business outcomes.'
    ]
  },
  {
    role: 'Lead Software Engineering Instructor',
    company: 'Bravort Institute',
    companyUrl: 'https://bravort.com/',
    period: 'Aug 2024 — Jan 2025',
    type: 'Teaching',
    summary:
      'Teaching advanced software engineering topics to technical cohorts, bridging foundational theory with real-world system design and production engineering.',
    contributions: [
      'Designed and delivered practical instruction across backend engineering, software architecture, databases, APIs, and system design.',
      'Helped learners understand how production systems are structured, how data moves, and how technical decisions affect reliability and maintainability.',
      'Translated complex engineering concepts into clear mental models, examples, and implementation exercises.',
      'Guided learners through project architecture, code reviews, debugging, and technical decision-making.',
      'Mentored developers on moving from feature implementation toward stronger engineering judgment.',
      'Connected classroom concepts to real production concerns such as scalability, failure handling, security, deployment, and long-term system evolution.',
      'Supported curriculum development and improved the structure of technical learning materials.'
    ]
  },
  {
    role: 'Technical Project Manager',
    company: 'Talstrike',
    companyUrl: 'https://talstrike.com/',
    period: 'Feb 2025 — Mar 2026',
    location: 'Maryland, USA · Remote',
    type: 'Part-time',
    summary:
      'Managed technical delivery for a sports opportunity platform helping athletes, players, and coaches connect with teams, scouts, and opportunities worldwide.',
    contributions: [
      'Coordinated project execution across team members, priorities, and delivery timelines.',
      'Assigned tasks, clarified ownership, and tracked implementation progress across active workstreams.',
      'Led recurring meetings to align stakeholders, surface blockers, and keep delivery moving.',
      'Translated product and operational needs into practical tasks for the technical team.',
      'Supported communication between product, technical, and business stakeholders.'
    ]
  },
  {
    role: 'Senior Lead Software Engineer',
    company: 'Klosters Energy Services',
    companyUrl: 'https://klostersenergy.com/',
    period: 'Sep 2020 — Nov 2022',
    location: 'Abuja, Nigeria',
    type: 'Full-time',
    summary: 'Designed and led development of a Real-Time Asset Integrity Management platform for oil and gas production facilities.',
    contributions: [
      'Led delivery of asset-integrity software for production facilities, equipment, inspections, maintenance activities, and operational risk tracking.',
      'Coordinated technical planning, implementation, code reviews, debugging, deployment, and long-term system maintenance.',
      'Contributed to architectural and database decisions for a domain-heavy enterprise application.'
    ]
  },
  {
    role: 'Software Engineer',
    company: 'Klosters Energy Services',
    companyUrl: 'https://klostersenergy.com/',
    period: 'Feb 2018 — Sep 2020',
    type: 'Full-time',
    summary:
      'Designed and led the development of a Real-Time Asset Integrity Management system for monitoring equipment, inspections, maintenance activities, and operational risks across oil and gas production facilities.',
    contributions: [
      'Translated complex asset-integrity and operational requirements into maintainable software workflows and data models.',
      'Designed backend services and APIs supporting facility assets, inspections, maintenance records, integrity assessments, and operational reporting.',
      'Modelled relationships between production facilities, equipment, components, inspection findings, risks, and corrective actions.',
      'Led technical implementation and coordinated engineering work across backend and user-facing application components.',
      'Built tools that improved the capture, organisation, and visibility of asset-integrity information.',
      'Worked closely with domain stakeholders to convert engineering processes and industry terminology into usable software.'
    ]
  },
  {
    role: 'System Engineer',
    period: '2012 — 2018',
    type: 'Systems',
    summary: 'Built and maintained a VTU platform supporting airtime, data purchases, and automated bill payments.',
    contributions: [
      'Maintained systems for airtime, data, and bill-payment workflows.',
      'Supported automated transaction processing and day-to-day platform reliability.'
    ]
  }
];

// Ideas & Writing
const ARTICLES = [
  {
    slug: 'how-to-design-an-ev-charging-platform-requirements-constraints-architecture',
    title: 'How to Design an EV Charging Platform: Requirements, Constraints & Architecture',
    type: 'Article',
    readTime: '7 min read',
    category: 'Architecture Beyond the Diagram',
    image: '/article_thumbnail.png',
    youtubeUrl: EV_CHARGING_EPISODE_1_URL,
    premise:
      'Episode 1 establishes the domain, requirements, and initial architecture for a commercial EV charging platform.',
    intro: [
      'Software becomes more interesting when it has to control hardware in the physical world.',
      'That is the world I am exploring through a commercial EV charging platform.',
      'I am designing the platform as a system-design series, following how software, physical charging equipment, cloud infrastructure and human operations come together to create a service drivers can actually use.',
      'Each episode will focus on one part of the platform, from charger onboarding and charging sessions to payments, telemetry, reliability and production operations.',
      'Episode 1 establishes the domain, requirements and initial architecture.'
    ],
    sections: [
      {
        heading: 'What are we designing?',
        paragraphs: [
          'The focus of the series is the software platform around a commercial EV charging network.',
          'It is not about manufacturing chargers or designing the electrical hardware inside them.',
          'The platform sits around that hardware and makes it usable.'
        ],
        listIntro: 'It allows:',
        bullets: [
          'Drivers to find chargers, start sessions and make payments',
          'Technicians to install, configure and test charging equipment',
          'Operators to manage sites and monitor the charging network',
          'Charging stations to send events and receive commands',
          'External providers to handle payments and notifications'
        ],
        closing: 'The platform connects people, cloud software and physical machines.'
      },
      {
        heading: 'The basic charging journey',
        paragraphs: [
          'A simplified driver journey looks like this:',
          'Driver arrives at a charging site -> connects the vehicle -> opens the application -> starts a charging session -> pays -> platform tracks the session -> driver is notified when it ends',
          'This journey gives us the first set of platform responsibilities.',
          'The system needs client applications, backend services, charger communication, data storage and external integrations.'
        ]
      },
      {
        heading: 'The client applications',
        paragraphs: [
          'The platform has three main software surfaces.',
          'Driver application: used to discover charging locations, view availability, start and stop sessions, make payments, and monitor charging progress.',
          'Technician portal: used to register charging equipment, configure chargers, and run installation and commissioning tests.',
          'Operator portal: used to create and manage charging sites, monitor equipment, manage tariffs and availability, and coordinate technicians.',
          'These applications serve different users, but they all communicate with the same platform core.'
        ]
      },
      {
        heading: 'How chargers reach the platform',
        paragraphs: [
          'Not every charger integrates in the same way.',
          'An OCPP-native charger can connect directly to the platform through an OCPP gateway over WebSockets.',
          'Charging Station -> OCPP Gateway -> Platform',
          'Some chargers remain behind the manufacturer’s platform.',
          'In that case, the integration may look like: Charging Station -> OEM Platform -> API or Webhook -> Platform',
          'Both paths allow the charger to participate in the platform, but they provide different levels of control and visibility.'
        ]
      },
      {
        heading: 'Event processing',
        paragraphs: [
          'Charging stations can produce frequent events, including heartbeats, status updates, meter values, health information and raw OCPP messages.',
          'An event broker sits between charger communication and the rest of the platform.',
          'It helps buffer device traffic and allows operational processing and telemetry processing to remain separate.'
        ]
      },
      {
        heading: 'Operational data and telemetry',
        paragraphs: [
          'The platform also has two different data workloads.',
          'The operational database stores users, charging sites, configuration, transactions, payments and charging-session records.',
          'The telemetry database stores heartbeats, charger status history, meter values, health events and raw charger communication.',
          'Operational records and high-frequency machine data serve different purposes, so the architecture treats them separately.'
        ]
      },
      {
        heading: 'The initial architecture',
        paragraphs: [
          'The first version of the platform includes a driver application, technician portal, operator portal, platform backend, OCPP gateway, event broker, operational database, telemetry database, payment provider, notification provider, OEM integration path and physical charging stations.',
          'This gives us the foundation for the rest of the series.',
          'The goal of Episode 1 is not to finalise every service or implementation detail.',
          'It is to understand the domain and establish the main boundaries of the system.'
        ]
      },
      {
        heading: 'What comes next?',
        paragraphs: [
          'Now that the platform architecture exists, the next question is:',
          'How does a physical charger become registered, connected, tested and active inside the platform?',
          'That is where Episode 2 begins.'
        ]
      }
    ]
  }
];

const IDEAS = [
  {
    ...ARTICLES[0],
    url: `/articles/${ARTICLES[0].slug}`
  },
  {
    title: 'EV Charging Platform System Design Series',
    type: 'YouTube Series',
    premise: 'Designing an EV charging platform through requirements, workflows, OCPP, reliability, and system boundaries.',
    readTime: 'Series',
    category: 'Architecture Beyond the Diagram',
    image: '/series/ev-charging-platform/playlist_thumbnail.webp',
    url: EV_CHARGING_PLAYLIST_URL
  }
];

function ArticlePage({ article }) {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-zinc-900 font-sans selection:bg-[#78826F] selection:text-white">
      <header className="border-b border-zinc-200 bg-[#FDFBF7]/95 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded bg-[#4F5849] flex items-center justify-center font-bold text-white text-lg group-hover:bg-[#3D4537] transition-colors">
              PO
            </div>
            <span className="font-bold tracking-tight text-xl hidden sm:block">PrinceOmonu</span>
          </a>

          <a href="/#ideas" className="inline-flex items-center gap-2 text-sm font-bold text-[#4F5849] hover:underline">
            Back to ideas
            <ArrowRight className="w-4 h-4 rotate-180 order-first" />
          </a>
        </div>
      </header>

      <main>
        <article className="max-w-5xl mx-auto px-6 py-12 md:py-20">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-[#F4F1EA] text-[#4F5849] px-3 py-1 rounded-full border border-zinc-200">
                {article.category}
              </span>
              <span className="text-xs font-mono text-zinc-400">{article.readTime}</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-[1.05]">
              {article.title}
            </h1>
            <p className="text-zinc-600 text-lg leading-relaxed font-medium mt-6">
              {article.premise}
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-zinc-200 bg-[#F4F1EA] shadow-sm">
            <img
              src={article.image}
              alt={`${article.title} thumbnail`}
              width="1672"
              height="941"
              className="w-full h-auto"
              decoding="async"
              fetchPriority="high"
            />
          </div>

          <div className="grid lg:grid-cols-[1fr_220px] gap-12 mt-12">
            <div className="prose-content space-y-10">
              <section className="space-y-5 text-zinc-700 text-base md:text-lg leading-relaxed font-medium">
                {article.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>

              {article.sections.map((section) => (
                <section key={section.heading} className="space-y-5">
                  <h2 className="text-2xl md:text-3xl font-black tracking-tight text-zinc-950">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-zinc-700 text-base md:text-lg leading-relaxed font-medium">
                      {paragraph}
                    </p>
                  ))}

                  {section.listIntro && (
                    <p className="text-zinc-700 text-base md:text-lg leading-relaxed font-medium">
                      {section.listIntro}
                    </p>
                  )}

                  {section.bullets && (
                    <ul className="space-y-3">
                      {section.bullets.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-zinc-700 text-base md:text-lg leading-relaxed font-medium">
                          <CheckCircle className="w-5 h-5 text-[#4F5849] shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.closing && (
                    <p className="text-zinc-700 text-base md:text-lg leading-relaxed font-medium">
                      {section.closing}
                    </p>
                  )}
                </section>
              ))}
            </div>

            <aside className="lg:sticky lg:top-8 h-fit bg-[#2D3328] text-white border border-[#3D4537] rounded-2xl p-6 space-y-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#A8B59E] mb-2">Watch Episode 1</p>
                <h2 className="text-xl font-black leading-tight">Requirements, constraints and architecture</h2>
              </div>
              <a
                href={article.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 bg-[#78826F] hover:bg-[#8A9581] text-white font-bold text-sm px-5 py-3 rounded-full transition-colors"
              >
                Open video
                <Play className="w-4 h-4 fill-current" />
              </a>
            </aside>
          </div>
        </article>
      </main>
    </div>
  );
}

export default function App() {
  const articlePath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const activeArticle = ARTICLES.find((article) => articlePath === `/articles/${article.slug}`);

  if (activeArticle) {
    return <ArticlePage article={activeArticle} />;
  }

  return <HomePage />;
}

function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visibleEpisodeCounts, setVisibleEpisodeCounts] = useState(() =>
    Object.fromEntries(
      ARCHITECTURE_PLAYLISTS.map((playlist) => [playlist.id, INITIAL_VISIBLE_EPISODES])
    )
  );

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    enquiryType: 'Staff or lead engineering role',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError('');

    const turnstileToken = e.target.querySelector('[name="cf-turnstile-response"]')?.value;

    if (!turnstileToken) {
      setFormError('Please complete the security check.');
      setFormLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, turnstileToken }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to send message');
      }

      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({ name: '', email: '', enquiryType: 'Staff or lead engineering role', message: '' });
      }, 3000);
    } catch (err) {
      setFormError(err.message || 'Something went wrong. Please try again or email me directly.');
    } finally {
      setFormLoading(false);
    }
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-zinc-900 font-sans selection:bg-[#78826F] selection:text-white">

      {/* 1. HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={() => scrollToSection('top')} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded bg-[#4F5849] flex items-center justify-center font-bold text-white text-lg group-hover:bg-[#3D4537] transition-colors">
              PO
            </div>
            <span className="font-bold tracking-tight text-xl hidden sm:block">PrinceOmonu</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10 text-base font-bold">
            {NAV_ITEMS.map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-zinc-700 hover:text-[#4F5849] transition-colors"
              >
                {item}
              </button>
            ))}
            <a href="https://eg9s59jicl.ufs.sh/f/THHO6iJF1C0ZWWB3M4v0RQ6cnL9s4X7VpS8gtE5AON1D2Jvh" target="_blank" rel="noreferrer" className="text-zinc-700 hover:text-[#4F5849] transition-colors">
              Resume
            </a>
          </nav>

          {/* Primary CTA */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-[#4F5849] hover:bg-[#3D4537] text-white font-bold text-sm px-6 py-3 rounded-full transition-colors"
            >
              Start a conversation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-black"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-[#FDFBF7] border-b border-zinc-200 px-6 py-4 space-y-4 shadow-xl">
            {NAV_ITEMS.map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left py-2 text-lg font-bold"
              >
                {item}
              </button>
            ))}
            <a href="https://eg9s59jicl.ufs.sh/f/THHO6iJF1C0ZWWB3M4v0RQ6cnL9s4X7VpS8gtE5AON1D2Jvh" target="_blank" rel="noreferrer" className="block w-full text-left py-2 text-lg font-bold">
              Resume
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full bg-[#4F5849] text-white font-bold text-lg px-6 py-4 rounded-full mt-4"
            >
              Start a conversation
            </button>
          </div>
        )}
      </header>

      <main id="top" className="pt-20">

        {/* 2. HERO */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.05] mb-6">
              Staff Software Engineer.
            </h1>

            <p className="text-zinc-600 text-base md:text-lg max-w-lg font-medium mb-8">
              I design and lead the delivery of complex backend and platform systems — especially where reliability, operational constraints, and unclear requirements make the problem difficult.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              <button
                onClick={() => scrollToSection('experience')}
                className="w-full sm:w-auto bg-[#4F5849] hover:bg-[#3D4537] text-white font-bold px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2 text-lg group shadow-sm"
              >
                View experience
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto bg-[#F0EDE6] hover:bg-[#E8E3D8] text-zinc-900 font-bold px-8 py-4 rounded-full transition-all text-lg"
              >
                Start a conversation
              </button>
            </div>

            <div className="flex items-center gap-5 mt-8 text-zinc-500">
              <a href="https://github.com/princeomonu" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[#4F5849] transition-colors"><Github className="w-5 h-5" /></a>
              <a href="https://linkedin.com/in/princeomonu" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[#4F5849] transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="https://x.com/twittn_prince" target="_blank" rel="noreferrer" aria-label="X" className="hover:text-[#4F5849] transition-colors"><XBrandIcon className="w-4 h-4" /></a>
              <a href="https://www.youtube.com/@princeomonu" target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-[#4F5849] transition-colors"><Youtube className="w-5 h-5" /></a>
              <a href="mailto:hello@princeomonu.com" aria-label="Email" className="hover:text-[#4F5849] transition-colors"><Mail className="w-5 h-5" /></a>
            </div>
          </div>

          <div className="order-1 md:order-2 relative px-4 md:px-0">
            <div className="absolute inset-0 bg-[#E8E3D8] rounded-3xl transform rotate-3 scale-105 z-0"></div>
            <div className="relative z-10 overflow-hidden rounded-3xl shadow-2xl bg-[#E8E3D8] flex items-end justify-center min-h-[460px] md:min-h-[580px]">
              <img
                src="/images/prince-hero-720.webp"
                srcSet="/images/prince-hero-480.webp 480w, /images/prince-hero-720.webp 720w, /images/prince-hero-948.webp 948w"
                sizes="(min-width: 768px) 46vw, calc(100vw - 48px)"
                alt="Prince Omonu"
                width="948"
                height="1444"
                decoding="async"
                fetchPriority="high"
                className="w-full h-[460px] md:h-[580px] object-cover object-top transition-all duration-500 hover:scale-[1.02]"
              />
            </div>
            <div className="absolute -bottom-6 -left-2 md:-left-8 z-20 bg-[#2D3328] text-white p-6 rounded-2xl shadow-xl flex items-center gap-6 border border-[#3D4537]">
              <div>
                <div className="text-[10px] font-bold text-[#A8B59E] uppercase tracking-widest mb-1">Experience</div>
                <div className="text-3xl font-black">10+ YRS</div>
              </div>
              <div className="w-px h-12 bg-[#3D4537]"></div>
              <div>
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Base</div>
                <div className="text-lg font-bold">Abuja, Nigeria</div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. EXPERTISE STRIP */}
        <div className="border-y border-zinc-200 bg-[#F4F1EA] py-6 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-2 md:gap-3">
            {['Software Architect', 'Backend Systems', 'Data Modelling', 'Engineering Lead', 'Platform Engineering'].map((item) => (
              <span key={item} className="inline-block border border-[#78826F]/30 text-[#4F5849] bg-white/60 rounded-full px-3.5 py-1.5 text-xs md:text-sm font-semibold tracking-wide">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* 4. ARCHITECTURE BEYOND THE DIAGRAM */}
        <section id="series" className="max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">— Architecture Beyond the Diagram</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">System design series.</h2>
            <p className="text-zinc-600 text-base font-medium">
              Practical architecture playlists on real platform problems. Current releases are shown here, with room for future series as they come online.
            </p>
          </div>

          <div className="space-y-10">
            {ARCHITECTURE_PLAYLISTS.map((playlist) => (
              <article key={playlist.id} className="bg-[#2D3328] text-white rounded-3xl overflow-hidden border border-[#3D4537] shadow-xl">
                <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                  <a
                    href={playlist.url}
                    target="_blank"
                    rel="noreferrer"
                    className="relative block min-h-[240px] bg-[#1E221A] group"
                    aria-label={`Watch ${playlist.title} on YouTube`}
                  >
                    <img
                      src={playlist.image}
                      alt={`${playlist.title} playlist thumbnail`}
                      width="1200"
                      height="675"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="h-14 w-14 rounded-full bg-white text-[#2D3328] flex items-center justify-center shadow-xl">
                        <Play className="w-6 h-6 fill-current translate-x-0.5" />
                      </div>
                    </div>
                  </a>

                  <div className="p-7 md:p-9 flex flex-col justify-between gap-7">
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border text-[#A8B59E] bg-[#4F5849]/30 border-[#4F5849]">
                          {playlist.status}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border text-zinc-300 bg-[#1E221A] border-[#4F5849]/40">
                          {playlist.label}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-3xl md:text-4xl font-black tracking-tighter">{playlist.title}</h3>
                        <p className="text-zinc-300 text-sm leading-relaxed mt-3">{playlist.description}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {playlist.focus.map((item) => (
                          <span key={item} className="text-xs font-bold px-3 py-2 rounded-lg bg-[#1E221A] text-zinc-200 border border-[#4F5849]/40">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={playlist.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-fit items-center gap-2 bg-[#78826F] hover:bg-[#8A9581] text-white font-bold text-sm px-5 py-3 rounded-full transition-colors"
                    >
                      Watch playlist
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="bg-[#1E221A] border-t border-[#3D4537] p-4 md:p-5">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {playlist.episodes.slice(0, visibleEpisodeCounts[playlist.id] ?? INITIAL_VISIBLE_EPISODES).map((episode) => {
                      const isReleased = Boolean(episode.url);
                      const cardClassName = [
                        'group grid grid-cols-[88px_1fr] sm:grid-cols-1 gap-3 rounded-xl p-3 border transition-colors',
                        isReleased
                          ? 'bg-[#2D3328] border-[#3D4537] hover:border-[#78826F]'
                          : 'bg-[#252A21] border-[#3D4537]/80 opacity-90 cursor-default'
                      ].join(' ');
                      const episodeCard = (
                        <>
                          <div className="aspect-video rounded-lg bg-[#F4F1EA] overflow-hidden">
                            {isReleased ? (
                              <img
                                src={episode.image}
                                alt={`${episode.title} thumbnail`}
                                width="700"
                                height="394"
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                            ) : (
                              <div className="h-full w-full bg-[#373E31] text-[#A8B59E] flex flex-col items-center justify-center gap-2 border border-[#4F5849]/40">
                                <BookOpen className="w-5 h-5" />
                                <span className="text-[9px] font-black uppercase tracking-widest">Coming soon</span>
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-[10px] font-black font-mono text-[#A8B59E]">
                              <span>EP {String(episode.n).padStart(2, '0')}</span>
                              {isReleased ? (
                                <BookOpen className="w-3.5 h-3.5 text-zinc-500" />
                              ) : (
                                <span className="rounded-full border border-[#4F5849]/60 bg-[#1E221A] px-2 py-0.5 text-[8px] font-black uppercase tracking-widest text-zinc-300">
                                  Coming soon
                                </span>
                              )}
                            </div>
                            <h4 className="text-sm font-black leading-tight mt-1">{episode.title}</h4>
                            <p className="text-zinc-400 text-xs leading-snug mt-1 line-clamp-2">{episode.description}</p>
                            <div className="hidden md:flex flex-wrap gap-1 mt-2">
                              {episode.tags.map((tag) => (
                                <span key={tag} className="text-[9px] font-bold uppercase tracking-widest bg-[#1E221A] text-zinc-300 px-2 py-0.5 rounded-full border border-[#4F5849]/40">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </>
                      );

                      return isReleased ? (
                        <a
                          key={episode.n}
                          href={episode.url}
                          target="_blank"
                          rel="noreferrer"
                          className={cardClassName}
                        >
                          {episodeCard}
                        </a>
                      ) : (
                        <div
                          key={episode.n}
                          className={cardClassName}
                          aria-label={`${episode.title} coming soon`}
                        >
                          {episodeCard}
                        </div>
                      );
                    })}
                  </div>
                  {(visibleEpisodeCounts[playlist.id] ?? INITIAL_VISIBLE_EPISODES) < playlist.episodes.length && (
                    <div className="flex justify-center pt-5">
                      <button
                        type="button"
                        onClick={() => {
                          setVisibleEpisodeCounts((current) => {
                            const currentCount = current[playlist.id] ?? INITIAL_VISIBLE_EPISODES;
                            return {
                              ...current,
                              [playlist.id]: Math.min(
                                currentCount + EPISODE_LOAD_INCREMENT,
                                playlist.episodes.length
                              )
                            };
                          });
                        }}
                        className="inline-flex items-center gap-2 rounded-full border border-[#4F5849]/60 bg-[#2D3328] px-5 py-3 text-sm font-bold text-zinc-100 transition-colors hover:border-[#78826F] hover:bg-[#373E31]"
                      >
                        Load more episodes
                        <span className="rounded-full bg-[#1E221A] px-2 py-0.5 text-[10px] font-black text-[#A8B59E]">
                          +{playlist.episodes.length - (visibleEpisodeCounts[playlist.id] ?? INITIAL_VISIBLE_EPISODES)}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. HOW I WORK */}
        <section className="bg-[#2D3328] text-white py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16 max-w-2xl">
              <p className="text-sm font-bold text-[#A8B59E] uppercase tracking-widest mb-2">— Process</p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter">How I turn difficult problems into working systems.</h2>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Understand the problem', desc: 'Users, constraints, failure cases, expected outcomes.' },
                { step: '02', title: 'Model the system', desc: 'Boundaries, workflows, data movement, dependencies.' },
                { step: '03', title: 'Lead implementation', desc: 'Architecture into priorities, decisions, and delivery.' },
                { step: '04', title: 'Test assumptions', desc: 'Inspect failures, improve operability, evolve.' }
              ].map((item, i) => (
                <div key={i} className="bg-[#373E31] border border-[#4F5849]/50 p-8 rounded-2xl space-y-4">
                  <div className="text-3xl font-black font-mono text-[#A8B59E]">{item.step}</div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-zinc-300 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. SELECTED BUILDS */}
        <section id="builds" className="max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-5">
            <div className="max-w-3xl">
              <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">— Selected Builds</p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter">Apps, platforms, and client products.</h2>
            </div>
            <p className="text-zinc-500 max-w-md text-sm font-medium">
              Product and client builds spanning tools, platforms, marketplaces, and public-facing systems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {BUILDS.map((build) => (
              <a
                key={build.title}
                href={build.url}
                target="_blank"
                rel="noreferrer"
                className="group bg-[#F4F1EA] border border-zinc-200 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-[#78826F]/50 transition-all flex flex-col justify-between min-h-[260px]"
              >
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-white text-[#4F5849] px-3 py-1.5 rounded-full border border-zinc-200">
                      {build.type}
                    </span>
                    <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#4F5849] group-hover:translate-x-1 transition-all shrink-0 mt-1" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-black tracking-tight">{build.title}</h3>
                    <p className="text-zinc-600 text-sm leading-relaxed mt-3">{build.summary}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-8">
                  {build.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-widest bg-white/70 text-zinc-600 px-2.5 py-1 rounded border border-zinc-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 7. CAPABILITIES */}
        <section id="capabilities" className="max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="mb-16">
            <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">— Capabilities</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter">Technical depth & leadership scope.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <div key={i} className="bg-[#F4F1EA] border border-zinc-200 p-8 rounded-3xl space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#4F5849] text-white flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-black">{cap.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cap.skills.map((skill, j) => (
                      <span key={j} className="text-xs font-bold px-3.5 py-2 bg-white text-zinc-700 rounded-lg border border-zinc-200 shadow-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 8. EXPERIENCE */}
        <section id="experience" className="bg-[#F4F1EA] py-24 md:py-32 border-y border-zinc-200">
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-16">
              <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">— Experience</p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter">Experience across architecture, engineering, and leadership.</h2>
            </div>

            <div className="space-y-8">
              {EXPERIENCES.map((exp, i) => (
                <div key={i} className="bg-white border border-zinc-200 p-10 rounded-3xl space-y-5 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest bg-[#E8E3D8] text-[#4F5849] px-3 py-1.5 rounded-full">
                        {exp.type}
                      </span>
                      <h3 className="text-3xl font-black mt-3">{exp.role}</h3>
                      {exp.company && (
                        <p className="text-zinc-500 font-bold text-lg mt-1">
                          {exp.companyUrl ? (
                            <a
                              href={exp.companyUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="hover:text-[#4F5849] hover:underline"
                            >
                              {exp.company}
                            </a>
                          ) : (
                            exp.company
                          )}
                        </p>
                      )}
                      {exp.location && (
                        <p className="text-zinc-500 text-sm font-semibold mt-1">{exp.location}</p>
                      )}
                    </div>
                    <span className="text-base font-mono font-bold text-zinc-500 bg-[#F4F1EA] px-4 py-2 rounded border border-zinc-200 w-fit">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-zinc-600 font-medium text-base leading-relaxed">{exp.summary}</p>

                  <ul className="space-y-3 pt-3 border-t border-zinc-100">
                    {exp.contributions.map((c, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-zinc-600">
                        <CheckCircle className="w-5 h-5 text-[#4F5849] shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. ABOUT */}
        <section id="about" className="max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-[#E8E3D8] rounded-3xl transform -rotate-3 scale-105 z-0"></div>
              <img
                src="https://eg9s59jicl.ufs.sh/f/THHO6iJF1C0ZuD5x5NfjKwDhYXxfrRq567QnpFPE8t3TbiOg"
                alt="Prince Omonu working"
                width="900"
                height="900"
                loading="lazy"
                decoding="async"
                className="relative z-10 w-full h-[450px] object-cover object-top rounded-3xl shadow-xl"
              />
              <div className="absolute bottom-6 left-6 z-20 bg-[#2D3328] text-white px-4 py-2 rounded-full font-bold text-xs">
                Abuja, Nigeria • Available Remote / Global
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest">— About</p>
              <h2 className="text-4xl font-black tracking-tighter">Engineering philosophy & focus.</h2>

              <div className="space-y-4 text-zinc-600 text-base leading-relaxed font-medium">
                <p>
                  Over a decade building high-availability systems, resilient backends, and infrastructure across challenging operational environments.
                </p>
                <p>
                  I solve high-complexity architectural problems where clarity, decomposition, and edge-case resilience matter most. I also invest in technical education, the Facility Model, and engineering culture.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 9. IDEAS, WRITING & VIDEO */}
        <section id="ideas" className="bg-[#F4F1EA] py-24 md:py-32 border-t border-zinc-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
              <div>
                <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">— Ideas, Writing & Video</p>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter">Thinking in public.</h2>
              </div>
              <p className="text-zinc-500 max-w-md text-sm font-medium">
                Notes, videos, and thinking on architecture, backend systems, and engineering leadership.
              </p>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
              {IDEAS.map((idea, i) => (
                <div key={i} className="bg-white border border-zinc-200 rounded-2xl flex flex-col justify-between overflow-hidden shadow-sm">
                  {idea.image && (
                    <div className="aspect-video bg-[#F4F1EA] overflow-hidden">
                      <img
                        src={idea.image}
                        alt={`${idea.title} thumbnail`}
                        width="1672"
                        height="941"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-6 flex flex-col justify-between gap-6 grow">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[10px] font-bold uppercase tracking-widest bg-[#F4F1EA] text-[#4F5849] px-3 py-1 rounded-full">
                          {idea.type}
                        </span>
                        <span className="text-xs font-mono text-zinc-400 shrink-0">{idea.readTime}</span>
                      </div>
                      <h3 className="text-xl font-bold leading-tight">{idea.title}</h3>
                      <p className="text-zinc-500 text-xs leading-relaxed">{idea.premise}</p>
                    </div>

                    {idea.url ? (
                      <a
                        href={idea.url}
                        target={idea.url.startsWith('http') ? '_blank' : undefined}
                        rel={idea.url.startsWith('http') ? 'noreferrer' : undefined}
                        className="inline-flex items-center gap-2 font-bold text-sm hover:underline text-[#4F5849]"
                      >
                        {idea.type === 'YouTube Series' ? 'Watch the series' : 'Read article'}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <button className="inline-flex items-center gap-2 font-bold text-sm hover:underline text-[#4F5849]">
                        Read article <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button className="inline-flex items-center gap-2 bg-[#4F5849] hover:bg-[#3D4537] text-white font-bold text-base px-8 py-4 rounded-full transition-colors shadow-sm">
                Browse all ideas
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* 10. EVIDENCE STRIP */}
        <section className="border-y border-zinc-200 bg-white py-12">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left">
            <div className="space-y-1">
              <div className="font-black text-xl">10+ years</div>
              <p className="text-zinc-500 text-xs font-medium">Building robust production software</p>
            </div>
            <div className="space-y-1">
              <div className="font-black text-xl">Full-stack Scope</div>
              <p className="text-zinc-500 text-xs font-medium">Architecture, backend & engineering leadership</p>
            </div>
            <div className="space-y-1">
              <div className="font-black text-xl">Global Industries</div>
              <p className="text-zinc-500 text-xs font-medium">Experience across enterprise, energy & tooling</p>
            </div>
            <div className="space-y-1">
              <div className="font-black text-xl">Team Leadership</div>
              <p className="text-zinc-500 text-xs font-medium">Led multidisciplinary engineering teams</p>
            </div>
          </div>
        </section>

        {/* 11. CONTACT */}
        <section id="contact" className="bg-[#2D3328] py-24 md:py-32 text-white">
          <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div>
                <p className="text-sm font-bold text-[#A8B59E] uppercase tracking-widest mb-2">— Let's Connect</p>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter leading-[1.1] mb-6">
                  Let’s solve <br />
                  something difficult.
                </h2>
                <p className="text-zinc-300 text-base leading-relaxed">
                  Hiring for a technical leadership role, planning a complex software platform, or looking for an experienced architecture partner? Send me the context.
                </p>
              </div>

              <div className="space-y-6 pt-8 border-t border-[#3D4537]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#373E31] border border-[#4F5849] flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#A8B59E]" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest">Email</p>
                    <p className="text-base font-medium">hello@princeomonu.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#373E31] border border-[#4F5849] flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#A8B59E]" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest">Location</p>
                    <p className="text-base font-medium">Abuja, Nigeria / Remote</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#1E221A] border border-[#3D4537] p-5 sm:p-8 rounded-3xl shadow-xl">
              {formSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="w-20 h-20 bg-[#4F5849]/30 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-[#A8B59E]" />
                  </div>
                  <h3 className="text-2xl font-black text-white">Message Received.</h3>
                  <p className="text-zinc-300 text-sm">Thank you for reaching out. I'll get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Name</label>
                      <input
                        required
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#2D3328] border border-[#3D4537] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#A8B59E] text-sm"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Email</label>
                      <input
                        required
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#2D3328] border border-[#3D4537] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#A8B59E] text-sm"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Enquiry Type</label>
                    <select
                      name="enquiryType"
                      value={formData.enquiryType}
                      onChange={e => setFormData({ ...formData, enquiryType: e.target.value })}
                      className="w-full bg-[#2D3328] border border-[#3D4537] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#A8B59E] text-sm appearance-none"
                    >
                      <option>Engineering leadership role</option>
                      <option>Staff or lead engineering role</option>
                      <option>Architecture consulting</option>
                      <option>Product or platform development</option>
                      <option>Speaking or education</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Message</label>
                    <textarea
                      required
                      rows={4}
                      name="message"
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#2D3328] border border-[#3D4537] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#A8B59E] text-sm resize-none"
                      placeholder="Brief context about the role or project..."
                    ></textarea>
                  </div>

                  <div className="turnstile-shell">
                    <div
                      className="cf-turnstile"
                      data-sitekey="0x4AAAAAAD7fAu8m30QSPj2Y"
                      data-action="turnstile-spin-v2"
                      data-theme="dark"
                      data-size="flexible"
                    ></div>
                  </div>

                  {formError && (
                    <p className="text-red-400 text-sm font-medium">{formError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full bg-[#78826F] hover:bg-[#8A9581] disabled:opacity-60 text-white font-black text-base px-6 py-4 rounded-xl transition-colors shadow-sm"
                  >
                    {formLoading ? 'Sending...' : 'Send message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

      </main>

      {/* 12. FOOTER */}
      <footer className="bg-[#1A1E16] py-12 border-t border-[#2D3328] text-center text-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#4F5849] flex items-center justify-center font-bold text-white text-sm">
              PO
            </div>
            <span className="font-bold tracking-tight">Prince Omonu</span>
          </div>

          <p className="text-zinc-400 text-xs font-medium">
            &copy; {new Date().getFullYear()} princeomonu.com. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-zinc-300 text-xs font-bold">
            <a href="https://github.com/princeomonu" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[#A8B59E] transition-colors"><Github className="w-4 h-4" /></a>
            <a href="https://linkedin.com/in/princeomonu" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[#A8B59E] transition-colors"><Linkedin className="w-4 h-4" /></a>
            <a href="https://x.com/twittn_prince" target="_blank" rel="noreferrer" aria-label="X" className="hover:text-[#A8B59E] transition-colors"><XBrandIcon className="w-3.5 h-3.5" /></a>
            <a href="https://www.youtube.com/@princeomonu" target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-[#A8B59E] transition-colors"><Youtube className="w-4 h-4" /></a>
            <a href="mailto:hello@princeomonu.com" aria-label="Email" className="hover:text-[#A8B59E] transition-colors"><Mail className="w-4 h-4" /></a>
            <a href="https://eg9s59jicl.ufs.sh/f/THHO6iJF1C0ZWWB3M4v0RQ6cnL9s4X7VpS8gtE5AON1D2Jvh" target="_blank" rel="noreferrer" className="hover:text-[#A8B59E] transition-colors">Resume</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
