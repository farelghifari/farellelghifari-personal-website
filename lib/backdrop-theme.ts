export type BackdropMotif =
  | 'compass'
  | 'linesplan'
  | 'offshore-rig'
  | 'bulk-carrier'
  | 'solar-vessel'
  | 'finance-bullion'
  | 'software-network'
  | 'ui-wireframe'
  | 'compliance-seal'
  | 'project-flow'
  | 'org-constellation'
  | 'media-grid'
  | 'science-orbit'
  | 'coffee-venture'
  | 'piping-isometric'
  | 'global-signal'
  | 'award-laurel'
  | 'horizon-waves'

export type BackdropTint = 'blue' | 'teal' | 'gold' | 'violet' | 'copper' | 'slate'
export type PlaneSize = 'hero' | 'wide' | 'medium' | 'compact'
export type PlaneAlign = 'center' | 'left' | 'right'

export interface PlaneSpec {
  id: string
  motif: BackdropMotif
  title?: string
  tag?: string
  /** Normalized scroll position (0..1) along the actual page height */
  at: number
  /** Resting viewport Y anchor (px) on desktop when scrollY === at * maxScroll */
  restTop: number
  /** Resting viewport Y anchor (px) on mobile (< 640px) */
  mobileRestTop?: number
  /** Gentle scroll parallax multiplier */
  speed: number
  /** Subtle horizontal drift multiplier on desktop */
  driftX: number
  size: PlaneSize
  align: PlaneAlign
  tintOverride?: BackdropTint
  hasCounter?: boolean
  /** Initial clip progress when first entering view (0..1) */
  initialDraw?: number
  /** Approximate desktop SVG height (px) used for offscreen culling */
  estHeight: number
}

export interface BackdropSpec {
  key: string
  isHome: boolean
  tint: BackdropTint
  showRulers: boolean
  showSpine: boolean
  planes: PlaneSpec[]
}

const HOME_SPEC: BackdropSpec = {
  key: 'home',
  isHome: true,
  tint: 'blue',
  showRulers: true,
  showSpine: true,
  planes: [
    {
      id: 'home-compass',
      motif: 'compass',
      title: 'COMPASS · 360°',
      at: 0.0,
      restTop: 96,
      mobileRestTop: 92,
      speed: 0.34,
      driftX: -0.025,
      size: 'compact',
      align: 'left',
      estHeight: 440,
    },
    {
      id: 'home-tanker',
      motif: 'linesplan',
      title: 'VLCC TANKER · PROFILE & BODY PLAN',
      at: 0.16,
      restTop: 115,
      mobileRestTop: 140,
      speed: 0.46,
      driftX: 0.03,
      size: 'wide',
      align: 'center',
      hasCounter: true,
      initialDraw: 0.28,
      estHeight: 360,
    },
    {
      id: 'home-rig',
      motif: 'offshore-rig',
      title: 'ENERGY · OFFSHORE & SHUTTLE TANKER',
      tag: 'OIL & GAS',
      at: 0.36,
      restTop: 120,
      mobileRestTop: 145,
      speed: 0.45,
      driftX: 0.025,
      size: 'wide',
      align: 'center',
      estHeight: 360,
    },
    {
      id: 'home-finance',
      motif: 'finance-bullion',
      title: 'FINANCE · BANKING, OPS & BULLION',
      tag: 'KPI · 999.9 FINE GOLD',
      at: 0.56,
      restTop: 120,
      mobileRestTop: 150,
      speed: 0.48,
      driftX: -0.03,
      size: 'medium',
      align: 'center',
      tintOverride: 'teal',
      initialDraw: 0.25,
      estHeight: 340,
    },
    {
      id: 'home-software',
      motif: 'software-network',
      title: 'ENGINEERING · SOFTWARE',
      tag: '<SYSTEMS · LIVE PACKETS />',
      at: 0.76,
      restTop: 125,
      mobileRestTop: 150,
      speed: 0.45,
      driftX: 0.025,
      size: 'medium',
      align: 'center',
      tintOverride: 'violet',
      initialDraw: 0.2,
      estHeight: 340,
    },
    {
      id: 'home-waves',
      motif: 'horizon-waves',
      at: 0.96,
      restTop: 220,
      mobileRestTop: 260,
      speed: 0.42,
      driftX: -0.04,
      size: 'wide',
      align: 'center',
      initialDraw: 0.2,
      estHeight: 260,
    },
  ],
}

function makeDetailSpec(
  key: string,
  tint: BackdropTint,
  primary: Omit<PlaneSpec, 'id' | 'at' | 'speed' | 'driftX' | 'estHeight'> & {
    speed?: number
    estHeight?: number
  },
  secondary?: {
    motif: BackdropMotif
    title?: string
    tag?: string
    tintOverride?: BackdropTint
    size?: PlaneSize
    align?: PlaneAlign
    restTop?: number
  }
): BackdropSpec {
  const planes: PlaneSpec[] = [
    {
      id: `${key}-primary`,
      at: 0.0,
      speed: primary.speed ?? 0.14,
      driftX: 0.01,
      estHeight: primary.estHeight ?? 360,
      initialDraw: primary.initialDraw ?? 1,
      ...primary,
      restTop: Math.max(primary.restTop, 168),
      mobileRestTop: Math.max(primary.mobileRestTop ?? primary.restTop, 152),
    },
  ]

  if (secondary) {
    planes.push({
      id: `${key}-secondary`,
      motif: secondary.motif,
      title: secondary.title,
      tag: secondary.tag,
      tintOverride: secondary.tintOverride,
      at: 1.0,
      restTop: secondary.restTop ?? 420,
      mobileRestTop: 430,
      speed: 0.1,
      driftX: -0.01,
      size: secondary.size ?? 'wide',
      align: secondary.align ?? 'center',
      initialDraw: 0.9,
      estHeight: 260,
    })
  }

  return {
    key,
    isHome: false,
    tint,
    showRulers: false,
    showSpine: false,
    planes,
  }
}

export function getBackdropSpec(pathname: string | null): BackdropSpec {
  const path = (pathname || '/').replace(/\/+$/, '') || '/'

  if (path === '/') return HOME_SPEC

  // --- EDUCATION ---
  if (path === '/education' || path === '/education/all') {
    return {
      key: 'education',
      isHome: false,
      tint: 'blue',
      showRulers: false,
      showSpine: false,
      planes: [
        {
          id: 'edu-linesplan',
          motif: 'linesplan',
          title: 'NAVAL ARCHITECTURE · LINESPLAN',
          tag: 'B.ENG · HULL & HYDRODYNAMICS',
          at: 0.0,
          restTop: 108,
          mobileRestTop: 112,
          speed: 0.16,
          driftX: 0.012,
          size: 'wide',
          align: 'center',
          hasCounter: true,
          initialDraw: 1,
          estHeight: 340,
        },
        {
          id: 'edu-orbit',
          motif: 'science-orbit',
          title: 'ACADEMIC · FOUNDATIONS & GEOMETRY',
          tag: 'STEM · RESEARCH',
          at: 1.0,
          restTop: 380,
          mobileRestTop: 390,
          speed: 0.12,
          driftX: -0.012,
          size: 'medium',
          align: 'right',
          initialDraw: 0.85,
          estHeight: 300,
        },
      ],
    }
  }

  if (path === '/education/edu-1') {
    return makeDetailSpec(
      'edu-undip',
      'blue',
      {
        motif: 'linesplan',
        title: 'NAVAL ARCHITECTURE · LINESPLAN',
        tag: 'DIPONEGORO UNIV. · 2019–2024',
        restTop: 110,
        mobileRestTop: 104,
        size: 'wide',
        align: 'center',
        hasCounter: true,
        initialDraw: 1,
      },
      {
        motif: 'compass',
        title: 'MARINE SYSTEMS · 360°',
        size: 'compact',
        align: 'right',
        restTop: 340,
      }
    )
  }

  if (path === '/education/edu-2') {
    return makeDetailSpec(
      'edu-sman1',
      'slate',
      {
        motif: 'science-orbit',
        title: 'FOUNDATIONS · SCIENCES',
        tag: 'SMA N 1 SEMARANG · 2016–2019',
        restTop: 118,
        mobileRestTop: 108,
        size: 'medium',
        align: 'right',
      },
      {
        motif: 'horizon-waves',
        size: 'wide',
        align: 'center',
        restTop: 460,
      }
    )
  }

  // --- EXPERIENCE ---
  if (path === '/experience' || path === '/experience/all') {
    return {
      key: 'experience',
      isHome: false,
      tint: 'blue',
      showRulers: false,
      showSpine: true,
      planes: [
        {
          id: 'exp-bullion',
          motif: 'finance-bullion',
          title: 'BANKING · BULLION & OPERATIONS',
          tag: 'AU 999.9 · BAO · CTO',
          at: 0.0,
          restTop: 110,
          mobileRestTop: 114,
          speed: 0.16,
          driftX: 0.012,
          size: 'medium',
          align: 'right',
          tintOverride: 'gold',
          initialDraw: 1,
          estHeight: 330,
        },
        {
          id: 'exp-maritime',
          motif: 'bulk-carrier',
          title: 'MARITIME · EXPORT & SURVEY',
          tag: 'CARGO · CLASS · SHIPYARD',
          at: 0.5,
          restTop: 170,
          mobileRestTop: 185,
          speed: 0.16,
          driftX: -0.012,
          size: 'wide',
          align: 'center',
          tintOverride: 'blue',
          initialDraw: 0.8,
          estHeight: 330,
        },
        {
          id: 'exp-software',
          motif: 'software-network',
          title: 'DIGITAL · UI/UX & FRONT-END',
          tag: '<PRODUCT · CODE />',
          at: 1.0,
          restTop: 280,
          mobileRestTop: 310,
          speed: 0.14,
          driftX: 0.01,
          size: 'medium',
          align: 'left',
          tintOverride: 'violet',
          initialDraw: 0.8,
          estHeight: 320,
        },
      ],
    }
  }

  if (path === '/experience/exp-mandiri') {
    return makeDetailSpec(
      'exp-mandiri',
      'gold',
      {
        motif: 'finance-bullion',
        title: 'BANKING · BULLION OPERATIONS',
        tag: 'AU 999.9 · BAO · CTO DIRECTORATE',
        restTop: 110,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'project-flow',
        title: 'PROCESS FLOW · PTO & ATGM',
        tag: 'ODP → SIGNED OFFICER',
        tintOverride: 'teal',
        size: 'medium',
        align: 'right',
        restTop: 430,
      }
    )
  }

  if (path === '/experience/exp-1') {
    return makeDetailSpec(
      'exp-adaro',
      'blue',
      {
        motif: 'bulk-carrier',
        title: 'EXPORT LOGISTICS · BULK SHIPPING',
        tag: 'COAL OPERATIONS · MARITIME',
        restTop: 112,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'global-signal',
        title: 'SHIPPING ROUTE · WAYPOINTS',
        size: 'compact',
        align: 'right',
        restTop: 390,
      }
    )
  }

  if (path === '/experience/exp-2') {
    return makeDetailSpec(
      'exp-bki',
      'blue',
      {
        motif: 'linesplan',
        title: 'MARINE SURVEY · CLASS INSPECTION',
        tag: 'BKI · HULL & SAFETY STANDARDS',
        restTop: 112,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
        hasCounter: true,
      },
      {
        motif: 'compliance-seal',
        title: 'CLASSIFICATION · COMPLIANCE',
        tintOverride: 'teal',
        size: 'compact',
        align: 'right',
        restTop: 390,
      }
    )
  }

  if (path === '/experience/exp-3') {
    return makeDetailSpec(
      'exp-zenius',
      'violet',
      {
        motif: 'ui-wireframe',
        title: 'DESIGN · UI/UX SYSTEMS',
        tag: 'WIREFRAME · PROTOTYPE · EDTECH',
        restTop: 112,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'media-grid',
        title: 'LAYOUT · GRID & COMPONENTS',
        size: 'compact',
        align: 'right',
        restTop: 400,
      }
    )
  }

  if (path === '/experience/exp-4') {
    return makeDetailSpec(
      'exp-goto',
      'violet',
      {
        motif: 'software-network',
        title: 'ENGINEERING · FRONT-END SYSTEMS',
        tag: '<REACT · API · LIVE PACKETS />',
        restTop: 114,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'ui-wireframe',
        title: 'INTERFACE · COMPONENT TREE',
        size: 'medium',
        align: 'right',
        restTop: 410,
      }
    )
  }

  if (path === '/experience/exp-5') {
    return makeDetailSpec(
      'exp-dkb',
      'blue',
      {
        motif: 'linesplan',
        title: 'SHIPYARD · CONSTRUCTION & REPAIR',
        tag: 'DKB · FIELD SUPERVISION',
        restTop: 112,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
        hasCounter: true,
      },
      {
        motif: 'horizon-waves',
        size: 'wide',
        align: 'center',
        restTop: 460,
      }
    )
  }

  // --- ORGANIZATION ---
  if (path === '/organization' || path === '/organization/all') {
    return {
      key: 'organization',
      isHome: false,
      tint: 'blue',
      showRulers: false,
      showSpine: false,
      planes: [
        {
          id: 'org-constellation',
          motif: 'org-constellation',
          title: 'LEADERSHIP · ORGANIZATION',
          tag: 'GOVERNANCE & TEAMS',
          at: 0.0,
          restTop: 110,
          mobileRestTop: 112,
          speed: 0.16,
          driftX: 0.012,
          size: 'wide',
          align: 'center',
          initialDraw: 1,
          estHeight: 330,
        },
        {
          id: 'org-solar',
          motif: 'solar-vessel',
          title: 'SOLAR BOAT · RESEARCH TEAM',
          tag: 'RMT · ELECTRICAL & SAFETY',
          at: 0.55,
          restTop: 210,
          mobileRestTop: 230,
          speed: 0.15,
          driftX: -0.012,
          size: 'medium',
          align: 'right',
          tintOverride: 'teal',
          initialDraw: 0.85,
          estHeight: 310,
        },
        {
          id: 'org-media',
          motif: 'media-grid',
          title: 'CREATIVE · MEDIA & EVENTS',
          tag: 'MARITIME FESTIVAL',
          at: 1.0,
          restTop: 320,
          mobileRestTop: 330,
          speed: 0.12,
          driftX: 0.01,
          size: 'medium',
          align: 'left',
          tintOverride: 'violet',
          initialDraw: 0.8,
          estHeight: 300,
        },
      ],
    }
  }

  if (path === '/organization/org-1' || path === '/organization/org-8') {
    return makeDetailSpec(
      path.endsWith('org-1') ? 'org-rmt' : 'org-ksatria',
      'teal',
      {
        motif: 'solar-vessel',
        title: 'SOLAR VESSEL · ELECTRICAL SYSTEM',
        tag: path.endsWith('org-1') ? 'RMT · MONACO EBC' : 'KSATRIA HYDROS · UNDIP',
        restTop: 114,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'linesplan',
        title: 'HULL FORM · HYDRODYNAMICS',
        tintOverride: 'blue',
        size: 'medium',
        align: 'right',
        restTop: 420,
      }
    )
  }

  if (
    path === '/organization/org-2' ||
    path === '/organization/org-3' ||
    path === '/organization/org-6' ||
    path === '/organization/org-7'
  ) {
    return makeDetailSpec(
      `org-media-${path.split('/').pop()}`,
      'violet',
      {
        motif: 'media-grid',
        title: 'MEDIA · CREATIVE & MARITIME',
        tag: path.includes('org-6') || path.includes('org-7') ? 'MARITIME FESTIVAL' : 'BEM NAVAL ARCH.',
        restTop: 116,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'org-constellation',
        title: 'TEAM · COLLABORATION',
        tintOverride: 'blue',
        size: 'compact',
        align: 'right',
        restTop: 400,
      }
    )
  }

  if (path.startsWith('/organization/')) {
    return makeDetailSpec(
      `org-${path.split('/').pop()}`,
      'blue',
      {
        motif: 'org-constellation',
        title: 'RESEARCH · STUDENT LEADERSHIP',
        tag: 'BEM DIPONEGORO UNIV.',
        restTop: 116,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'science-orbit',
        title: 'SCIENCE · ANALYSIS',
        size: 'compact',
        align: 'right',
        restTop: 400,
      }
    )
  }

  // --- PROJECTS ---
  if (path === '/projects' || path === '/projects/all') {
    return {
      key: 'projects',
      isHome: false,
      tint: 'blue',
      showRulers: false,
      showSpine: false,
      planes: [
        {
          id: 'proj-solar',
          motif: 'solar-vessel',
          title: 'APPLIED R&D · MARINE SYSTEMS',
          tag: 'THESIS & SOLAR VESSEL',
          at: 0.0,
          restTop: 112,
          mobileRestTop: 110,
          speed: 0.16,
          driftX: 0.012,
          size: 'wide',
          align: 'center',
          tintOverride: 'teal',
          initialDraw: 1,
          estHeight: 330,
        },
        {
          id: 'proj-coffee',
          motif: 'coffee-venture',
          title: 'VENTURE · SPECIALTY COFFEE',
          tag: 'BRAND · OPS · COGS',
          at: 1.0,
          restTop: 340,
          mobileRestTop: 360,
          speed: 0.14,
          driftX: -0.012,
          size: 'medium',
          align: 'right',
          tintOverride: 'copper',
          initialDraw: 0.85,
          estHeight: 310,
        },
      ],
    }
  }

  if (path === '/projects/business-1') {
    return makeDetailSpec(
      'proj-dnd-coffee',
      'copper',
      {
        motif: 'coffee-venture',
        title: 'VENTURE · SPECIALTY COFFEE',
        tag: 'DO NOT DISTURB COFFEE & CO',
        restTop: 116,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'project-flow',
        title: 'SUPPLY CHAIN · COGS & OPS',
        size: 'medium',
        align: 'right',
        restTop: 420,
      }
    )
  }

  if (path === '/projects/engineering-1') {
    return makeDetailSpec(
      'proj-thesis',
      'blue',
      {
        motif: 'linesplan',
        title: 'RESEARCH · VESSEL SYSTEMS',
        tag: 'UNDERGRADUATE THESIS · PUBLISHED',
        restTop: 112,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
        hasCounter: true,
      },
      {
        motif: 'science-orbit',
        title: 'STRUCTURAL · ANALYSIS',
        size: 'compact',
        align: 'right',
        restTop: 400,
      }
    )
  }

  if (path === '/projects/engineering-2') {
    return makeDetailSpec(
      'proj-rmt',
      'teal',
      {
        motif: 'solar-vessel',
        title: 'SOLAR VESSEL · DIPONEGORO 1.0',
        tag: 'MONACO ENERGY BOAT CHALLENGE',
        restTop: 114,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'award-laurel',
        title: 'INNOVATION PRIZE · 2023',
        tintOverride: 'gold',
        size: 'compact',
        align: 'right',
        restTop: 400,
      }
    )
  }

  if (path === '/projects/web-bdcs') {
    return makeDetailSpec(
      'proj-web-bdcs',
      'gold',
      {
        motif: 'finance-bullion',
        title: 'BULLION · BDCS CONTROL SYSTEM',
        tag: 'AU 999.9 · DASHBOARD UI/UX',
        restTop: 168,
        mobileRestTop: 152,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'software-network',
        title: 'SYSTEM · WEB ARCHITECTURE',
        tintOverride: 'blue',
        size: 'medium',
        align: 'right',
        restTop: 420,
      }
    )
  }

  if (path === '/projects/web-odp345') {
    return makeDetailSpec(
      'proj-web-odp345',
      'blue',
      {
        motif: 'org-constellation',
        title: 'COHORT · ODP BATCH 345',
        tag: 'CONTROLLING WEB PLATFORM',
        restTop: 168,
        mobileRestTop: 152,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'project-flow',
        title: 'TRACKING · WORKFLOW HUB',
        tintOverride: 'teal',
        size: 'medium',
        align: 'right',
        restTop: 420,
      }
    )
  }

  if (path === '/projects/web-umkm') {
    return makeDetailSpec(
      'proj-web-umkm',
      'teal',
      {
        motif: 'global-signal',
        title: 'BRANCH X · UMKM MAPPING',
        tag: 'GEOSPATIAL MONITORING DASHBOARD',
        restTop: 168,
        mobileRestTop: 152,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'project-flow',
        title: 'MONITORING · FIELD COVERAGE',
        size: 'medium',
        align: 'right',
        restTop: 420,
      }
    )
  }

  // --- CERTIFICATION ---
  if (path === '/certification' || path === '/certification/all') {
    return {
      key: 'certification',
      isHome: false,
      tint: 'teal',
      showRulers: false,
      showSpine: true,
      planes: [
        {
          id: 'cert-seal',
          motif: 'compliance-seal',
          title: 'CREDENTIALS · STANDARDS',
          tag: 'VERIFIED · 20 CERTIFICATES',
          at: 0.0,
          restTop: 108,
          mobileRestTop: 112,
          speed: 0.16,
          driftX: 0.012,
          size: 'medium',
          align: 'right',
          initialDraw: 1,
          estHeight: 330,
        },
        {
          id: 'cert-energy',
          motif: 'offshore-rig',
          title: 'ENERGY · OIL, GAS & GEOTHERMAL',
          tag: 'IWCF · PETROLEUM · PIPING',
          at: 0.5,
          restTop: 190,
          mobileRestTop: 210,
          speed: 0.15,
          driftX: -0.012,
          size: 'wide',
          align: 'center',
          tintOverride: 'blue',
          initialDraw: 0.85,
          estHeight: 340,
        },
        {
          id: 'cert-flow',
          motif: 'project-flow',
          title: 'PROJECT · SUPPLY CHAIN & TOOLS',
          tag: 'GOOGLE PM · OPS · CODE',
          at: 1.0,
          restTop: 310,
          mobileRestTop: 330,
          speed: 0.12,
          driftX: 0.01,
          size: 'medium',
          align: 'left',
          tintOverride: 'violet',
          initialDraw: 0.82,
          estHeight: 300,
        },
      ],
    }
  }

  if (path.startsWith('/certification/')) {
    const id = path.split('/').pop() || ''
    if (id === 'cert-1') {
      return makeDetailSpec(
        'cert-piping',
        'blue',
        {
          motif: 'piping-isometric',
          title: 'PIPING · STRESS ANALYSIS',
          tag: 'CAESAR II · ISOMETRIC',
          restTop: 116,
          mobileRestTop: 108,
          size: 'wide',
          align: 'center',
        },
        {
          motif: 'compliance-seal',
          title: 'ENGINEERING STANDARD',
          tintOverride: 'teal',
          size: 'compact',
          align: 'right',
          restTop: 410,
        }
      )
    }
    if (['cert-2', 'cert-3', 'cert-4', 'cert-5', 'cert-6'].includes(id)) {
      return makeDetailSpec(
        `cert-energy-${id}`,
        'blue',
        {
          motif: 'offshore-rig',
          title:
            id === 'cert-6'
              ? 'WELL CONTROL · IWCF LEVEL 1'
              : id === 'cert-5'
                ? 'PETROLEUM · ENGINEERING'
                : 'ENERGY · GEOTHERMAL & OCEAN',
          tag: 'ENERGY INFRASTRUCTURE',
          restTop: 114,
          mobileRestTop: 108,
          size: 'wide',
          align: 'center',
        },
        {
          motif: 'piping-isometric',
          title: 'PROCESS · SUBSURFACE FLOW',
          size: 'medium',
          align: 'right',
          restTop: 420,
        }
      )
    }
    if (['cert-7', 'cert-8', 'cert-9', 'cert-10', 'cert-11'].includes(id)) {
      return makeDetailSpec(
        `cert-hse-${id}`,
        'teal',
        {
          motif: 'compliance-seal',
          title: 'HSE · ISO COMPLIANCE STANDARD',
          tag: id === 'cert-7' ? 'BNSP · K3 SAFETY' : id === 'cert-11' ? 'SMK3 · PP 50/2012' : 'ISO MANAGEMENT SYSTEM',
          restTop: 112,
          mobileRestTop: 108,
          size: 'wide',
          align: 'center',
        },
        {
          motif: 'project-flow',
          title: 'PDCA · AUDIT & GOVERNANCE',
          size: 'medium',
          align: 'right',
          restTop: 410,
        }
      )
    }
    if (['cert-12', 'cert-13', 'cert-14', 'cert-15', 'cert-16'].includes(id)) {
      return makeDetailSpec(
        `cert-ops-${id}`,
        'teal',
        {
          motif: 'project-flow',
          title: id === 'cert-12' ? 'PROJECT MANAGEMENT · GOOGLE' : 'SUPPLY CHAIN & OPERATIONS',
          tag: 'PLANNING · PROCUREMENT · OPS',
          restTop: 116,
          mobileRestTop: 108,
          size: 'wide',
          align: 'center',
        },
        {
          motif: 'compliance-seal',
          title: 'VERIFIED CREDENTIAL',
          size: 'compact',
          align: 'right',
          restTop: 400,
        }
      )
    }
    if (['cert-17', 'cert-18', 'cert-19'].includes(id)) {
      return makeDetailSpec(
        `cert-code-${id}`,
        'violet',
        {
          motif: 'software-network',
          title: 'DIGITAL · SOFTWARE FUNDAMENTALS',
          tag: id === 'cert-18' ? 'GIT · VERSION CONTROL' : id === 'cert-19' ? 'JAVASCRIPT · LOGIC' : 'HTML & CSS · WEB',
          restTop: 116,
          mobileRestTop: 108,
          size: 'wide',
          align: 'center',
        },
        {
          motif: 'ui-wireframe',
          title: 'FRONTEND · ARCHITECTURE',
          size: 'medium',
          align: 'right',
          restTop: 410,
        }
      )
    }
    // cert-20 TOEFL or any other cert
    return makeDetailSpec(
      `cert-lang-${id}`,
      'blue',
      {
        motif: 'global-signal',
        title: id === 'cert-20' ? 'LANGUAGE · GLOBAL STANDARD' : 'CREDENTIAL · VERIFIED',
        tag: id === 'cert-20' ? 'ETS · TOEFL PROFICIENCY' : 'CERTIFICATION',
        restTop: 114,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'compliance-seal',
        title: 'ACCREDITATION SEAL',
        tintOverride: 'teal',
        size: 'compact',
        align: 'right',
        restTop: 400,
      }
    )
  }

  // --- VOLUNTEERING ---
  if (path.startsWith('/volunteering')) {
    return makeDetailSpec(
      'volunteering',
      'teal',
      {
        motif: 'org-constellation',
        title: 'COMMUNITY · IMPACT & K3',
        tag: 'KKN · SUSTAINABILITY',
        restTop: 116,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'horizon-waves',
        size: 'wide',
        align: 'center',
        restTop: 440,
      }
    )
  }

  // --- ACHIEVEMENT ---
  if (path.startsWith('/achievement')) {
    return makeDetailSpec(
      'achievement',
      'gold',
      {
        motif: 'award-laurel',
        title: 'RECOGNITION · AWARDS & HONORS',
        tag: 'MONACO EBC · KKCTBN · COMET',
        restTop: 114,
        mobileRestTop: 108,
        size: 'wide',
        align: 'center',
      },
      {
        motif: 'solar-vessel',
        title: 'PROTOTYPE · EXCELLENCE',
        tintOverride: 'teal',
        size: 'medium',
        align: 'right',
        restTop: 410,
      }
    )
  }

  // --- CONTACT & LINKS ---
  if (path === '/contact' || path === '/links') {
    return makeDetailSpec(
      path.slice(1),
      'blue',
      {
        motif: 'global-signal',
        title: 'JAKARTA · 6.2088° S · 106.8456° E',
        tag: path === '/links' ? 'ALL PROFILES' : 'DIRECT CHANNELS',
        restTop: 110,
        mobileRestTop: 96,
        size: 'medium',
        align: 'right',
        speed: 0.1,
      },
      {
        motif: 'compass',
        title: 'BEARING · UTC+7',
        size: 'compact',
        align: 'left',
        restTop: 380,
      }
    )
  }

  // Fallback
  return makeDetailSpec('default', 'slate', {
    motif: 'compass',
    title: 'PORTFOLIO · 360°',
    restTop: 112,
    mobileRestTop: 100,
    size: 'compact',
    align: 'right',
    speed: 0.12,
  })
}

export const TINT_CLASSES: Record<BackdropTint, string> = {
  blue: 'text-[#2236F0]/26 dark:text-[#C9CEFF]/28',
  teal: 'text-[#247A68]/28 dark:text-[#4CC9AA]/28',
  gold: 'text-[#A87A1E]/30 dark:text-[#E9C46A]/28',
  violet: 'text-[#6B4E9B]/28 dark:text-[#C5A8F5]/27',
  copper: 'text-[#8F5B2D]/28 dark:text-[#DEB586]/28',
  slate: 'text-[#4E5566]/26 dark:text-[#B8BFCC]/25',
}
