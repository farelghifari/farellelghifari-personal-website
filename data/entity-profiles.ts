// Concise, verified background context for companies, institutions, teams, and issuers.
// Intentionally restrained (1–2 lines) so Farell's own role and achievements remain the focus.

export interface EntityProfile {
  name: string
  sector: string
  location?: string
  founded?: string
  logo?: string
  website?: string
  summary: string
}

export function normalizeAssetPath(path?: string): string | undefined {
  if (!path) return undefined
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('/')) {
    return path
  }
  return `/${path}`
}

const ENTITY_LIST: Array<{ keys: string[]; profile: EntityProfile }> = [
  // Education
  {
    keys: ['diponegoro university', 'universitas diponegoro', 'undip'],
    profile: {
      name: 'Diponegoro University',
      sector: 'Public Research University',
      location: 'Semarang, Indonesia',
      founded: '1957',
      logo: '/logo/diponegoro-university.png',
      website: 'https://www.undip.ac.id',
      summary:
        'A leading Indonesian public research university (PTN-BH) with recognized engineering, marine science, and vocational shipbuilding programs.',
    },
  },
  {
    keys: ['senior high school 1', 'sma negeri 1 semarang', 'sman 1 semarang'],
    profile: {
      name: 'SMA Negeri 1 Semarang',
      sector: 'Public High School',
      location: 'Semarang, Indonesia',
      founded: '1939',
      logo: '/logo/logo-sman-1-semarang.png',
      website: 'https://sman1-smg.sch.id',
      summary:
        'An A-accredited public reference high school in Semarang housed in a protected heritage campus.',
    },
  },

  // Experience
  {
    keys: ['bank mandiri', 'mandiri'],
    profile: {
      name: 'PT Bank Mandiri (Persero) Tbk',
      sector: 'State-Owned Banking & Bullion',
      location: 'Jakarta, Indonesia',
      founded: '1998',
      logo: '/logo/logo-bank-mandiri.png',
      website: 'https://www.bankmandiri.co.id',
      summary:
        'Indonesia’s largest state-owned bank by assets (IDX: BMRI) and the first conventional bank licensed by OJK to launch end-to-end Bullion Bank services including Tabungan Emas, Titip Emas, and ATM Emas.',
    },
  },
  {
    keys: ['pt adaro indonesia', 'adaro'],
    profile: {
      name: 'PT Adaro Indonesia',
      sector: 'Energy & Coal Mining',
      location: 'Jakarta & South Kalimantan',
      founded: '1982',
      logo: '/logo/logo-adaro-energy.png',
      website: 'https://www.adaroindonesia.com',
      summary:
        'Flagship operating subsidiary of PT Adaro Andalan Indonesia Tbk (IDX: AADI), producing low-sulfur Envirocoal through an integrated pit-to-port supply chain.',
    },
  },
  {
    keys: ['biro klasifikasi indonesia', 'bki'],
    profile: {
      name: 'Biro Klasifikasi Indonesia (BKI)',
      sector: 'Classification Society',
      location: 'Jakarta, Indonesia',
      founded: '1964',
      logo: '/logo/logo-bki.png',
      website: 'https://www.bki.co.id',
      summary:
        'Indonesia’s national ship classification society delivering vessel surveys, statutory compliance, and testing/inspection services.',
    },
  },
  {
    keys: ['zenius education', 'zenius'],
    profile: {
      name: 'Zenius Education',
      sector: 'Education Technology',
      location: 'Indonesia',
      founded: '2004',
      logo: '/logo/logo-zenius-education.png',
      website: 'https://www.zenius.net',
      summary:
        'One of Indonesia’s pioneering edtech platforms focused on conceptual learning, critical thinking, and digital K–12 education.',
    },
  },
  {
    keys: ['generasi gigih', 'goto', 'yabb'],
    profile: {
      name: 'GoTo Group & YABB',
      sector: 'Digital Ecosystem & Talent Program',
      location: 'Jakarta, Indonesia',
      founded: '2021',
      logo: '/logo/logo-goto.png',
      summary:
        'An intensive digital talent accelerator run by Yayasan Anak Bangsa Bisa (YABB), the non-profit arm founded by Indonesia’s GoTo ecosystem.',
    },
  },
  {
    keys: ['kodja bahari', 'dkb'],
    profile: {
      name: 'PT Dok dan Perkapalan Kodja Bahari',
      sector: 'State-Owned Shipyard (BUMN)',
      location: 'Tanjung Priok, Jakarta',
      logo: '/logo/logo-dkb.png',
      website: 'https://www.dkb.co.id',
      summary:
        'A state-owned shipbuilding and repair company operating nine shipyard branches across Indonesia for commercial and maritime assets.',
    },
  },

  // Organizations & Student Teams
  {
    keys: ['research of marine technology', 'rmt solar boat', 'research of marine & technology'],
    profile: {
      name: 'RMT Diponegoro University',
      sector: 'Marine Research Team',
      location: 'Semarang, Indonesia',
      logo: '/logo/logo-rmt.png',
      summary:
        'Diponegoro University’s student solar boat engineering team competing internationally, including the Monaco Energy Boat Challenge by Yacht Club de Monaco.',
    },
  },
  {
    keys: ['student executive board of naval architecture', 'himaspal'],
    profile: {
      name: 'HIMASPAL FT UNDIP',
      sector: 'Departmental Student Body',
      location: 'Semarang, Indonesia',
      logo: '/logo/logo-himaspal.png',
      summary:
        'The Naval Architecture student executive body at Diponegoro University supporting student development, representation, and departmental media.',
    },
  },
  {
    keys: ['student executive board of diponegoro university', 'bem undip'],
    profile: {
      name: 'BEM Diponegoro University',
      sector: 'University Student Government',
      location: 'Semarang, Indonesia',
      logo: '/logo/logo-bem-undip.png',
      summary:
        'The university-wide student executive board coordinating research advocacy, campus programs, and student initiatives across Diponegoro University.',
    },
  },
  {
    keys: ['maritime festival'],
    profile: {
      name: 'Maritime Festival UNDIP',
      sector: 'Annual Maritime Event',
      location: 'Semarang, Indonesia',
      logo: '/logo/logo-marifest.jpg',
      summary:
        'An annual national maritime showcase and competition organized by the Naval Architecture student community at Diponegoro University.',
    },
  },
  {
    keys: ['ksatria hydros'],
    profile: {
      name: 'Ksatria Hydros UNDIP',
      sector: 'Autonomous Vessel Team',
      location: 'Semarang, Indonesia',
      logo: '/logo/logo-ksatria-hydros.jpg',
      summary:
        'A student maritime engineering team developing autonomous and electric fast-vessel prototypes for national naval robotics competitions.',
    },
  },
  {
    keys: ['kkn program'],
    profile: {
      name: 'KKN Diponegoro University',
      sector: 'Community Service Program',
      location: 'Central Java, Indonesia',
      logo: '/logo/diponegoro-university.png',
      website: 'https://www.undip.ac.id',
      summary:
        'A university-led rural fieldwork program pairing interdisciplinary student teams with local villages on sustainability, safety, and economic projects.',
    },
  },

  // Certification Issuers
  {
    keys: ['google career certificates', 'google'],
    profile: {
      name: 'Google Career Certificates',
      sector: 'Global Credential Program',
      location: 'Global · Online',
      logo: '/logo/logo-google.svg.png',
      summary:
        'Industry-recognized professional training programs created by Google to build job-ready skills in project management and digital fields.',
    },
  },
  {
    keys: ['engineering academy'],
    profile: {
      name: 'Engineering Academy',
      sector: 'Engineering Training Provider',
      location: 'Indonesia',
      logo: '/logo/logo-ea.png',
      summary:
        'A technical upskilling platform focused on applied industrial engineering, software simulation, and EPC/energy readiness.',
    },
  },
  {
    keys: ['skill engineer'],
    profile: {
      name: 'Skill Engineer ID',
      sector: 'Engineering & Energy Training',
      location: 'Indonesia',
      logo: '/logo/logo-se.jpeg',
      summary:
        'An Indonesian engineering training platform delivering practitioner-led courses in power generation, geothermal plants, and energy analysis.',
    },
  },
  {
    keys: ['geological society', 'geoenergis', 'geoeneris'],
    profile: {
      name: 'Geological Society / Geoenergis',
      sector: 'Geothermal & Energy Consulting',
      location: 'Jakarta, Indonesia',
      logo: '/logo/logo-geoeneris.jpg',
      summary:
        'Technical energy specialists providing geoscience, geothermal exploration, and renewable energy research and workshops.',
    },
  },
  {
    keys: ['alison'],
    profile: {
      name: 'Alison',
      sector: 'Global Online Learning',
      location: 'Galway, Ireland',
      founded: '2007',
      logo: '/logo/logo-alison.jpg',
      website: 'https://alison.com',
      summary:
        'An international MOOC platform offering workplace skills courses and certified diplomas across engineering, energy, and business.',
    },
  },
  {
    keys: ['l&t edutech', 'larsen & toubro'],
    profile: {
      name: 'L&T EduTech',
      sector: 'Engineering EdTech',
      location: 'India · Global',
      logo: '/logo/logo-lnt.jpg',
      summary:
        'The education initiative of multinational engineering conglomerate Larsen & Toubro, bridging academic study with industrial energy and EPC practice.',
    },
  },
  {
    keys: ['international well control forum', 'iwcf'],
    profile: {
      name: 'International Well Control Forum (IWCF)',
      sector: 'Oil & Gas Safety Standard',
      location: 'Global Accreditation Body',
      logo: '/logo/logo-iwcf.jpg',
      website: 'https://www.iwcf.org',
      summary:
        'The global standard-setting body accrediting well control training, pressure management, and drilling safety certifications.',
    },
  },
  {
    keys: ['badan nasional sertifikasi profesi', 'bnsp'],
    profile: {
      name: 'BNSP Indonesia',
      sector: 'National Certification Agency',
      location: 'Jakarta, Indonesia',
      logo: '/logo/logo-bnsp.png',
      summary:
        'Indonesia’s independent national agency attesting professional workforce competency against official SKKNI industry standards.',
    },
  },
  {
    keys: ['interstrada solutrindo', 'inter strada solutrindo'],
    profile: {
      name: 'PT Inter Strada Solutrindo',
      sector: 'HSE & Management Training',
      location: 'Indonesia',
      logo: '/logo/logo-iss.jpeg',
      website: 'https://interstrada.co.id',
      summary:
        'A licensed Indonesian training and consultancy provider specializing in K3 safety, ISO management systems, and supply-chain awareness programs.',
    },
  },
  {
    keys: ['progate', 'prograte'],
    profile: {
      name: 'Progate',
      sector: 'Coding Education Platform',
      location: 'Tokyo, Japan',
      logo: '/logo/logo-progate.webp',
      summary:
        'An interactive, browser-based programming platform helping learners build foundational skills in web development, JavaScript, and Git.',
    },
  },
  {
    keys: ['educational testing service', 'ets', 'toefl'],
    profile: {
      name: 'Educational Testing Service (ETS)',
      sector: 'Language Assessment Organization',
      location: 'Princeton, USA',
      logo: '/logo/logo-toefl.png',
      summary:
        'The world’s largest private educational testing organization and developer of the standardized TOEFL English proficiency assessments.',
    },
  },

  // Ventures / Competitions
  {
    keys: ['do not disturb coffee'],
    profile: {
      name: 'Do Not Disturb Coffee & Co',
      sector: 'Specialty Coffee Venture',
      location: 'Indonesia',
      summary:
        'An independent specialty coffee venture built from the ground up with focus on sustainable sourcing, brand identity, and daily operations.',
    },
  },
  {
    keys: ['monaco energy boat challenge'],
    profile: {
      name: 'Monaco Energy Boat Challenge',
      sector: 'International Maritime Competition',
      location: 'Port Hercule, Monaco',
      founded: '2014',
      logo: '/logo/logo-mebc.png',
      website: 'https://www.monacoenergyboatchallenge.com',
      summary:
        'Organized by Yacht Club de Monaco, bringing university teams and industry leaders together to test zero-emission marine propulsion.',
    },
  },
]

export function getEntityProfile(name?: string | null): EntityProfile | null {
  if (!name) return null
  const normalized = name.toLowerCase().trim()
  for (const entry of ENTITY_LIST) {
    if (entry.keys.some((k) => normalized.includes(k))) {
      return entry.profile
    }
  }
  return null
}

export function getMonogram(label?: string | null): string {
  if (!label) return 'FP'
  const cleaned = label.replace(/^(pt\.?|cv\.?|tbk\.?|persero)\s+/gi, '')
  const words = cleaned
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !['PT', 'TBK', 'PERSERO', 'CV'].includes(w.toUpperCase()))
  if (words.length === 0) return 'FP'
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}
