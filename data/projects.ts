import type { SupportingDocument } from '@/data/portfolio'

export interface ProjectDetail {
  id: string
  category: 'business' | 'engineering'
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
    title: 'Undergraduate Thesis — Naval Architecture',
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
        title: 'Garuda Kemdiktisaintek — Indexed Publication Record',
        source: 'garuda.kemdiktisaintek.go.id',
        publishedAt: 'Indexed · Sinta 2',
        excerpt: 'Official national indexing listing all five authors from Diponegoro University and the IJMEIR Vol. 10 No. 1 article record.',
        type: 'link',
        url: 'https://garuda.kemdiktisaintek.go.id/documents/detail/5994271',
      },
      {
        id: 'doc-eng-1-3',
        title: 'ResearchGate — Farell Elghifari Putratama',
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
    title: 'Research of Marine & Technology — Diponegoro University',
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
        title: 'UNDIP Naval Architecture — Official Student Achievements Registry',
        source: 'perkapalan.undip.ac.id',
        publishedAt: 'Official Registry',
        excerpt: 'Department registry recording international and national honors including Monaco Energy Boat Challenge and COMET 3.0.',
        type: 'link',
        url: 'https://perkapalan.undip.ac.id/prestasi-mahasiswa/',
      },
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
