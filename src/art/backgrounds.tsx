import { useId } from 'react'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 每个场景共用的渐变与柔化滤镜 */
function SceneDefs({ id }: { id: (name: string) => string }) {
  return (
    <defs>
      <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#63c6f3" />
        <stop offset="55%" stopColor="#a9e4fb" />
        <stop offset="100%" stopColor="#e6f9ff" />
      </linearGradient>
      <linearGradient id={id('meadow')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#a8e45c" />
        <stop offset="42%" stopColor="#7fd046" />
        <stop offset="100%" stopColor="#4fa834" />
      </linearGradient>
      <linearGradient id={id('path')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fbe9bd" />
        <stop offset="55%" stopColor="#f2d79f" />
        <stop offset="100%" stopColor="#e4c07e" />
      </linearGradient>
      <linearGradient id={id('pathEdge')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d9b271" />
        <stop offset="100%" stopColor="#c1965a" />
      </linearGradient>
      <linearGradient id={id('trunk')} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#c1834a" />
        <stop offset="45%" stopColor="#9b6133" />
        <stop offset="100%" stopColor="#6f4220" />
      </linearGradient>
      <linearGradient id={id('water')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9be8fb" />
        <stop offset="50%" stopColor="#5cc8f0" />
        <stop offset="100%" stopColor="#3ba6e2" />
      </linearGradient>
      <linearGradient id={id('wall')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff7e6" />
        <stop offset="100%" stopColor="#f0d9b4" />
      </linearGradient>
      <linearGradient id={id('roof')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f4685a" />
        <stop offset="100%" stopColor="#c9372f" />
      </linearGradient>
      <radialGradient id={id('sunGlow')} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fff6b0" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#ffe066" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#ffd84d" stopOpacity="0" />
      </radialGradient>
      <filter id={id('soft')} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
      <filter id={id('softer')} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
      <filter id={id('shadow')} x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#1e3a14" floodOpacity="0.28" />
      </filter>
    </defs>
  )
}

function Cloud({ x, y, s = 1, opacity = 0.9, fill = '#ffffff' }: { x: number; y: number; s?: number; opacity?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      <ellipse cx="0" cy="0" rx="72" ry="34" fill={fill} />
      <ellipse cx="-44" cy="10" rx="46" ry="24" fill={fill} />
      <ellipse cx="46" cy="12" rx="52" ry="26" fill={fill} />
      <ellipse cx="8" cy="-22" rx="44" ry="28" fill={fill} />
    </g>
  )
}

/** 圆形阔叶树：树干 + 团状树冠 + 高光 */
function RoundTree({ x, y, s = 1, tone = 'mid', sway = 0 }: { x: number; y: number; s?: number; tone?: 'light' | 'mid' | 'dark' | 'warm'; sway?: number }) {
  const fill = tone === 'dark' ? '#3b8638' : tone === 'light' ? '#7cc94c' : tone === 'warm' ? '#8fd24d' : '#57aa3f'
  const fillHi = tone === 'dark' ? '#4f9c41' : tone === 'light' ? '#a9e063' : '#8ad257'
  const fillLo = tone === 'dark' ? '#2f7233' : '#3c8a38'
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-20 4 C -14 -44, -18 -86, -10 -128 L 14 -128 C 18 -86, 18 -44, 26 4 Z" fill="url(#ss-tree-trunk)" />
      <path d="M-6 -118 C -30 -148, -54 -160, -78 -166" stroke="#8a552c" strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M10 -118 C 30 -144, 52 -156, 74 -160" stroke="#8a552c" strokeWidth="10" strokeLinecap="round" fill="none" />
      <g transform={`rotate(${sway} 0 -150)`}>
        <circle cx="-58" cy="-166" r="56" fill={fill} />
        <circle cx="56" cy="-170" r="60" fill={fill} />
        <circle cx="0" cy="-226" r="78" fill={fill} />
        <circle cx="-70" cy="-214" r="48" fill={fillHi} opacity="0.55" />
        <circle cx="66" cy="-222" r="52" fill={fillHi} opacity="0.5" />
        <ellipse cx="-26" cy="-262" rx="50" ry="28" fill={fillHi} opacity="0.8" />
        <ellipse cx="46" cy="-252" rx="30" ry="17" fill={fillHi} opacity="0.6" />
        <path d="M-110 -150 C -70 -112, 70 -112, 110 -150 C 84 -128, 56 -122, 0 -120 C -56 -122, -84 -128, -110 -150 Z" fill={fillLo} opacity="0.55" />
      </g>
    </g>
  )
}

function PineTree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-11" y="-42" width="22" height="48" rx="7" fill="#8a552c" />
      <path d="M0 -206 C 22 -166, 46 -126, 62 -88 C 40 -74, -40 -74, -62 -88 C -46 -126, -22 -166, 0 -206 Z" fill="#3d8f47" />
      <path d="M0 -156 C 26 -120, 52 -84, 76 -44 C 46 -28, -46 -28, -76 -44 C -52 -84, -26 -120, 0 -156 Z" fill="#4aa24d" />
      <path d="M0 -102 C 30 -68, 60 -34, 88 4 C 50 20, -50 20, -88 4 C -60 -34, -30 -68, 0 -102 Z" fill="#5ab457" />
      <path d="M0 -206 C 12 -180, 26 -152, 38 -126 C 20 -134, 8 -132, 0 -120 C -8 -132, -20 -134, -38 -126 C -26 -152, -12 -180, 0 -206 Z" fill="#7ccb63" opacity="0.7" />
      <path d="M0 -102 C 16 -82, 34 -58, 50 -34 C 28 -42, 12 -40, 0 -28 C -12 -40, -28 -42, -50 -34 C -34 -58, -16 -82, 0 -102 Z" fill="#7ccb63" opacity="0.55" />
    </g>
  )
}

function Bush({ x, y, s = 1, tone = 'mid' }: { x: number; y: number; s?: number; tone?: 'light' | 'mid' | 'dark' }) {
  const fill = tone === 'dark' ? '#3a8a3a' : tone === 'light' ? '#79c84b' : '#55a83e'
  const hi = tone === 'dark' ? '#4f9d44' : '#96d95c'
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="62" ry="34" fill={fill} />
      <ellipse cx="-42" cy="6" rx="38" ry="24" fill={fill} />
      <ellipse cx="42" cy="6" rx="40" ry="26" fill={fill} />
      <ellipse cx="-20" cy="-14" rx="30" ry="18" fill={hi} opacity="0.65" />
      <ellipse cx="26" cy="-8" rx="22" ry="13" fill={hi} opacity="0.5" />
    </g>
  )
}

function Flower({ x, y, s = 1, color = '#fff3a8', core = '#ffb52e' }: { x: number; y: number; s?: number; color?: string; core?: string }) {
  const petals = [0, 72, 144, 216, 288]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {petals.map((deg) => (
        <ellipse key={deg} cx="0" cy="-9" rx="6.5" ry="9" fill={color} transform={`rotate(${deg})`} />
      ))}
      <circle cx="0" cy="0" r="6" fill={core} />
      <circle cx="-2" cy="-2" r="2" fill="#fff" opacity="0.6" />
    </g>
  )
}

function Rock({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-58 16 C -64 -10, -44 -38, -12 -44 C 18 -50, 52 -34, 62 -8 C 68 8, 60 20, 44 22 L -40 22 C -50 22, -56 20, -58 16 Z" fill="url(#ss-rock)" />
      <path d="M-40 -18 C -28 -34, -8 -40, 12 -38 C 0 -28, -18 -16, -34 -2 C -40 -8, -42 -12, -40 -18 Z" fill="#e4ebf1" opacity="0.55" />
      <path d="M-40 22 C -16 14, 26 14, 52 20 C 40 26, -30 26, -40 22 Z" fill="#5f6d7a" opacity="0.4" />
    </g>
  )
}

function GrassTuft({ x, y, s = 1, color = '#3f9335' }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C -4 -14, -12 -22, -20 -26 C -10 -24, -2 -16, 2 -6 C 2 -18, 6 -28, 12 -34 C 10 -22, 8 -12, 8 0 Z" fill={color} />
    </g>
  )
}

function RoundTreeDefs() {
  return (
    <defs>
      <linearGradient id="ss-tree-trunk" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#c1834a" />
        <stop offset="45%" stopColor="#9b6133" />
        <stop offset="100%" stopColor="#6f4220" />
      </linearGradient>
      <linearGradient id="ss-rock" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stopColor="#c9d2dc" />
        <stop offset="55%" stopColor="#9daab8" />
        <stop offset="100%" stopColor="#74828f" />
      </linearGradient>
    </defs>
  )
}

/** 远景城堡：奶油墙 + 红色尖顶 + 小旗 */
function Castle({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const win = '#6b4a2c'
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* 主体 */}
      <rect x="-92" y="-96" width="184" height="108" rx="8" fill="url(#ss-castle-wall)" />
      {/* 中央塔 */}
      <rect x="-36" y="-168" width="72" height="80" rx="6" fill="url(#ss-castle-wall)" />
      <path d="M-52 -164 L 0 -232 L 52 -164 Z" fill="url(#ss-castle-roof)" />
      <path d="M0 -232 L 0 -262" stroke="#8a5a2c" strokeWidth="4" strokeLinecap="round" />
      <path d="M0 -262 L 26 -252 L 0 -242 Z" fill="#ffd23e" />
      {/* 左塔 */}
      <rect x="-118" y="-132" width="48" height="70" rx="6" fill="url(#ss-castle-wall)" />
      <path d="M-128 -128 L -94 -184 L -60 -128 Z" fill="url(#ss-castle-roof)" />
      {/* 右塔 */}
      <rect x="70" y="-140" width="50" height="78" rx="6" fill="url(#ss-castle-wall)" />
      <path d="M60 -136 L 95 -196 L 130 -136 Z" fill="url(#ss-castle-roof)" />
      {/* 侧小塔 */}
      <rect x="-148" y="-90" width="36" height="56" rx="6" fill="url(#ss-castle-wall)" />
      <path d="M-156 -86 L -130 -128 L -104 -86 Z" fill="url(#ss-castle-roof)" />
      <rect x="112" y="-96" width="38" height="60" rx="6" fill="url(#ss-castle-wall)" />
      <path d="M104 -92 L 131 -136 L 158 -92 Z" fill="url(#ss-castle-roof)" />
      {/* 门 */}
      <path d="M-20 12 L -20 -24 C -20 -40, 20 -40, 20 -24 L 20 12 Z" fill="#7a4a28" />
      <path d="M-13 12 L -13 -20 C -13 -30, 13 -30, 13 -20 L 13 12 Z" fill="#5e351a" />
      {/* 窗 */}
      <rect x="-28" y="-148" width="14" height="22" rx="7" fill={win} />
      <rect x="14" y="-148" width="14" height="22" rx="7" fill={win} />
      <rect x="-64" y="-80" width="14" height="22" rx="7" fill={win} />
      <rect x="50" y="-80" width="14" height="22" rx="7" fill={win} />
      <rect x="-102" y="-110" width="12" height="20" rx="6" fill={win} />
      <rect x="90" y="-118" width="12" height="20" rx="6" fill={win} />
      {/* 墙脚灌木 */}
      <ellipse cx="-86" cy="12" rx="34" ry="14" fill="#4e9d40" />
      <ellipse cx="90" cy="12" rx="34" ry="14" fill="#4e9d40" />
    </g>
  )
}

function CastleDefs() {
  return (
    <defs>
      <linearGradient id="ss-castle-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff8e8" />
        <stop offset="100%" stopColor="#eed7b3" />
      </linearGradient>
      <linearGradient id="ss-castle-roof" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f67362" />
        <stop offset="100%" stopColor="#cb3a31" />
      </linearGradient>
    </defs>
  )
}

/** 首页背景：森林入口、风车、红顶小屋、小溪木桥与通往冒险的小路 */
export function HomeBackdrop() {
  const id = useUid('home')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      {/* 天空 */}
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={300} y={86} s={1.25} opacity={0.92} />
      <Cloud x={620} y={58} s={0.9} opacity={0.8} />
      <Cloud x={1010} y={96} s={1.1} opacity={0.85} />
      {/* 远山与雾林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 360 C 120 300, 240 310, 360 340 C 480 300, 600 296, 720 336 C 860 290, 1000 300, 1120 330 C 1200 312, 1250 318, 1280 330 L 1280 460 L 0 460 Z" fill="#9bd8b0" opacity="0.75" />
        <path d="M0 392 C 150 344, 320 350, 470 376 C 640 340, 820 348, 980 372 C 1100 352, 1200 356, 1280 368 L 1280 480 L 0 480 Z" fill="#7fc47a" opacity="0.85" />
      </g>
      {/* 远处小树林 */}
      <g filter={`url(#${id('soft')})`} opacity="0.9">
        <RoundTree x={430} y={410} s={0.72} tone="light" />
        <RoundTree x={530} y={420} s={0.6} tone="mid" />
        <RoundTree x={640} y={424} s={0.55} tone="light" />
        <RoundTree x={900} y={424} s={0.7} tone="light" />
        <RoundTree x={1010} y={436} s={0.62} tone="mid" />
      </g>
      {/* 风车 */}
      <g transform="translate(760 316)">
        <path d="M-44 0 L -30 -150 L 30 -150 L 44 0 Z" fill={`url(#${id('wall')})`} stroke="#d9b98c" strokeWidth="3" />
        <path d="M-36 -148 L 0 -196 L 36 -148 Z" fill={`url(#${id('roof')})`} />
        <rect x="-14" y="-74" width="28" height="40" rx="12" fill="#7a4a28" />
        <rect x="-10" y="-118" width="20" height="24" rx="8" fill="#8a5a34" />
        {/* 风车叶片 */}
        <g transform="translate(0 -142)">
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <rect x="-6" y="-98" width="12" height="94" rx="5" fill="#8a5a34" />
              <path d="M6 -96 L 40 -96 L 40 -42 L 6 -42 Z" fill="#fff6e2" stroke="#b98a58" strokeWidth="4" />
              <path d="M6 -80 H 40 M 6 -62 H 40" stroke="#d9b98c" strokeWidth="3" />
            </g>
          ))}
          <circle cx="0" cy="0" r="10" fill="#b97a42" stroke="#7a4a28" strokeWidth="3" />
        </g>
      </g>
      {/* 右侧红顶小屋 + 小塔 */}
      <g transform="translate(1062 306)">
        <rect x="-72" y="-86" width="144" height="98" rx="8" fill={`url(#${id('wall')})`} />
        <path d="M-92 -82 L 0 -150 L 92 -82 Z" fill={`url(#${id('roof')})`} />
        <rect x="42" y="-160" width="48" height="78" rx="6" fill={`url(#${id('wall')})`} />
        <path d="M32 -156 L 66 -210 L 100 -156 Z" fill={`url(#${id('roof')})`} />
        <path d="M66 -210 L 66 -234" stroke="#8a5a2c" strokeWidth="4" strokeLinecap="round" />
        <path d="M66 -234 L 88 -226 L 66 -218 Z" fill="#ffd23e" />
        <path d="M-18 12 L -18 -30 C -18 -46, 18 -46, 18 -30 L 18 12 Z" fill="#7a4a28" />
        <rect x="-56" y="-58" width="22" height="26" rx="9" fill="#7fb6d6" stroke="#fff6e2" strokeWidth="3" />
        <rect x="30" y="-58" width="22" height="26" rx="9" fill="#7fb6d6" stroke="#fff6e2" strokeWidth="3" />
        <rect x="54" y="-134" width="18" height="24" rx="8" fill="#7fb6d6" stroke="#fff6e2" strokeWidth="3" />
      </g>
      {/* 草地 */}
      <path d="M0 430 C 180 392, 360 404, 540 428 C 720 396, 900 402, 1080 424 C 1180 408, 1240 412, 1280 418 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 470 C 220 432, 420 450, 640 468 C 860 438, 1080 452, 1280 462 L 1280 720 L 0 720 Z" fill="#6fc441" opacity="0.55" />
      {/* 小溪 */}
      <path d="M 836 470 C 920 486, 1010 520, 1080 566 C 1140 606, 1210 650, 1290 676 L 1290 720 L 1020 720 C 1010 668, 960 620, 896 574 C 858 544, 828 506, 812 482 Z" fill={`url(#${id('water')})`} />
      <path d="M 856 492 C 926 510, 1000 544, 1060 588 C 1108 624, 1168 658, 1240 690" stroke="#e9fbff" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.6" />
      <path d="M 900 566 C 940 584, 980 610, 1012 640" stroke="#e9fbff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.5" />
      <path d="M 1110 640 C 1150 660, 1190 680, 1230 700" stroke="#d3f5ff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.5" />
      {/* 小路 */}
      <path d="M 318 720 C 360 654, 470 590, 590 540 C 660 512, 720 486, 770 452 L 822 466 C 772 506, 720 536, 660 566 C 560 614, 478 668, 448 720 Z" fill={`url(#${id('pathEdge')})`} />
      <path d="M 340 720 C 384 662, 486 600, 600 552 C 664 526, 716 502, 760 472 L 796 480 C 752 512, 700 538, 640 566 C 548 608, 462 666, 424 720 Z" fill={`url(#${id('path')})`} />
      <ellipse cx="470" cy="660" rx="26" ry="8" fill="#e6c58a" opacity="0.8" />
      <ellipse cx="560" cy="596" rx="22" ry="7" fill="#e6c58a" opacity="0.7" />
      <ellipse cx="650" cy="540" rx="18" ry="6" fill="#e6c58a" opacity="0.7" />
      {/* 木桥 */}
      <g transform="translate(930 520) rotate(24)">
        <rect x="-92" y="-18" width="184" height="34" rx="10" fill="#b97a42" stroke="#7a4a28" strokeWidth="4" />
        <path d="M-76 -8 H 76 M -76 6 H 76" stroke="#8a5a34" strokeWidth="4" strokeLinecap="round" />
        <path d="M-84 -18 V -44 M -40 -18 V -48 M 0 -18 V -50 M 40 -18 V -48 M 84 -18 V -44" stroke="#8a5a34" strokeWidth="7" strokeLinecap="round" />
        <path d="M-88 -42 C -40 -56, 40 -56, 88 -42" stroke="#a86a3a" strokeWidth="9" strokeLinecap="round" fill="none" />
      </g>
      {/* 左侧大树与松树 */}
      <g filter={`url(#${id('shadow')})`}>
        <RoundTree x={120} y={470} s={1.55} tone="dark" />
      </g>
      <PineTree x={44} y={520} s={1.15} />
      <PineTree x={268} y={478} s={0.9} />
      <PineTree x={1240} y={492} s={0.82} />
      {/* 中景树 */}
      <RoundTree x={604} y={470} s={0.78} tone="light" />
      <RoundTree x={880} y={452} s={0.62} tone="mid" />
      {/* 灌木与花 */}
      <Bush x={240} y={650} s={1.1} tone="mid" />
      <Bush x={410} y={684} s={0.9} tone="light" />
      <Bush x={1040} y={676} s={1.2} tone="dark" />
      <Bush x={1210} y={650} s={1.05} tone="mid" />
      <Rock x={1084} y={640} s={0.9} />
      <Rock x={70} y={684} s={0.72} />
      <Flower x={300} y={676} s={1.15} color="#fff6c2" />
      <Flower x={352} y={694} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1080} y={696} s={1.15} color="#fff6c2" />
      <Flower x={1140} y={674} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={990} y={688} s={0.9} color="#fff" />
      <Flower x={168} y={690} s={1} color="#ffe98a" />
      <GrassTuft x={230} y={706} s={1.2} />
      <GrassTuft x={510} y={706} s={1} />
      <GrassTuft x={960} y={712} s={1.15} />
      <GrassTuft x={1180} y={708} s={1.2} />
    </svg>
  )
}

/** 关卡详情背景：森林空地、远处城堡、蜿蜒小路 */
export function MapBackdrop() {
  const id = useUid('map')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <CastleDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={900} y={70} s={1.05} opacity={0.9} />
      <Cloud x={620} y={50} s={0.8} opacity={0.75} />
      {/* 远山雾林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 280, 300 292, 440 326 C 600 280, 760 284, 920 318 C 1060 270, 1180 270, 1280 290 L 1280 470 L 0 470 Z" fill="#a6dfc0" opacity="0.7" />
        <path d="M0 372 C 180 330, 340 340, 520 368 C 700 332, 880 338, 1060 362 C 1160 350, 1230 352, 1280 360 L 1280 500 L 0 500 Z" fill="#86cb7e" opacity="0.85" />
      </g>
      {/* 远处树林 */}
      <g filter={`url(#${id('soft')})`} opacity="0.92">
        <RoundTree x={430} y={420} s={0.95} tone="mid" />
        <RoundTree x={560} y={430} s={0.8} tone="light" />
        <RoundTree x={700} y={420} s={0.85} tone="mid" />
        <RoundTree x={820} y={430} s={0.72} tone="light" />
        <PineTree x={640} y={420} s={0.8} />
      </g>
      {/* 城堡与山丘 */}
      <path d="M 820 420 C 900 330, 1020 286, 1130 286 C 1200 286, 1250 300, 1280 322 L 1280 480 L 800 480 Z" fill="#6fc247" />
      <path d="M 900 400 C 980 336, 1060 310, 1140 310 C 1190 310, 1230 318, 1260 330" stroke="#9be05c" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.6" />
      <g filter={`url(#${id('shadow')})`}>
        <Castle x={1080} y={300} s={1.08} />
      </g>
      {/* 草地 */}
      <path d="M0 420 C 200 386, 420 398, 640 420 C 860 388, 1080 396, 1280 414 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M 660 452 C 780 430, 960 440, 1100 470 C 1160 484, 1200 520, 1240 570 L 1280 620 L 1280 720 L 700 720 Z" fill="#8bd650" opacity="0.45" />
      {/* 通向城堡的小路 */}
      <path d="M 170 720 C 230 640, 330 580, 470 528 C 600 480, 740 452, 860 410 C 960 374, 1040 344, 1110 310 L 1150 322 C 1082 360, 1010 392, 914 428 C 800 470, 664 498, 542 548 C 420 598, 340 658, 296 720 Z" fill={`url(#${id('pathEdge')})`} />
      <path d="M 204 720 C 260 650, 352 594, 484 544 C 612 496, 750 466, 870 424 C 966 390, 1044 358, 1104 326 L 1130 334 C 1068 370, 994 400, 898 436 C 782 478, 650 508, 530 556 C 414 604, 338 664, 262 720 Z" fill={`url(#${id('path')})`} />
      <ellipse cx="330" cy="676" rx="34" ry="9" fill="#e6c58a" opacity="0.75" />
      <ellipse cx="486" cy="596" rx="28" ry="8" fill="#e6c58a" opacity="0.7" />
      <ellipse cx="660" cy="536" rx="24" ry="7" fill="#e6c58a" opacity="0.65" />
      <ellipse cx="850" cy="470" rx="20" ry="6" fill="#e6c58a" opacity="0.6" />
      {/* 左侧大树 */}
      <g filter={`url(#${id('shadow')})`}>
        <RoundTree x={130} y={560} s={2.05} tone="dark" />
      </g>
      <PineTree x={392} y={486} s={0.95} />
      <RoundTree x={470} y={470} s={0.72} tone="light" />
      <RoundTree x={760} y={476} s={0.82} tone="warm" />
      <RoundTree x={1230} y={520} s={1.1} tone="mid" />
      {/* 灌木石头花 */}
      <Bush x={330} y={660} s={1.05} tone="mid" />
      <Bush x={720} y={652} s={1.15} tone="dark" />
      <Bush x={900} y={640} s={1} tone="mid" />
      <Bush x={1010} y={700} s={1.2} tone="light" />
      <Bush x={1210} y={690} s={1.1} tone="dark" />
      <Rock x={610} y={676} s={1.5} />
      <Rock x={1226} y={596} s={1.15} />
      <Rock x={90} y={690} s={0.8} />
      <Flower x={236} y={700} s={1.2} color="#fff3a8" />
      <Flower x={286} y={682} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1040} y={694} s={1.1} color="#fff" />
      <Flower x={1120} y={678} s={1} color="#ffe98a" />
      <Flower x={830} y={700} s={1} color="#ffd6e2" core="#ff9a3d" />
      <GrassTuft x={200} y={712} s={1.2} />
      <GrassTuft x={530} y={712} s={1} />
      <GrassTuft x={780} y={714} s={1.1} />
      <GrassTuft x={1150} y={712} s={1.15} />
    </svg>
  )
}

/** 玩环节背景：结满苹果的大树、林间空地与木栅栏 */
export function PlayBackdrop() {
  const id = useUid('play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <CastleDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={260} y={70} s={1} opacity={0.85} />
      <Cloud x={1020} y={60} s={1.05} opacity={0.85} />
      {/* 远处山丘、城堡与雾林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <Castle x={210} y={352} s={0.62} />
        <RoundTree x={430} y={440} s={0.85} tone="mid" />
        <RoundTree x={1130} y={444} s={0.9} tone="light" />
        <RoundTree x={1210} y={430} s={0.7} tone="mid" />
      </g>
      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      {/* 左侧松树与灌木 */}
      <PineTree x={112} y={566} s={1.35} />
      <PineTree x={30} y={590} s={1} />
      <Bush x={220} y={620} s={1.05} tone="dark" />
      {/* 林间小路 */}
      <path d="M 320 720 C 380 650, 500 606, 640 574 C 700 560, 760 548, 820 530 L 866 548 C 800 570, 740 584, 684 600 C 560 636, 456 678, 410 720 Z" fill={`url(#${id('pathEdge')})`} />
      <path d="M 346 720 C 404 662, 516 618, 650 588 C 708 574, 762 562, 814 546 L 842 556 C 788 576, 732 590, 676 606 C 556 640, 452 684, 392 720 Z" fill={`url(#${id('path')})`} />
      <ellipse cx="520" cy="676" rx="34" ry="9" fill="#e6c58a" opacity="0.75" />
      <ellipse cx="668" cy="616" rx="28" ry="8" fill="#e6c58a" opacity="0.7" />
      {/* 大苹果树 */}
      <g>
        {/* 树根阴影 */}
        <ellipse cx="716" cy="646" rx="190" ry="34" fill="#2f6a2a" opacity="0.35" />
        {/* 树干 */}
        <path d="M 676 640 C 690 590, 686 520, 676 448 L 756 448 C 748 520, 750 590, 772 640 C 746 654, 702 654, 676 640 Z" fill={`url(#${id('trunk')})`} />
        <path d="M 700 630 C 708 560, 706 500, 700 452 M 734 630 C 730 560, 734 500, 740 452" stroke="#7a4a26" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
        <path d="M 696 470 C 660 430, 620 408, 570 392 M 744 470 C 784 430, 830 410, 884 396" stroke="#8a552c" strokeWidth="20" strokeLinecap="round" fill="none" />
        {/* 树冠：深色底层 + 中绿团块 + 浅色受光 + 边缘叶簇 */}
        <g filter={`url(#${id('shadow')})`}>
          <circle cx="500" cy="342" r="140" fill="#3d8c3a" />
          <circle cx="940" cy="342" r="140" fill="#3d8c3a" />
          <circle cx="720" cy="252" r="192" fill="#3f8f3a" />
          <circle cx="720" cy="392" r="150" fill="#3b8938" />
          {/* 边缘叶簇 */}
          <circle cx="436" cy="302" r="40" fill="#46983d" />
          <circle cx="1004" cy="310" r="42" fill="#46983d" />
          <circle cx="588" cy="128" r="36" fill="#57ab44" />
          <circle cx="852" cy="118" r="38" fill="#57ab44" />
          <circle cx="720" cy="78" r="42" fill="#63b748" />
          <circle cx="466" cy="404" r="36" fill="#3f8f3a" />
          <circle cx="980" cy="408" r="38" fill="#3f8f3a" />
        </g>
        <g>
          <circle cx="556" cy="256" r="114" fill="#5ab246" />
          <circle cx="866" cy="244" r="118" fill="#55ab44" />
          <circle cx="720" cy="172" r="132" fill="#68bb4c" />
          <circle cx="628" cy="352" r="108" fill="#54a743" />
          <circle cx="812" cy="360" r="108" fill="#50a241" />
          <circle cx="494" cy="356" r="76" fill="#4c9c40" />
          <circle cx="950" cy="358" r="78" fill="#49983f" />
          <circle cx="720" cy="268" r="96" fill="#5eb247" />
        </g>
        {/* 树冠高光 */}
        <ellipse cx="640" cy="142" rx="96" ry="48" fill="#a9e264" opacity="0.62" />
        <ellipse cx="802" cy="172" rx="64" ry="34" fill="#9bda5d" opacity="0.55" />
        <ellipse cx="524" cy="248" rx="56" ry="30" fill="#96d75c" opacity="0.5" />
        <ellipse cx="902" cy="286" rx="48" ry="26" fill="#8fd358" opacity="0.45" />
        <ellipse cx="700" cy="310" rx="60" ry="30" fill="#86cf54" opacity="0.42" />
        <ellipse cx="610" cy="398" rx="52" ry="24" fill="#7cc951" opacity="0.35" />
        {/* 叶片小细节 */}
        <g fill="#3a8938" opacity="0.5">
          <ellipse cx="588" cy="318" rx="14" ry="8" transform="rotate(-28 588 318)" />
          <ellipse cx="822" cy="288" rx="15" ry="8" transform="rotate(24 822 288)" />
          <ellipse cx="716" cy="212" rx="14" ry="8" transform="rotate(-12 716 212)" />
          <ellipse cx="486" cy="330" rx="13" ry="7" transform="rotate(32 486 330)" />
          <ellipse cx="962" cy="336" rx="13" ry="7" transform="rotate(-30 962 336)" />
          <ellipse cx="764" cy="420" rx="14" ry="8" transform="rotate(18 764 420)" />
        </g>
        <g fill="#b6e76d" opacity="0.55">
          <ellipse cx="666" cy="112" rx="13" ry="7" transform="rotate(-24 666 112)" />
          <ellipse cx="768" cy="148" rx="12" ry="6" transform="rotate(16 768 148)" />
          <ellipse cx="560" cy="216" rx="12" ry="6" transform="rotate(-16 560 216)" />
        </g>
        {/* 树冠底部的暗面 */}
        <path d="M 468 430 C 556 468, 884 468, 972 430 C 906 486, 780 502, 720 502 C 660 502, 534 486, 468 430 Z" fill="#2c7431" opacity="0.42" />
      </g>
      {/* 树下的石头与草丛 */}
      <Rock x={640} y={668} s={1.1} />
      <Rock x={820} y={664} s={0.85} />
      <Bush x={960} y={640} s={1.1} tone="mid" />
      <Bush x={1060} y={666} s={1} tone="light" />
      {/* 木栅栏 */}
      <g transform="translate(1136 566)">
        <path d="M-110 24 C -40 10, 50 10, 120 22" stroke="#a86a3a" strokeWidth="13" strokeLinecap="round" fill="none" />
        <path d="M-86 4 L -86 -66 C -86 -80, -66 -80, -66 -66 L -66 0 Z" fill="#c98a52" stroke="#8a552c" strokeWidth="4" />
        <path d="M-26 0 L -26 -74 C -26 -88, -6 -88, -6 -74 L -6 -2 Z" fill="#d3955c" stroke="#8a552c" strokeWidth="4" />
        <path d="M34 -4 L 34 -68 C 34 -82, 54 -82, 54 -68 L 54 2 Z" fill="#c98a52" stroke="#8a552c" strokeWidth="4" />
        <path d="M-70 -40 H -82 M -10 -44 H -22 M 50 -42 H 38" stroke="#8a552c" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* 前景花草 */}
      <Flower x={300} y={684} s={1.1} color="#fff3a8" />
      <Flower x={366} y={700} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={900} y={694} s={1.05} color="#fff" />
      <Flower x={1010} y={682} s={0.9} color="#ffe98a" />
      <Flower x={600} y={700} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <GrassTuft x={250} y={712} s={1.2} />
      <GrassTuft x={460} y={714} s={1} />
      <GrassTuft x={940} y={714} s={1.1} />
      <GrassTuft x={1220} y={708} s={1.2} />
    </svg>
  )
}

/** 学习环节通用背景：柔焦森林、草地和小路（认 / 练 / 写 / 说共用） */
export function LessonBackdrop() {
  const id = useUid('lesson')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <CastleDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={240} y={64} s={1.1} opacity={0.85} />
      <Cloud x={1040} y={56} s={1} opacity={0.8} />
      {/* 柔焦远景 */}
      <g filter={`url(#${id('softer')})`}>
        <path d="M0 300 C 200 250, 400 262, 600 300 C 800 252, 1000 260, 1280 300 L 1280 520 L 0 520 Z" fill="#9dd9b2" opacity="0.75" />
        <RoundTree x={130} y={470} s={1.9} tone="dark" />
        <RoundTree x={420} y={450} s={1.5} tone="mid" />
        <RoundTree x={860} y={446} s={1.55} tone="light" />
        <RoundTree x={1160} y={470} s={1.9} tone="dark" />
        <PineTree x={300} y={470} s={1.3} />
        <PineTree x={1010} y={466} s={1.35} />
        <Castle x={210} y={340} s={0.7} />
      </g>
      {/* 草地 */}
      <path d="M0 430 C 220 396, 440 408, 660 430 C 880 400, 1100 408, 1280 424 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 520 C 260 486, 520 498, 780 520 C 980 496, 1160 504, 1280 514 L 1280 720 L 0 720 Z" fill="#6dc242" opacity="0.5" />
      {/* 底部小路 */}
      <path d="M 420 720 C 500 668, 640 642, 800 634 C 920 628, 1040 636, 1140 660 L 1160 720 Z" fill={`url(#${id('pathEdge')})`} />
      <path d="M 470 720 C 540 678, 668 654, 808 646 C 920 640, 1024 648, 1112 668 L 1136 720 Z" fill={`url(#${id('path')})`} />
      {/* 右侧栅栏与花丛 */}
      <g opacity="0.95">
        <path d="M 1060 590 C 1120 580, 1190 582, 1250 592" stroke="#a86a3a" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 1090 572 L 1090 512 C 1090 500, 1110 500, 1110 512 L 1110 570 Z" fill="#c98a52" stroke="#8a552c" strokeWidth="4" />
        <path d="M 1150 572 L 1150 506 C 1150 494, 1170 494, 1170 506 L 1170 572 Z" fill="#d3955c" stroke="#8a552c" strokeWidth="4" />
        <path d="M 1210 578 L 1210 516 C 1210 504, 1230 504, 1230 516 L 1230 580 Z" fill="#c98a52" stroke="#8a552c" strokeWidth="4" />
      </g>
      <Bush x={1120} y={636} s={1.25} tone="mid" />
      <Bush x={1230} y={668} s={1.2} tone="dark" />
      <Bush x={90} y={660} s={1.2} tone="mid" />
      <Bush x={1010} y={690} s={1.05} tone="light" />
      <Rock x={1190} y={690} s={1.1} />
      <Rock x={150} y={700} s={0.95} />
      <Flower x={1180} y={678} s={1.15} color="#fff3a8" />
      <Flower x={1240} y={700} s={1} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={200} y={694} s={1.05} color="#fff" />
      <Flower x={1040} y={712} s={0.95} color="#ffe98a" />
      <Flower x={60} y={702} s={1} color="#ffd6e2" core="#ff9a3d" />
      <GrassTuft x={300} y={712} s={1.2} />
      <GrassTuft x={960} y={714} s={1.1} />
      <GrassTuft x={1220} y={714} s={1.15} />
    </svg>
  )
}

/** 结算背景：阳光洒下来的林间空地 */
export function ResultBackdrop() {
  const id = useUid('result')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={200} y={70} s={1.05} opacity={0.85} />
      <Cloud x={1080} y={64} s={1} opacity={0.85} />
      {/* 柔焦树林 */}
      <g filter={`url(#${id('softer')})`}>
        <path d="M0 310 C 220 262, 440 272, 660 306 C 880 262, 1080 268, 1280 300 L 1280 520 L 0 520 Z" fill="#a2dcb4" opacity="0.75" />
        <RoundTree x={120} y={486} s={2} tone="dark" />
        <RoundTree x={400} y={456} s={1.5} tone="mid" />
        <RoundTree x={880} y={452} s={1.55} tone="light" />
        <RoundTree x={1170} y={486} s={2} tone="dark" />
        <PineTree x={270} y={470} s={1.3} />
        <PineTree x={1010} y={466} s={1.35} />
      </g>
      {/* 草地与小路 */}
      <path d="M0 440 C 220 404, 440 416, 660 438 C 880 408, 1100 416, 1280 432 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M 380 720 C 470 660, 620 632, 800 628 C 930 626, 1060 640, 1160 668 L 1180 720 Z" fill={`url(#${id('pathEdge')})`} />
      <path d="M 430 720 C 512 672, 650 646, 806 642 C 930 640, 1040 652, 1132 678 L 1152 720 Z" fill={`url(#${id('path')})`} />
      {/* 两侧石头花丛 */}
      <Rock x={150} y={640} s={1.3} />
      <Rock x={1150} y={636} s={1.3} />
      <Rock x={1236} y={676} s={0.9} />
      <Bush x={80} y={688} s={1.25} tone="mid" />
      <Bush x={300} y={700} s={1.05} tone="light" />
      <Bush x={1010} y={700} s={1.1} tone="mid" />
      <Bush x={1220} y={690} s={1.2} tone="dark" />
      <Flower x={250} y={684} s={1.2} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={330} y={706} s={1} color="#fff3a8" />
      <Flower x={1080} y={690} s={1.15} color="#fff" />
      <Flower x={1180} y={676} s={1.05} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={170} y={706} s={1} color="#ffe98a" />
      <Flower x={940} y={712} s={1} color="#fff3a8" />
      <GrassTuft x={220} y={714} s={1.2} />
      <GrassTuft x={1060} y={714} s={1.15} />
      <GrassTuft x={460} y={716} s={1} />
      {/* 中央暖光 */}
      <circle cx="640" cy="350" r="330" fill={`url(#${id('sunGlow')})`} />
    </svg>
  )
}

