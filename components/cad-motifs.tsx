'use client'

import React from 'react'
import type { BackdropMotif } from '@/lib/backdrop-theme'

export const FINANCE_BARS = [
  { x: 48, h: 44 },
  { x: 96, h: 72 },
  { x: 144, h: 58 },
  { x: 192, h: 98 },
  { x: 240, h: 118 },
  { x: 288, h: 144 },
  { x: 336, h: 128 },
]

export const FINANCE_POINTS: Array<[number, number]> = [
  [62, 126],
  [110, 98],
  [158, 112],
  [206, 74],
  [254, 56],
  [302, 32],
  [350, 46],
]

interface CadMotifProps {
  motif: BackdropMotif
  svgRef?: (el: SVGSVGElement | null) => void
  wheelRef?: (el: SVGSVGElement | null) => void
  barRefs?: React.MutableRefObject<Array<SVGRectElement | null>>
  trendRef?: (el: SVGPolylineElement | null) => void
  dotRefs?: React.MutableRefObject<Array<SVGCircleElement | null>>
}

export function CadMotif({
  motif,
  svgRef,
  wheelRef,
  barRefs,
  trendRef,
  dotRefs,
}: CadMotifProps) {
  switch (motif) {
    case 'compass':
      return (
        <svg ref={wheelRef ?? svgRef} viewBox="0 0 420 420" fill="none" className="w-full h-auto">
          <circle cx="210" cy="210" r="190" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="210" cy="210" r="170" stroke="currentColor" strokeWidth="1" opacity="0.7" />
          <circle cx="210" cy="210" r="122" stroke="currentColor" strokeWidth="0.9" opacity="0.75" />
          <circle cx="210" cy="210" r="68" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
          <circle cx="210" cy="210" r="14" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="210" cy="210" r="3.5" fill="currentColor" />
          {Array.from({ length: 24 }, (_, i) => i * 15).map((deg) => (
            <line
              key={deg}
              x1="210"
              y1="20"
              x2="210"
              y2={deg % 90 === 0 ? '44' : deg % 30 === 0 ? '34' : '27'}
              stroke="currentColor"
              strokeWidth={deg % 90 === 0 ? '2' : '1'}
              transform={`rotate(${deg} 210 210)`}
            />
          ))}
          <polygon points="210,58 224,210 210,188 196,210" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.22" />
          <polygon points="210,362 224,210 210,232 196,210" stroke="currentColor" strokeWidth="1.2" fill="none" />
          <polygon points="58,210 210,196 188,210 210,224" stroke="currentColor" strokeWidth="1.1" fill="none" />
          <polygon points="362,210 210,196 232,210 210,224" stroke="currentColor" strokeWidth="1.1" fill="none" />
          <text x="203" y="51" fill="currentColor" fontSize="15" fontFamily="monospace" fontWeight="600">N</text>
          <text x="204" y="381" fill="currentColor" fontSize="13" fontFamily="monospace">S</text>
          <text x="372" y="215" fill="currentColor" fontSize="13" fontFamily="monospace">E</text>
          <text x="34" y="215" fill="currentColor" fontSize="13" fontFamily="monospace">W</text>
        </svg>
      )

    case 'linesplan':
      return (
        <svg ref={svgRef} viewBox="0 0 820 220" fill="none" className="w-full h-auto">
          <line x1="12" y1="148" x2="590" y2="148" stroke="currentColor" strokeWidth="1" opacity="0.55" />
          <line x1="12" y1="186" x2="590" y2="186" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
          <path
            d="M36 122 L38 164 C38 176, 52 184, 70 184 L506 184 C534 184, 548 170, 548 158 C548 150, 540 144, 530 142 L538 122 L568 106 L574 96 L512 108 L148 108 L138 122 Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="148" y1="108" x2="512" y2="108" stroke="currentColor" strokeWidth="1.4" />
          <line x1="38" y1="138" x2="544" y2="138" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
          {[190, 244, 298, 352, 406, 460].map((x) => (
            <line key={x} x1={x} y1="108" x2={x} y2="184" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
          ))}
          <line x1="158" y1="100" x2="498" y2="100" stroke="currentColor" strokeWidth="1.2" />
          <rect x="316" y="88" width="44" height="12" rx="1" stroke="currentColor" strokeWidth="1.2" />
          <line x1="328" y1="88" x2="328" y2="108" stroke="currentColor" strokeWidth="1" />
          <line x1="348" y1="88" x2="348" y2="108" stroke="currentColor" strokeWidth="1" />
          <line x1="528" y1="105" x2="528" y2="68" stroke="currentColor" strokeWidth="1.2" />
          <line x1="520" y1="78" x2="536" y2="78" stroke="currentColor" strokeWidth="0.9" />
          <path
            d="M52 122 L52 72 L134 72 L134 122 M64 72 L64 48 L120 48 L120 72 M78 48 L78 30 L108 30 L108 48"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="82" y1="38" x2="106" y2="38" stroke="currentColor" strokeWidth="1.5" />
          <line x1="68" y1="58" x2="116" y2="58" stroke="currentColor" strokeWidth="1.2" />
          <path d="M92 30 V12 M84 18 H100" stroke="currentColor" strokeWidth="1.2" />
          <path d="M56 72 L60 40 L74 40 L74 72" stroke="currentColor" strokeWidth="1.4" />
          <rect x="42" y="168" width="10" height="16" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="60" cy="176" r="5" stroke="currentColor" strokeWidth="1.2" />
          <text x="16" y="143" fill="currentColor" fontSize="9.5" fontFamily="monospace">WL</text>
          <text x="16" y="200" fill="currentColor" fontSize="9.5" fontFamily="monospace">BL</text>
          <text x="275" y="204" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="1.4">PROFILE VIEW</text>
          <line x1="610" y1="18" x2="610" y2="206" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
          <line x1="716" y1="12" x2="716" y2="196" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          <line x1="628" y1="148" x2="804" y2="148" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          <path
            d="M642 108 C646 146, 654 182, 692 184 L740 184 C778 182, 786 146, 790 108 Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M656 108 C660 144, 668 172, 698 174 L734 174 C764 172, 772 144, 776 108" stroke="currentColor" strokeWidth="1" opacity="0.65" />
          <path d="M674 108 C678 138, 684 162, 704 164 L728 164 C748 162, 754 138, 758 108" stroke="currentColor" strokeWidth="0.85" opacity="0.5" />
          <path d="M642 108 Q716 100 790 108" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="716" cy="176" r="8" stroke="currentColor" strokeWidth="1.1" />
          <path
            d="M672 106 L672 68 L760 68 L760 106 M652 46 L780 46 L776 58 L656 58 Z M686 68 L686 58 M746 68 L746 58 M696 46 L696 28 L736 28 L736 46"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="700" y1="36" x2="732" y2="36" stroke="currentColor" strokeWidth="1.4" />
          <path d="M716 28 V10 M704 16 H728" stroke="currentColor" strokeWidth="1.2" />
          <text x="708" y="210" fill="currentColor" fontSize="9" fontFamily="monospace">CL</text>
          <text x="664" y="204" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="1.2">FRONT VIEW</text>
        </svg>
      )

    case 'offshore-rig':
      return (
        <svg ref={svgRef} viewBox="0 0 640 230" fill="none" className="w-full h-auto overflow-visible">
          <path d="M98 114 L112 30 L126 30 L140 114" stroke="currentColor" strokeWidth="1.8" />
          <line x1="103" y1="88" x2="135" y2="88" stroke="currentColor" strokeWidth="1" />
          <line x1="107" y1="60" x2="131" y2="60" stroke="currentColor" strokeWidth="1" />
          <line x1="98" y1="114" x2="135" y2="88" stroke="currentColor" strokeWidth="0.9" />
          <line x1="140" y1="114" x2="103" y2="88" stroke="currentColor" strokeWidth="0.9" />
          <line x1="204" y1="114" x2="262" y2="54" stroke="currentColor" strokeWidth="1.6" />
          <g>
            <circle cx="266" cy="34" r="14" fill="currentColor" fillOpacity="0.22" className="animate-flare-halo" />
            <path d="M266 51 C254 44, 255 24, 266 6 C277 24, 278 44, 266 51 Z" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.2" className="animate-flare-outer" />
            <path d="M266 49 C260 43, 261 32, 266 24 C271 32, 272 43, 266 49 Z" fill="currentColor" fillOpacity="0.52" className="animate-flare-inner" />
          </g>
          <rect x="48" y="114" width="176" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="158" y="86" width="50" height="28" rx="2" stroke="currentColor" strokeWidth="1.3" />
          <rect x="60" y="92" width="28" height="22" rx="2" stroke="currentColor" strokeWidth="1.2" />
          <line x1="72" y1="134" x2="58" y2="206" stroke="currentColor" strokeWidth="1.7" />
          <line x1="202" y1="134" x2="216" y2="206" stroke="currentColor" strokeWidth="1.7" />
          <line x1="66" y1="170" x2="208" y2="170" stroke="currentColor" strokeWidth="1" />
          <line x1="72" y1="134" x2="208" y2="170" stroke="currentColor" strokeWidth="0.9" />
          <line x1="202" y1="134" x2="66" y2="170" stroke="currentColor" strokeWidth="0.9" />
          <path d="M12 168 Q 42 158, 72 168 T 132 168 T 192 168 T 252 168 T 312 168 T 372 168 T 432 168 T 492 168 T 552 168 T 612 168" stroke="currentColor" strokeWidth="1.1" />
          <path d="M142 134 V202 Q142 214 156 214 H308 Q328 214 334 196 L354 152" stroke="currentColor" strokeWidth="1.6" />
          <path d="M348 140 L356 172 C360 182, 376 186, 396 186 L576 186 C596 186, 608 178, 610 166 L614 134 L548 134 L544 140 Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <line x1="364" y1="156" x2="606" y2="156" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
          {[418, 464, 510].map((x) => (
            <line key={x} x1={x} y1="140" x2={x} y2="186" stroke="currentColor" strokeWidth="0.85" opacity="0.55" />
          ))}
          <rect x="448" y="128" width="28" height="12" rx="1" stroke="currentColor" strokeWidth="1.1" />
          <path d="M556 134 L556 102 L598 102 L598 134 M564 102 L564 84 L590 84 L590 102 M576 84 V68" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <text x="86" y="224" fill="currentColor" fontSize="9" fontFamily="monospace">PLATFORM</text>
          <text x="442" y="206" fill="currentColor" fontSize="9" fontFamily="monospace">SHUTTLE TANKER</text>
        </svg>
      )

    case 'bulk-carrier':
      return (
        <svg ref={svgRef} viewBox="0 0 680 215" fill="none" className="w-full h-auto">
          {/* Shipping route dashed arc & coordinate waypoints */}
          <path d="M60 44 Q 290 -6, 592 52" stroke="currentColor" strokeWidth="1.1" strokeDasharray="5 6" opacity="0.7" />
          <circle cx="60" cy="44" r="4" fill="currentColor" />
          <circle cx="326" cy="20" r="3" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="592" cy="52" r="4" fill="currentColor" />
          <text x="42" y="64" fill="currentColor" fontSize="8.5" fontFamily="monospace">KALIMANTAN</text>
          <text x="560" y="70" fill="currentColor" fontSize="8.5" fontFamily="monospace">EXPORT PORT</text>

          {/* Port gantry crane on right */}
          <path d="M610 176 L622 66 L646 66 L658 176 M614 114 H654 M622 86 L552 86 M574 86 L574 116" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="566" y="116" width="16" height="10" stroke="currentColor" strokeWidth="1.1" />

          {/* Bulk carrier hull */}
          <path d="M36 122 L44 166 C48 176, 62 180, 82 180 L488 180 C514 180, 526 168, 534 152 L546 118 L480 122 L126 122 L114 114 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          {/* Cargo holds with mounded bulk coal geometry */}
          {[156, 232, 308, 384].map((x) => (
            <g key={x}>
              <rect x={x} y="106" width="60" height="16" stroke="currentColor" strokeWidth="1.3" />
              <path d={`M${x + 6} 106 Q ${x + 30} 92, ${x + 54} 106`} stroke="currentColor" strokeWidth="1.1" fill="currentColor" fillOpacity="0.12" />
              <line x1={x} y1="122" x2={x} y2="180" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
            </g>
          ))}
          {/* Deck cranes between holds */}
          <path d="M224 122 V92 L248 76 M376 122 V92 L400 76" stroke="currentColor" strokeWidth="1.2" />
          {/* Aft bridge */}
          <path d="M52 122 V78 H114 V122 M64 78 V58 H102 V78 M82 58 V42" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="68" y1="68" x2="98" y2="68" stroke="currentColor" strokeWidth="1.2" />
          {/* Waterline */}
          <path d="M12 162 Q 42 154, 72 162 T 132 162 T 192 162 T 252 162 T 312 162 T 372 162 T 432 162 T 492 162 T 552 162 T 612 162" stroke="currentColor" strokeWidth="1" opacity="0.65" />
          <text x="278" y="199" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="1.2">BULK CARRIER · DWT</text>
        </svg>
      )

    case 'solar-vessel':
      return (
        <svg ref={svgRef} viewBox="0 0 640 215" fill="none" className="w-full h-auto">
          {/* Sleek solar catamaran side profile */}
          <path d="M36 138 L92 168 H492 C526 168, 558 152, 588 128 L552 132 H102 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          {/* Elevated solar canopy array */}
          <path d="M120 100 L446 92 L470 102 L144 108 Z" stroke="currentColor" strokeWidth="1.7" fill="currentColor" fillOpacity="0.12" strokeLinejoin="round" />
          {[184, 248, 312, 376].map((x) => (
            <line key={x} x1={x} y1="98" x2={x + 12} y2="107" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
          ))}
          {/* Support struts */}
          <line x1="156" y1="108" x2="146" y2="132" stroke="currentColor" strokeWidth="1.4" />
          <line x1="428" y1="102" x2="438" y2="132" stroke="currentColor" strokeWidth="1.4" />
          {/* Cockpit & aerodynamic fairing */}
          <path d="M236 132 C256 112, 316 112, 342 132" stroke="currentColor" strokeWidth="1.4" />
          {/* Rear electric outboard thruster & propeller */}
          <path d="M96 132 L76 154 L76 178" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="70" cy="176" rx="10" ry="4" stroke="currentColor" strokeWidth="1.1" />
          {/* Electrical power schematic strip above */}
          <g transform="translate(110, 26)">
            <rect x="0" y="0" width="66" height="32" rx="4" stroke="currentColor" strokeWidth="1.2" />
            <text x="16" y="19" fill="currentColor" fontSize="8.5" fontFamily="monospace">PV 48V</text>
            <line x1="66" y1="16" x2="112" y2="16" stroke="currentColor" strokeWidth="1.1" />
            <rect x="112" y="0" width="66" height="32" rx="4" stroke="currentColor" strokeWidth="1.2" />
            <text x="128" y="19" fill="currentColor" fontSize="8.5" fontFamily="monospace">MPPT</text>
            <line x1="178" y1="16" x2="224" y2="16" stroke="currentColor" strokeWidth="1.1" />
            <rect x="224" y="0" width="66" height="32" rx="4" stroke="currentColor" strokeWidth="1.2" />
            <text x="239" y="19" fill="currentColor" fontSize="8.5" fontFamily="monospace">LiFePO</text>
            <line x1="290" y1="16" x2="336" y2="16" stroke="currentColor" strokeWidth="1.1" />
            <circle cx="358" cy="16" r="18" stroke="currentColor" strokeWidth="1.3" />
            <text x="344" y="19" fill="currentColor" fontSize="8.5" fontFamily="monospace">BLDC</text>
          </g>
          {/* Water wave */}
          <path d="M12 174 Q 52 164, 92 174 T 172 174 T 252 174 T 332 174 T 412 174 T 492 174 T 572 174 T 628 174" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
          <text x="242" y="202" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="1.2">ELECTRIC PROPULSION · 1.0</text>
        </svg>
      )

    case 'finance-bullion':
      return (
        <svg ref={svgRef} viewBox="0 0 640 220" fill="none" className="w-full h-auto">
          <line x1="30" y1="20" x2="30" y2="188" stroke="currentColor" strokeWidth="1.4" />
          <line x1="30" y1="188" x2="402" y2="188" stroke="currentColor" strokeWidth="1.4" />
          {[58, 102, 146].map((yLine) => (
            <line key={yLine} x1="30" y1={yLine} x2="402" y2={yLine} stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
          ))}
          {FINANCE_BARS.map((b, i) => (
            <rect
              key={b.x}
              ref={(el) => {
                if (barRefs) barRefs.current[i] = el
              }}
              x={b.x}
              y={188 - b.h}
              width="28"
              height={b.h}
              rx="3"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="currentColor"
              fillOpacity="0.2"
              style={{ transformOrigin: `${b.x + 14}px 188px` }}
            />
          ))}
          <polyline
            ref={trendRef}
            points={FINANCE_POINTS.map(([x, y]) => `${x},${y}`).join(' ')}
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {FINANCE_POINTS.map(([cx, cy], i) => (
            <circle
              key={cx}
              ref={(el) => {
                if (dotRefs) dotRefs.current[i] = el
              }}
              cx={cx}
              cy={cy}
              r="4.5"
              fill="currentColor"
              style={{ transformOrigin: `${cx}px ${cy}px` }}
            />
          ))}
          <text x="52" y="206" fill="currentColor" fontSize="10" fontFamily="monospace">Q1</text>
          <text x="196" y="206" fill="currentColor" fontSize="10" fontFamily="monospace">Q2</text>
          <text x="292" y="206" fill="currentColor" fontSize="10" fontFamily="monospace">Q3</text>
          <text x="340" y="206" fill="currentColor" fontSize="10" fontFamily="monospace">Q4</text>
          <line x1="422" y1="24" x2="422" y2="196" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
          <g>
            <path d="M442 182 L456 154 L518 154 L530 182 Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.14" strokeLinejoin="round" />
            <path d="M456 154 L468 142 L512 142 L518 154" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M538 182 L552 154 L614 154 L626 182 Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.14" strokeLinejoin="round" />
            <path d="M552 154 L564 142 L608 142 L614 154" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M490 144 L504 114 L566 114 L578 144 Z" stroke="currentColor" strokeWidth="1.7" fill="currentColor" fillOpacity="0.2" strokeLinejoin="round" />
            <path d="M504 114 L516 102 L560 102 L566 114" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
            <text x="515" y="133" fill="currentColor" fontSize="9" fontFamily="monospace" fontWeight="600">999.9</text>
            <text x="466" y="172" fill="currentColor" fontSize="8" fontFamily="monospace">AU</text>
            <text x="562" y="172" fill="currentColor" fontSize="8" fontFamily="monospace">AU</text>
            <circle cx="534" cy="58" r="26" stroke="currentColor" strokeWidth="1.3" />
            <circle cx="534" cy="58" r="19" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
            <text x="520" y="61" fill="currentColor" fontSize="9.5" fontFamily="monospace" fontWeight="600">BULLION</text>
            <text x="498" y="206" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="1.2">GOLD RESERVE</text>
          </g>
        </svg>
      )

    case 'software-network':
      return (
        <svg ref={svgRef} viewBox="0 0 460 206" fill="none" className="w-full h-auto">
          <rect x="10" y="14" width="248" height="172" rx="14" stroke="currentColor" strokeWidth="1.6" />
          <line x1="10" y1="46" x2="258" y2="46" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="34" cy="30" r="4" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="50" cy="30" r="4" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="66" cy="30" r="4" stroke="currentColor" strokeWidth="1.2" />
          <text x="30" y="84" fill="currentColor" fontSize="19" fontFamily="monospace" fontWeight="500">&lt;App /&gt;</text>
          <rect x="128" y="68" width="9" height="20" fill="currentColor" className="animate-cursor-blink" />
          <line x1="30" y1="108" x2="176" y2="108" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="48" y1="130" x2="218" y2="130" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="48" y1="152" x2="146" y2="152" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M258 98 L340 44" stroke="currentColor" strokeWidth="1.4" />
          <path d="M258 98 L382 104" stroke="currentColor" strokeWidth="1.4" />
          <path d="M258 98 L342 164" stroke="currentColor" strokeWidth="1.4" />
          <rect width="8" height="6" rx="1" x="-4" y="-3" fill="currentColor" opacity="0.88">
            <animateMotion dur="2.6s" repeatCount="indefinite" path="M258 98 L340 44" />
          </rect>
          <circle r="4" fill="currentColor" opacity="0.85">
            <animateMotion dur="2.2s" repeatCount="indefinite" begin="0.4s" path="M382 104 L258 98" />
          </circle>
          <rect width="8" height="6" rx="1" x="-4" y="-3" fill="currentColor" opacity="0.82">
            <animateMotion dur="2.9s" repeatCount="indefinite" begin="0.9s" path="M258 98 L342 164" />
          </rect>
          <circle r="3.5" fill="currentColor" opacity="0.72">
            <animateMotion dur="2.5s" repeatCount="indefinite" begin="1.2s" path="M340 44 L258 98" />
          </circle>
          <circle cx="352" cy="44" r="18" stroke="currentColor" strokeWidth="1.5" />
          <text x="342" y="48" fill="currentColor" fontSize="9" fontFamily="monospace">API</text>
          <circle cx="400" cy="104" r="21" stroke="currentColor" strokeWidth="1.7" />
          <text x="387" y="108" fill="currentColor" fontSize="9" fontFamily="monospace">CORE</text>
          <circle cx="352" cy="164" r="16" stroke="currentColor" strokeWidth="1.5" />
          <text x="345" y="168" fill="currentColor" fontSize="9" fontFamily="monospace">DB</text>
        </svg>
      )

    case 'ui-wireframe':
      return (
        <svg ref={svgRef} viewBox="0 0 600 215" fill="none" className="w-full h-auto">
          {/* Desktop artboard */}
          <rect x="18" y="18" width="356" height="178" rx="14" stroke="currentColor" strokeWidth="1.6" />
          <line x1="18" y1="48" x2="374" y2="48" stroke="currentColor" strokeWidth="1" opacity="0.7" />
          <rect x="38" y="64" width="144" height="72" rx="8" stroke="currentColor" strokeWidth="1.3" fill="currentColor" fillOpacity="0.08" />
          <line x1="198" y1="74" x2="352" y2="74" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="198" y1="96" x2="322" y2="96" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <rect x="198" y="114" width="84" height="22" rx="11" stroke="currentColor" strokeWidth="1.3" />
          <rect x="38" y="150" width="96" height="30" rx="6" stroke="currentColor" strokeWidth="1" opacity="0.7" />
          <rect x="148" y="150" width="96" height="30" rx="6" stroke="currentColor" strokeWidth="1" opacity="0.7" />
          <rect x="258" y="150" width="96" height="30" rx="6" stroke="currentColor" strokeWidth="1" opacity="0.7" />
          {/* Bezier handle curve */}
          <path d="M398 156 C 424 68, 456 184, 492 52" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 4" />
          <circle cx="424" cy="96" r="4" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="456" cy="144" r="4" stroke="currentColor" strokeWidth="1.3" />
          {/* Mobile viewport frame */}
          <rect x="504" y="28" width="78" height="156" rx="14" stroke="currentColor" strokeWidth="1.6" />
          <line x1="530" y1="42" x2="556" y2="42" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="516" y="58" width="54" height="44" rx="6" stroke="currentColor" strokeWidth="1.1" fill="currentColor" fillOpacity="0.1" />
          <line x1="518" y1="116" x2="568" y2="116" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="518" y1="130" x2="554" y2="130" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
          <rect x="518" y="148" width="50" height="20" rx="10" stroke="currentColor" strokeWidth="1.1" />
          <text x="160" y="210" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="1.2">GRID · 8PT · DESIGN SYSTEM</text>
        </svg>
      )

    case 'compliance-seal':
      return (
        <svg ref={svgRef} viewBox="0 0 600 220" fill="none" className="w-full h-auto">
          {/* Concentric guilloche certification seal */}
          <g transform="translate(150, 110)">
            <circle cx="0" cy="0" r="88" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="76" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
            <circle cx="0" cy="0" r="56" stroke="currentColor" strokeWidth="1.3" />
            <circle cx="0" cy="0" r="38" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
            {Array.from({ length: 16 }, (_, i) => i * 22.5).map((deg) => (
              <line key={deg} x1="0" y1="-88" x2="0" y2="-79" stroke="currentColor" strokeWidth="1.2" transform={`rotate(${deg})`} />
            ))}
            {/* Check shield inside seal */}
            <path d="M0 -22 L18 -14 V2 C18 16, 10 24, 0 28 C-10 24, -18 16, -18 2 V-14 Z" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.12" />
            <path d="M-7 2 L-2 8 L9 -5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* PDCA cycle & ISO standards matrix */}
          <g transform="translate(320, 42)">
            <rect x="0" y="0" width="110" height="44" rx="8" stroke="currentColor" strokeWidth="1.3" />
            <text x="16" y="26" fill="currentColor" fontSize="10" fontFamily="monospace">ISO 9001</text>
            <rect x="132" y="0" width="110" height="44" rx="8" stroke="currentColor" strokeWidth="1.3" />
            <text x="144" y="26" fill="currentColor" fontSize="10" fontFamily="monospace">ISO 14001</text>
            <rect x="0" y="66" width="110" height="44" rx="8" stroke="currentColor" strokeWidth="1.3" />
            <text x="14" y="92" fill="currentColor" fontSize="10" fontFamily="monospace">ISO 45001</text>
            <rect x="132" y="66" width="110" height="44" rx="8" stroke="currentColor" strokeWidth="1.3" />
            <text x="148" y="92" fill="currentColor" fontSize="10" fontFamily="monospace">SMK3 · K3</text>
            <line x1="110" y1="22" x2="132" y2="22" stroke="currentColor" strokeWidth="1.2" />
            <line x1="110" y1="88" x2="132" y2="88" stroke="currentColor" strokeWidth="1.2" />
            <line x1="55" y1="44" x2="55" y2="66" stroke="currentColor" strokeWidth="1.2" />
            <line x1="187" y1="44" x2="187" y2="66" stroke="currentColor" strokeWidth="1.2" />
            <text x="48" y="138" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="1.2">PLAN · DO · CHECK · ACT</text>
          </g>
        </svg>
      )

    case 'project-flow':
      return (
        <svg ref={svgRef} viewBox="0 0 640 210" fill="none" className="w-full h-auto">
          {/* Gantt timeline grid */}
          <line x1="40" y1="28" x2="40" y2="178" stroke="currentColor" strokeWidth="1.3" />
          <line x1="40" y1="178" x2="600" y2="178" stroke="currentColor" strokeWidth="1.3" />
          {[140, 260, 380, 500].map((x) => (
            <line key={x} x1={x} y1="28" x2={x} y2="178" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 6" opacity="0.55" />
          ))}
          {/* Horizontal phase bars */}
          <rect x="64" y="42" width="136" height="22" rx="11" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.14" />
          <text x="84" y="56" fill="currentColor" fontSize="8.5" fontFamily="monospace">INITIATE</text>
          <rect x="176" y="76" width="174" height="22" rx="11" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.18" />
          <text x="200" y="90" fill="currentColor" fontSize="8.5" fontFamily="monospace">PLAN &amp; PTO FLOW</text>
          <rect x="310" y="110" width="172" height="22" rx="11" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.14" />
          <text x="336" y="124" fill="currentColor" fontSize="8.5" fontFamily="monospace">EXECUTE &amp; OPS</text>
          <rect x="448" y="144" width="130" height="22" rx="11" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.22" />
          <text x="476" y="158" fill="currentColor" fontSize="8.5" fontFamily="monospace">DELIVERY</text>
          {/* Milestone diamond links */}
          <path d="M200 53 H216 V76 M350 87 H366 V110 M482 121 H496 V144" stroke="currentColor" strokeWidth="1.1" />
          <polygon points="592,155 599,148 606,155 599,162" stroke="currentColor" strokeWidth="1.3" fill="currentColor" fillOpacity="0.25" />
          <text x="230" y="198" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="1.2">WORKFLOW · GANTT · SUPPLY CHAIN</text>
        </svg>
      )

    case 'org-constellation':
      return (
        <svg ref={svgRef} viewBox="0 0 620 220" fill="none" className="w-full h-auto">
          {/* Concentric governance rings */}
          <circle cx="310" cy="110" r="96" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 6" opacity="0.55" />
          <circle cx="310" cy="110" r="62" stroke="currentColor" strokeWidth="1" opacity="0.65" />
          {/* Spoke links */}
          {[
            [310, 110, 150, 56],
            [310, 110, 150, 164],
            [310, 110, 470, 56],
            [310, 110, 470, 164],
            [150, 56, 72, 110],
            [150, 164, 72, 110],
            [470, 56, 548, 110],
            [470, 164, 548, 110],
          ].map(([x1, y1, x2, y2], idx) => (
            <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
          ))}
          {/* Center executive hub */}
          <circle cx="310" cy="110" r="24" stroke="currentColor" strokeWidth="1.8" fill="currentColor" fillOpacity="0.14" />
          <text x="294" y="114" fill="currentColor" fontSize="9.5" fontFamily="monospace" fontWeight="600">LEAD</text>
          {/* Division nodes */}
          {[
            { cx: 150, cy: 56, label: 'R&D' },
            { cx: 150, cy: 164, label: 'OPS' },
            { cx: 470, cy: 56, label: 'MEDIA' },
            { cx: 470, cy: 164, label: 'SAFETY' },
          ].map((n) => (
            <g key={n.label}>
              <circle cx={n.cx} cy={n.cy} r="18" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.08" />
              <text x={n.cx} y={n.cy + 3.5} textAnchor="middle" fill="currentColor" fontSize="7.5" fontFamily="monospace">{n.label}</text>
            </g>
          ))}
          <circle cx="72" cy="110" r="10" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="548" cy="110" r="10" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      )

    case 'media-grid':
      return (
        <svg ref={svgRef} viewBox="0 0 580 210" fill="none" className="w-full h-auto">
          {/* Editorial viewfinder frame with rule-of-thirds grid */}
          <rect x="42" y="24" width="278" height="162" rx="10" stroke="currentColor" strokeWidth="1.6" />
          <line x1="135" y1="24" x2="135" y2="186" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          <line x1="227" y1="24" x2="227" y2="186" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          <line x1="42" y1="78" x2="320" y2="78" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          <line x1="42" y1="132" x2="320" y2="132" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          <circle cx="135" cy="78" r="6" stroke="currentColor" strokeWidth="1.3" />
          <path d="M56 38 V52 M56 38 H70 M306 38 V52 M306 38 H292 M56 172 V158 M56 172 H70 M306 172 V158 M306 172 H292" stroke="currentColor" strokeWidth="1.6" />
          {/* Camera aperture iris */}
          <g transform="translate(454, 105)">
            <circle cx="0" cy="0" r="70" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="0" cy="0" r="46" stroke="currentColor" strokeWidth="1" opacity="0.65" />
            <polygon points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14" stroke="currentColor" strokeWidth="1.3" fill="currentColor" fillOpacity="0.1" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <line key={deg} x1="0" y1="-28" x2="40" y2="-56" stroke="currentColor" strokeWidth="1" transform={`rotate(${deg})`} opacity="0.7" />
            ))}
          </g>
          <text x="116" y="203" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="1.2">16:9 · COMPOSITION</text>
        </svg>
      )

    case 'science-orbit':
      return (
        <svg ref={svgRef} viewBox="0 0 560 220" fill="none" className="w-full h-auto">
          {/* Graduated protractor arc */}
          <g transform="translate(154, 166)">
            <path d="M-110 0 A 110 110 0 0 1 110 0 Z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M-74 0 A 74 74 0 0 1 74 0" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
            {Array.from({ length: 13 }, (_, i) => i * 15).map((deg) => (
              <line key={deg} x1="-110" y1="0" x2="-96" y2="0" stroke="currentColor" strokeWidth="1" transform={`rotate(${deg})`} />
            ))}
            <line x1="0" y1="0" x2="62" y2="-90" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
          </g>
          {/* Orbital ellipses & sine wave */}
          <g transform="translate(418, 108)">
            <ellipse cx="0" cy="0" rx="88" ry="30" stroke="currentColor" strokeWidth="1.3" transform="rotate(-24)" />
            <ellipse cx="0" cy="0" rx="88" ry="30" stroke="currentColor" strokeWidth="1.3" transform="rotate(24)" />
            <ellipse cx="0" cy="0" rx="88" ry="30" stroke="currentColor" strokeWidth="1" transform="rotate(90)" opacity="0.7" />
            <circle cx="0" cy="0" r="8" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="76" cy="-18" r="4.5" fill="currentColor" />
            <circle cx="-64" cy="-34" r="4" fill="currentColor" />
          </g>
          <path d="M36 198 Q 96 178, 156 198 T 276 198 T 396 198 T 516 198" stroke="currentColor" strokeWidth="1.1" opacity="0.6" />
        </svg>
      )

    case 'coffee-venture':
      return (
        <svg ref={svgRef} viewBox="0 0 600 220" fill="none" className="w-full h-auto">
          {/* Minimalist pour-over vessel geometry */}
          <g transform="translate(150, 108)">
            <path d="M-54 -52 H54 L20 2 H-20 Z" stroke="currentColor" strokeWidth="1.7" fill="currentColor" fillOpacity="0.1" strokeLinejoin="round" />
            <line x1="-64" y1="2" x2="64" y2="2" stroke="currentColor" strokeWidth="1.6" />
            <path d="M-32 2 L-48 64 C-50 74, -40 80, -28 80 H28 C40 80, 50 74, 48 64 L32 2" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M40 22 C66 22, 66 56, 44 58" stroke="currentColor" strokeWidth="1.5" />
            {/* Minimalist aroma curves */}
            <path d="M-16 -64 C-22 -76, -10 -86, -16 -96 M0 -68 C-6 -80, 6 -90, 0 -100 M16 -64 C10 -76, 22 -86, 16 -96" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
          </g>
          {/* Roast profile / unit economics curve */}
          <g transform="translate(278, 36)">
            <line x1="0" y1="146" x2="288" y2="146" stroke="currentColor" strokeWidth="1.3" />
            <line x1="0" y1="0" x2="0" y2="146" stroke="currentColor" strokeWidth="1.3" />
            {[40, 80, 118].map((y) => (
              <line key={y} x1="0" y1={y} x2="288" y2={y} stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 5" opacity="0.5" />
            ))}
            <path d="M12 128 C 68 134, 110 88, 162 62 S 236 22, 276 16" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="162" cy="62" r="4.5" fill="currentColor" />
            <circle cx="276" cy="16" r="4.5" fill="currentColor" />
            <text x="14" y="166" fill="currentColor" fontSize="9" fontFamily="monospace">SOURCING</text>
            <text x="132" y="166" fill="currentColor" fontSize="9" fontFamily="monospace">ROAST · OPS</text>
            <text x="242" y="166" fill="currentColor" fontSize="9" fontFamily="monospace">SCALE</text>
          </g>
        </svg>
      )

    case 'piping-isometric':
      return (
        <svg ref={svgRef} viewBox="0 0 620 215" fill="none" className="w-full h-auto">
          {/* Isometric flanged piping run */}
          <path d="M62 152 L190 78 L340 162 L498 70" stroke="currentColor" strokeWidth="14" strokeOpacity="0.14" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M62 152 L190 78 L340 162 L498 70" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          {/* Flange marks */}
          <line x1="120" y1="108" x2="134" y2="126" stroke="currentColor" strokeWidth="2" />
          <line x1="258" y1="106" x2="250" y2="128" stroke="currentColor" strokeWidth="2" />
          <line x1="414" y1="108" x2="428" y2="128" stroke="currentColor" strokeWidth="2" />
          {/* Valve wheel at peak node */}
          <circle cx="190" cy="48" r="14" stroke="currentColor" strokeWidth="1.5" />
          <line x1="190" y1="62" x2="190" y2="78" stroke="currentColor" strokeWidth="1.6" />
          <line x1="176" y1="48" x2="204" y2="48" stroke="currentColor" strokeWidth="1.1" />
          {/* Stress vector arrows */}
          <path d="M340 162 V198 M333 190 L340 198 L347 190" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M498 70 L554 38 M544 36 L554 38 L550 48" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="340" cy="162" r="9" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 3" />
          <text x="58" y="182" fill="currentColor" fontSize="9" fontFamily="monospace">NODE 10</text>
          <text x="360" y="176" fill="currentColor" fontSize="9" fontFamily="monospace">STRESS · MAX</text>
          <text x="480" y="102" fill="currentColor" fontSize="9" fontFamily="monospace">EXPANSION</text>
        </svg>
      )

    case 'global-signal':
      return (
        <svg ref={svgRef} viewBox="0 0 580 215" fill="none" className="w-full h-auto">
          {/* Meridian globe wireframe */}
          <g transform="translate(154, 108)">
            <circle cx="0" cy="0" r="82" stroke="currentColor" strokeWidth="1.6" />
            <ellipse cx="0" cy="0" rx="44" ry="82" stroke="currentColor" strokeWidth="1" opacity="0.7" />
            <line x1="-82" y1="0" x2="82" y2="0" stroke="currentColor" strokeWidth="1" opacity="0.65" />
            <ellipse cx="0" cy="-32" rx="74" ry="12" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
            <ellipse cx="0" cy="32" rx="74" ry="12" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
            <circle cx="28" cy="16" r="4.5" fill="currentColor" />
            <circle cx="28" cy="16" r="12" stroke="currentColor" strokeWidth="1" opacity="0.65" />
          </g>
          {/* Signal waves radiating outward */}
          <g transform="translate(310, 108)">
            {[36, 70, 104, 138].map((r, i) => (
              <path
                key={r}
                d={`M${Math.round(r * 0.5)} ${-Math.round(r * 0.7)} A ${r} ${r} 0 0 1 ${Math.round(r * 0.5)} ${Math.round(r * 0.7)}`}
                stroke="currentColor"
                strokeWidth="1.4"
                opacity={0.9 - i * 0.16}
                strokeLinecap="round"
              />
            ))}
            <circle cx="0" cy="0" r="6" fill="currentColor" />
            <text x="16" y="76" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="1.2">6.2088° S · 106.8456° E</text>
          </g>
        </svg>
      )

    case 'award-laurel':
      return (
        <svg ref={svgRef} viewBox="0 0 580 220" fill="none" className="w-full h-auto">
          <g transform="translate(290, 114)">
            {/* Geometric laurel arcs */}
            <path d="M-24 68 C-98 52, -108 -36, -54 -78" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M24 68 C98 52, 108 -36, 54 -78" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            {[-54, -24, 6, 36].map((y, idx) => (
              <g key={y}>
                <ellipse cx={-74 + idx * 4} cy={y} rx="12" ry="5" stroke="currentColor" strokeWidth="1.1" transform={`rotate(${-40 + idx * 24} ${-74 + idx * 4} ${y})`} />
                <ellipse cx={74 - idx * 4} cy={y} rx="12" ry="5" stroke="currentColor" strokeWidth="1.1" transform={`rotate(${40 - idx * 24} ${74 - idx * 4} ${y})`} />
              </g>
            ))}
            {/* Minimalist geometric award emblem */}
            <circle cx="0" cy="-10" r="40" stroke="currentColor" strokeWidth="1.5" />
            <polygon points="0,-36 9,-17 30,-14 14,1 18,22 0,12 -18,22 -14,1 -30,-14 -9,-17" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.16" strokeLinejoin="round" />
            <text x="-50" y="92" fill="currentColor" fontSize="9.5" fontFamily="monospace" letterSpacing="1.8">RECOGNITION</text>
          </g>
        </svg>
      )

    case 'horizon-waves':
    default:
      return (
        <svg ref={svgRef} viewBox="0 0 700 180" fill="none" className="w-full h-auto">
          <path d="M0 112 C 180 42, 360 172, 540 104 S 660 64, 700 88" stroke="currentColor" strokeWidth="1.5" />
          <path d="M0 140 C 190 70, 370 190, 560 128 S 670 88, 700 112" stroke="currentColor" strokeWidth="1.1" />
          <path d="M120 80 C 210 86, 360 88, 490 66 C 474 102, 444 126, 396 130 L 180 130 C 148 122, 130 102, 120 80 Z" stroke="currentColor" strokeWidth="1.3" opacity="0.8" />
        </svg>
      )
  }
}
