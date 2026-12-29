import { useId } from 'react'
import {
  Bush,
  Cloud,
  Flower,
  GrassTuft,
  PineTree,
  Rock,
  RoundTree,
  RoundTreeDefs,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：晴朗山谷里的一座绿色小山，山间有一条小路通向山顶 */
export function PlayBackdrop() {
  const id = useUid('mountain-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <defs>
        <linearGradient id={id('mount')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86d07b" />
          <stop offset="52%" stopColor="#5db466" />
          <stop offset="100%" stopColor="#3e8c55" />
        </linearGradient>
        <linearGradient id={id('mountFar')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c5e7ae" />
          <stop offset="100%" stopColor="#8ac48a" />
        </linearGradient>
        <linearGradient id={id('trail')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0c2" />
          <stop offset="100%" stopColor="#e8c283" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <circle cx="1060" cy="118" r="180" fill={`url(#${id('sunGlow')})`} />
      <circle cx="1060" cy="118" r="66" fill="#ffe36e" />
      <Cloud x={230} y={70} s={1} opacity={0.9} />
      <Cloud x={770} y={54} s={0.8} opacity={0.78} />
      {/* 远处起伏的山 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 352 C 150 290, 300 320, 450 350 C 610 292, 800 312, 960 350 C 1090 304, 1190 306, 1280 326 L 1280 450 L 0 450 Z" fill={`url(#${id('mountFar')})`} opacity="0.9" />
        <path d="M0 390 C 220 348, 410 366, 610 390 C 820 356, 1040 362, 1280 384 L 1280 470 L 0 470 Z" fill="#89c97d" opacity="0.75" />
      </g>
      {/* 主山体：从两侧向中间抬高的三座山峰 */}
      <path d="M-80 720 C 90 610, 190 520, 300 430 C 360 382, 420 382, 470 438 C 520 494, 560 552, 640 552 C 720 552, 760 470, 820 388 C 880 306, 950 300, 1020 388 C 1100 490, 1190 610, 1360 720 Z" fill={`url(#${id('mount')})`} />
      <path d="M640 552 C 720 552, 760 470, 820 388 C 850 348, 885 328, 920 338 C 870 380, 830 460, 790 550 C 760 612, 730 662, 700 720 L 610 720 C 640 650, 640 590, 640 552 Z" fill="#4a9a5d" opacity="0.55" />
      <path d="M300 430 C 345 396, 390 398, 428 434 C 396 420, 360 420, 322 448 Z" fill="#a8e09a" opacity="0.45" />
      {/* 通向山顶的小路 */}
      <path
        d="M86 720 C 250 654, 322 584, 390 520 C 450 464, 500 510, 560 466 C 620 422, 650 376, 716 344 C 760 322, 806 312, 846 302"
        fill="none"
        stroke={`url(#${id('trail')})`}
        strokeWidth="34"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M52 720 C 230 648, 300 574, 368 510 C 430 454, 480 500, 540 456 C 600 412, 630 366, 696 334 C 742 312, 790 302, 830 294"
        fill="none"
        stroke="#ffffff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="14 18"
        opacity="0.45"
      />
      {/* 前景树木和花草，给舞台左右留出层次 */}
      <PineTree x={108} y={694} s={1.28} />
      <PineTree x={28} y={710} s={0.92} />
      <RoundTree x={1186} y={700} s={1.06} tone="mid" />
      <PineTree x={1242} y={716} s={0.95} />
      <Bush x={204} y={716} s={1} tone="dark" />
      <Bush x={1120} y={714} s={1.05} tone="light" />
      <Rock x={1220} y={716} s={0.8} />
      <Flower x={262} y={708} s={1} color="#fff6b0" />
      <Flower x={302} y={720} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1050} y={712} s={0.95} color="#fff" />
      <GrassTuft x={166} y={718} s={1.1} />
      <GrassTuft x={880} y={718} s={0.95} />
      <GrassTuft x={1160} y={718} s={1.1} />
    </svg>
  )
}
