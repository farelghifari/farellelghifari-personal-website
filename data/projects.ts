import type { SupportingDocument } from '@/data/portfolio'
import type { MockupVariant } from '@/components/web-showcase-mockup'

export interface ProjectDetail {
  id: string
  category: 'business' | 'engineering' | 'digital'
  title: string
  entityName: string
  groupLabel: string
  role: string
  status: string
  logo?: string
  summary: string
  description?: string
  tags: string[]
  images?: string[]
  imageTitles?: string[]
  mockupVariant?: MockupVariant
  mockupUrl?: string
  previewImage?: string
  externalUrl?: string
  externalUrlLabel?: string
  supportingDocuments?: SupportingDocument[]
}

export const allProjects: ProjectDetail[] = [
  {
    id: 'business-1',
    category: 'business',
    title: 'Do Not Disturb Coffee & Co',
    entityName: 'Do Not Disturb Coffee & Co',
    groupLabel: 'Venture',
    role: 'Founder, CEO & Owner',
    status: 'Ongoing',
    summary:
      'Founded and operating a specialty coffee business, overseeing brand development, supply chain management, financial planning, and team leadership.',
    description: `Do Not Disturb Coffee & Co is a specialty coffee business founded with a passion for delivering high-quality coffee experiences. As the founder and CEO, I oversee all aspects of the business including:

• Brand Development & Strategy - Creating a distinctive brand identity in the specialty coffee market
• Supply Chain Management - Sourcing premium coffee beans and managing supplier relationships
• Financial Planning & Operations - Managing budgets, financial forecasting, and operational efficiency
• Team Leadership - Building and leading a talented team of baristas and staff
• Customer Experience - Ensuring exceptional service and customer satisfaction
• Product Development - Developing unique blends and beverages

The business focuses on sustainable sourcing, ethical trading practices, and community engagement through coffee culture.`,
    tags: [
      'Entrepreneurship',
      'Business Operations',
      'Leadership',
      'Brand Development',
      'F&B',
    ],
  },
  {
    id: 'engineering-1',
    category: 'engineering',
    title: 'Undergraduate Thesis: Naval Architecture',
    entityName: 'Diponegoro University',
    groupLabel: 'Published Research · Sinta 2',
    role: 'Co-Author & Researcher, Diponegoro University',
    status: 'Published · Sinta 2',
    logo: '/logo/diponegoro-university.png',
    summary:
      'Peer-reviewed study titled "Study and Analysis of the Performance of the Propulsion System of the K-61 Type Amphibious Vehicle for Artillery Transport (KAPA)", published in the International Journal of Marine Engineering Innovation and Research (IJMEIR), Vol. 10, No. 1 (2025), pp. 1–11 (accredited Sinta 2).',
    description: `Published in the International Journal of Marine Engineering Innovation and Research (IJMEIR), published by ITS and accredited Sinta 2 under Indonesia's Science and Technology Index. Co-authored with Good Rindo, Ahmad Fauzan Zakki, Berlian Arswendo Adietya, and Sapto Wiratno Satoto.

• Propulsion System Evaluation - Analyzed waterjet propulsion performance on the K-61 amphibious artillery transport vehicle (KAPA)
• Hydraulic Thrust Analysis - Evaluated intake flow, internal pump acceleration, and discharge thrust efficiency
• Operational Performance Modeling - Assessed vehicle maneuvering and operational parameters across waterborne conditions
• Systematic Engineering Review - Applied rigorous naval architecture methodology and technical data analysis
• Accredited Publication - Indexed in Garuda Kemdiktisaintek with DOI 10.12962/j25481479.v10i1.4732 (Sinta 2)`,
    tags: [
      'Naval Architecture',
      'Marine Engineering',
      'IJMEIR',
      'Sinta 2',
      'Academic Publication',
    ],
    supportingDocuments: [
      {
        id: 'doc-eng-1-1',
        title: 'Study and Analysis of the Performance of the Propulsion System of the K-61 Type Amphibious Vehicle for Artillery Transport (KAPA)',
        source: 'journal.its.ac.id · DOI',
        publishedAt: '2025 · Sinta 2',
        excerpt: 'Published in International Journal of Marine Engineering Innovation and Research (IJMEIR), Vol. 10 No. 1, pp. 1–11 (ITS, Sinta 2).',
        type: 'link',
        url: 'https://doi.org/10.12962/j25481479.v10i1.4732',
      },
      {
        id: 'doc-eng-1-2',
        title: 'Garuda Kemdiktisaintek: Indexed Publication Record',
        source: 'garuda.kemdiktisaintek.go.id',
        publishedAt: 'Indexed · Sinta 2',
        excerpt: 'Official national indexing listing all five authors from Diponegoro University and the IJMEIR Vol. 10 No. 1 article record.',
        type: 'link',
        url: 'https://garuda.kemdiktisaintek.go.id/documents/detail/5994271',
      },
      {
        id: 'doc-eng-1-3',
        title: 'ResearchGate: Farell Elghifari Putratama',
        source: 'researchgate.net',
        publishedAt: 'Academic Profile',
        excerpt: 'Research profile showcasing published naval architecture and marine propulsion engineering work.',
        type: 'link',
        url: 'https://www.researchgate.net/profile/Farell-Putratama-2',
      },
    ],
    externalUrl: 'https://doi.org/10.12962/j25481479.v10i1.4732',
    externalUrlLabel: 'View Published Paper (DOI)',
  },
  {
    id: 'engineering-2',
    category: 'engineering',
    title: 'Research of Marine & Technology (Diponegoro University)',
    entityName: 'Research of Marine Technology',
    groupLabel: 'Engineering Team',
    role: 'Senior Electrical Engineer & Safety Consultant',
    status: 'Completed',
    logo: '/logo/logo-rmt.png',
    summary:
      'Developed the Diponegoro 1.0 solar boat prototype representing Indonesia at the Monaco Energy Boat Challenge 2023, winning the Innovation Prize: Upcycling for the Ocean for sustainable marine components built from recycled face masks.',
    description: `This collaborative engineering project at Diponegoro University focused on advancing sustainable marine propulsion through applied R&D. Key aspects include:

• Team Collaboration - Working with research team members and academic advisors
• Technical Analysis - Conducting in-depth analysis of marine engineering systems
• Data-Driven Investigation - Using empirical data and quantitative methods
• System Evaluation - Assessing performance and efficiency of marine technology
• Documentation - Preparing technical papers and research reports
• Knowledge Transfer - Contributing to academic understanding of marine systems

The project successfully bridged the gap between theoretical study and applied engineering, providing practical insights for sustainable marine technology development.`,
    tags: [
      'Marine Technology',
      'Solar Vessel',
      'Electrical Systems',
      'Engineering Analysis',
    ],
    images: [
      '/images/evidence/monaco/monaco-1.jpg',
      '/images/evidence/monaco/monaco-2.jpg',
      '/images/evidence/monaco/monaco-3.jpg',
    ],
    imageTitles: [
      'RMT Diponegoro University winning Special Prize: Upcycling for the Ocean at Monaco Energy Boat Challenge 2023',
      'Team Indonesia presenting on stage at Yacht Club de Monaco',
      'Receiving the Special Prize 2023 award plaque in Monaco',
    ],
    supportingDocuments: [
      {
        id: 'doc-eng-2-1',
        title: 'Competition Certificate',
        type: 'pdf',
        url: '/documents/competition/sertifikat-monaco-energy-boat-challenge.pdf',
      },
      {
        id: 'doc-eng-2-2',
        title: 'Mahasiswa Teknik Perkapalan UNDIP Kembali Raih Juara di Kompetisi Internasional!',
        source: 'perkapalan.undip.ac.id',
        publishedAt: 'Jul 2023 · ID',
        excerpt: 'Official coverage of RMT Diponegoro University winning the Special Prize: Upcycling for the Ocean at Monaco Energy Boat Challenge 2023.',
        thumbnail: '/images/evidence/monaco/monaco-1.jpg',
        type: 'link',
        url: 'https://perkapalan.undip.ac.id/mahasiswa-teknik-perkapalan-undip-kembali-raih-juara-di-kompetisi-internasional/',
      },
      {
        id: 'doc-eng-2-3',
        title: 'UNDIP Naval Architecture Student Wins Again in International Competitions!',
        source: 'perkapalan.undip.ac.id',
        publishedAt: 'Jul 2023 · EN',
        excerpt: 'English edition detailing the solar-powered vessel Diponegoro 1.0 built with upcycled marine components by the RMT team.',
        thumbnail: '/images/evidence/monaco/monaco-2.jpg',
        type: 'link',
        url: 'https://perkapalan.undip.ac.id/en/undip-naval-architecture-student-wins-again-in-international-competitions/',
      },
      {
        id: 'doc-eng-2-4',
        title: 'UNDIP Naval Architecture Official Student Achievements Registry',
        source: 'perkapalan.undip.ac.id',
        publishedAt: 'Official Registry',
        excerpt: 'Department registry recording international and national honors including Monaco Energy Boat Challenge and COMET 3.0.',
        type: 'link',
        url: 'https://perkapalan.undip.ac.id/prestasi-mahasiswa/',
      },
    ],
  },
  {
    id: 'web-bdcs',
    category: 'digital',
    title: 'BDCS: Bullion Dashboard Control System',
    entityName: 'PT Bank Mandiri (Persero) Tbk',
    groupLabel: 'Web Product · Operations',
    role: 'Creator & Officer, Bullion Bank Operations',
    status: 'Active · Web App',
    logo: '/logo/logo-bank-mandiri.png',
    mockupVariant: 'dashboard',
    mockupUrl: 'bdcs · central-vault-cto',
    previewImage: '/images/projects/bdcs/02-overview.png',
    images: [
      '/images/projects/bdcs/01-login.png',
      '/images/projects/bdcs/02-overview.png',
      '/images/projects/bdcs/03-atm-monitoring.png',
      '/images/projects/bdcs/04-gold-in-transit.png',
      '/images/projects/bdcs/05-forecasting.png',
      '/images/projects/bdcs/06-movement.png',
    ],
    imageTitles: [
      'Login Portal: Bullion by Mandiri BDCS authenticated gateway',
      'Executive Overview: Central Vault CTO KPIs & consolidated gold position (anonymized showcase figures)',
      'ATGM / ATM Emas Replenishment: Fleet status, refill history & brand mix (anonymized showcase figures)',
      'Gold In Transit to Cabang: Branch ranking, aging alerts & CIF tracking (anonymized showcase figures)',
      'Forecasting Engine: Multi-SKU demand projection & vendor lead-time buffer simulator (anonymized showcase figures)',
      'Movement Ledger: Grouped IN/OUT physical gold mutation logs & BAST traceability (anonymized showcase figures)',
    ],
    summary:
      'Enterprise operational control and monitoring web platform built for Bank Mandiri Bullion Bank Operations. Centralizes physical gold inventory visibility, ATGM replenishment, Gold in Transit branch tracking, forecasting buffers, and movement logs (selective modules shown with anonymized data).',
    description: `Designed and developed the Bullion Dashboard Control System (BDCS) inside the Bulk Payment & Account Opening (BAO) Department, Cash & Trade Operations Group, Directorate of Operations at PT Bank Mandiri (Persero) Tbk.

• Core Purpose & Essence - Replaces fragmented spreadsheet tracking with a unified operational cockpit for monitoring physical bullion positions, allocation balance, and day-to-day readiness
• End-to-End Flow Visibility - Tracks lifecycle movement across supply inbound, regional distribution nodes, ATGM / ATM Emas fulfillment, Gold in Transit branches, and segregated custody holdings
• Dual-Control Mindset - Workflows are structured around maker-checker validation, status tracking, and timely exception alerts aligned with operational PTO procedures
• Planning & Forecasting - Combines demand projection curves, vendor lead-time sliders, and safety-buffer simulation to support proactive procurement decisions
• Privacy & Selective Showcase Scope - Captures below show 6 representative modules rendered with anonymized/synthetic operational figures (no real Bank Mandiri balances, customer names, NIPs, or internal admin modules)`,
    tags: [
      'Web Application',
      'Bullion Banking',
      'Dashboard UI/UX',
      'Operations Control',
      'Bank Mandiri',
    ],
  },
  {
    id: 'web-odp345',
    category: 'digital',
    title: 'ODP Mandiri Batch 345 Control Center & Cohort Portal',
    entityName: 'PT Bank Mandiri (Persero) Tbk',
    groupLabel: 'Web Product · Cohort Platform',
    role: 'Builder & ODP Business Enabler (Batch 345)',
    status: 'Live · Web App',
    logo: '/logo/logo-bank-mandiri.png',
    mockupVariant: 'cohort',
    mockupUrl: 'odpmandiri-batch345.xyz',
    previewImage: '/images/projects/odp345/01-hero.png',
    images: [
      '/images/projects/odp345/01-hero.png',
      '/images/projects/odp345/07-dash-overview.png',
      '/images/projects/odp345/08-dash-academics.png',
      '/images/projects/odp345/09-dash-attendance.png',
      '/images/projects/odp345/10-dash-ai-agent.png',
      '/images/projects/odp345/11-dash-minigames.png',
      '/images/projects/odp345/02-features.png',
      '/images/projects/odp345/06-login.png',
    ],
    imageTitles: [
      'Landing Portal: ODP Bank Mandiri Batch 345 Control Center (odpmandiri-batch345.xyz)',
      'Authenticated Dashboard: Personal Overview (Day 50 / 50 · GPA 90.86 · Attendance 100.0%)',
      'Academic Score Portal: Personal My Grades Log (GPA 90.86 · 36 Core Subjects)',
      'GPS Geofence Attendance: Leaflet OpenStreetMap Office Check-In Radius (150 m)',
      'ODP AI Assistant & Schedule Sync: AI Vision OCR & Real-Time Supabase Write Engine',
      'Minigames & Arcade Hub: Chrome Dino, 2048, Snake, Kuis ODP & Multiplayer Arena',
      'Core Services Suite Launcher: Connected Real-Time to Supabase Database',
      'Single Sign-On Login Portal: Batch 345 Authenticated Access',
    ],
    externalUrl: 'https://www.odpmandiri-batch345.xyz/',
    externalUrlLabel: 'Visit odpmandiri-batch345.xyz',
    summary:
      'Live all-in-one cohort portal built from the start of Bank Mandiri Officer Development Program (ODP) Batch 345 at odpmandiri-batch345.xyz. It unites GPS attendance, academic GPA transcripts, WholesaleX capstone tracking, real-time cohort chat, AI assistance, and shared memories alongside @odpmandiri.345.',
    description: `Built and launched the live ODP Bank Mandiri Batch 345 Control Center (odpmandiri-batch345.xyz) from the beginning of the ODP training journey to serve 29 candidates across 17 home cities inside one unified platform connected in real time to Supabase.

• ODP Cash & Attendance - Real-time GPS geofencing check-in tracking and daily attendance logs for the whole cohort
• Academic Score Portal - Daily post-test transcripts, batch GPA summaries, and evaluations across 8 core banking modules
• WholesaleX Capstone Suite - Collaborative project hub tracking checkpoints, milestones, and repository submissions
• WhatsApp-Style Cohort Chat & Minigames - Internal 1-on-1 messaging with read receipts plus banking finance quizzes & leaderboards
• AI Agent Assistant - Real-time Supabase lookup and schedule document auto-importer powered by multimodal AI vision
• Cohort Documentation & IG Feed - Captures the full Batch 345 story, paired below with a custom Instagram feed preview of @odpmandiri.345`,
    tags: [
      'Live Web App',
      'ODP Batch 345',
      'Supabase',
      'Cohort Portal',
      'AI Assistant',
      'Bank Mandiri',
    ],
    supportingDocuments: [
      {
        id: 'doc-web-odp345-live',
        title: 'ODP Bank Mandiri Batch 345 Control Center (Live Website)',
        source: 'odpmandiri-batch345.xyz',
        publishedAt: 'Live Portal',
        excerpt: 'Official single-portal hub for Batch 345 GPS attendance, academic transcripts, WholesaleX capstones, chat, AI assistant, and cohort gallery.',
        thumbnail: '/images/projects/odp345/01-hero.png',
        type: 'link',
        url: 'https://www.odpmandiri-batch345.xyz/',
      },
      {
        id: 'doc-web-odp345-ig',
        title: 'ODP Mandiri 345 Cohort (@odpmandiri.345)',
        source: 'instagram.com',
        publishedAt: '36 Posts · 62 Followers',
        excerpt: 'Official Instagram documenting Bank Mandiri Officer Development Program (ODP) Batch 345 training journey and community.',
        thumbnail: '/images/projects/odp345/ig-post-1.jpg',
        type: 'link',
        url: 'https://www.instagram.com/odpmandiri.345/',
      },
    ],
  },
  {
    id: 'web-umkm',
    category: 'digital',
    title: "JATIMER'S DASH: UMKM Mapping & Branch X Control Center",
    entityName: 'PT Bank Mandiri (Persero) Tbk',
    groupLabel: 'Web Product · Branch X Control Center',
    role: 'Developer, ODP Branch X Rotation',
    status: 'Completed · Web App',
    logo: '/logo/logo-bank-mandiri.png',
    mockupVariant: 'map',
    mockupUrl: 'jatimers-dash · branch-x-control-center',
    previewImage: '/images/projects/odp/02-umkm-map.png',
    images: [
      '/images/projects/odp/01-login.png',
      '/images/projects/odp/02-umkm-map.png',
      '/images/projects/odp/03-wholesaling.png',
      '/images/projects/odp/04-finance-simulator.png',
      '/images/projects/odp/05-target-strategy.png',
      '/images/projects/odp/06-framework-3pi.png',
    ],
    imageTitles: [
      "Login Portal: JATIMER'S DASH Branch X Executive Control Center",
      'Tab 1: Real Leaflet GPS Map & Senator UMKM Controlling (Livin Merchant & QRIS Soundbox)',
      'Tab 2: Wholesaling & Enterprise Acquisition Pipeline (sanitized client names & figures)',
      'Tab 3: Financial Analysis & KPI Comparison (Personal KPI 91.96 / 100 · Rank 6 / 14 Kelas B.1)',
      'Tab 4: Progress Target & Execution Roadmap (3P + I Strategy)',
      'Tab 5: Framework 3P + I & Outgoing Leakage Control (sanitized figures & clients)',
    ],
    summary:
      "Branch X rotation executive portal (JATIMER'S DASH) built during Bank Mandiri ODP Business Enabler, combining real Leaflet GPS UMKM mapping, wholesaling pipeline tracking, personal KPI 91.96 / 100 financial monitoring, execution roadmaps, and 3P + I leakage control (third-party data sanitized).",
    description: `Built JATIMER'S DASH specifically during the Branch X field rotation of Bank Mandiri's Officer Development Program (ODP), translating field observations, merchant visits, and branch performance data into a unified 5-tab control center.

• Spatial UMKM Mapping (Tab 1) - Real Leaflet GPS map plotting merchant coverage, Livin Merchant adoption, review activity (< 3 months vs > 3 months), and QRIS Soundbox submission workflows
• Wholesaling & Enterprise Pipeline (Tab 2) - Tracks anchor accounts, Bank Guarantee limits, and institutional ecosystems inside one searchable view
• Personal KPI & Financial Analysis (Tab 3) - Displays personal Branch X KPI score (91.96 / 100 · Rank 6 / 14 Kelas B.1) alongside variance & target realization tables
• Strategy Roadmap & 3P + I Control (Tabs 4–5) - Connects execution sprints with Pebisnis, Payroll, Prioritas, and Individu ecosystem penetration plus outgoing leakage follow-ups
• Privacy & Sanitization - Third-party client names, phone numbers, colleague names, employee NIP (masked to 2601XXXXXX), and branch DPK balances in these captures are randomized/anonymized`,
    tags: [
      'Branch X',
      'Leaflet GIS',
      'UMKM Monitoring',
      'KPI Dashboard',
      'Bank Mandiri',
    ],
  },
]

export function parseProjectDescription(desc?: string) {
  const highlights: string[] = []
  const extraParagraphs: string[] = []
  if (!desc) return { highlights, extraParagraphs }

  for (const raw of desc.split('\n')) {
    const line = raw.trim()
    if (!line) continue
    if (line.startsWith('•')) {
      highlights.push(line.slice(1).trim())
    } else {
      extraParagraphs.push(line)
    }
  }
  return { highlights, extraParagraphs }
}
