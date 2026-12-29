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
    groupLabel: 'Published Research',
    role: 'Researcher, Diponegoro University',
    status: 'Published',
    logo: '/logo/diponegoro-university.png',
    summary:
      'In-depth engineering analysis on marine vessel systems, focusing on systematic evaluation of structural and operational parameters. Published in an accredited academic journal.',
    description: `This undergraduate thesis represents a comprehensive engineering analysis of marine vessel systems. The research focused on:

• Structural Analysis - Evaluating the structural integrity and design parameters of marine vessels
• Operational Parameters - Analyzing vessel performance under various operational conditions
• Systematic Evaluation - Using rigorous engineering methodologies to assess vessel systems
• Data Collection & Analysis - Gathering and analyzing technical data from maritime operations
• Academic Publication - Publishing findings in an accredited academic journal

The thesis was published in an accredited academic journal, contributing to the field of naval architecture and marine engineering. The research bridged theoretical study with practical application in marine vessel design and operations.`,
    tags: [
      'Naval Architecture',
      'Marine Engineering',
      'Research',
      'Academic Publication',
    ],
    supportingDocuments: [
      {
        id: 'doc-eng-1-1',
        title: 'Published Paper',
        type: 'link',
        url: 'https://doi.org/10.12962/j25481479.v10i1.4732',
      },
    ],
    externalUrl: 'https://doi.org/10.12962/j25481479.v10i1.4732',
    externalUrlLabel: 'View Published Paper',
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
    supportingDocuments: [
      {
        id: 'doc-eng-2-1',
        title: 'Competition Certificate',
        type: 'pdf',
        url: '/documents/competition/sertifikat-monaco-energy-boat-challenge.pdf',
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
