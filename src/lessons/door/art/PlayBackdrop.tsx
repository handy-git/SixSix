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

/** 玩环节背景：暖暖的小院门前——太阳、矮墙、小路和花草 */
export function PlayBackdrop() {
  const id = useUid('door-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={70} s={1} opacity={0.85} />
      <Cloud x={1020} y={58} s={1.05} opacity={0.82} />
      {/* 太阳 */}
      <g transform="translate(1086 96)">
        <circle r="40" fill="#ffe66a" />
        <g stroke="#ffd23e" strokeWidth="6" strokeLinecap="round">
          <path d="M0 -58 L0 -46" />
          <path d="M0 46 L0 58" />
          <path d="M-58 0 L-46 0" />
          <path d="M46 0 L58 0" />
          <path d="M-41 -41 L-32 -32" />
          <path d="M41 -41 L32 -32" />
          <path d="M-41 41 L-32 32" />
          <path d="M41 41 L32 32" />
        </g>
      </g>
      {/* 远山与矮树 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 320 C170 276, 340 288, 500 320 C680 276, 860 282, 1040 316 C1140 292, 1220 296, 1280 306 L1280 430 L0 430 Z" fill="#a8dfc2" opacity="0.72" />
        <RoundTree x={150} y={410} s={0.95} tone="mid" />
        <RoundTree x={1146} y={412} s={0.92} tone="light" />
        <RoundTree x={1050} y={420} s={0.72} tone="mid" />
      </g>
      {/* 小院矮墙 */}
      <path d="M0 430 L1280 430 L1280 470 L0 470 Z" fill="#e9d3ae" />
      <path d="M0 430 L1280 430 L1280 440 L0 440 Z" fill="#f7e7c8" />
      <g stroke="#d9b98c" strokeWidth="3" opacity="0.7">
        <path d="M160 430 L160 470 M360 430 L360 470 M560 430 L560 470 M720 430 L720 470 M920 430 L920 470 M1120 430 L1120 470" />
      </g>
      {/* 草地 */}
      <path d="M0 452 C240 432, 500 440, 740 456 C980 438, 1160 444, 1280 452 L1280 720 L0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 540 C260 512, 540 520, 780 542 C1000 516, 1180 524, 1280 536 L1280 720 L0 720 Z" fill="#6bc040" opacity="0.42" />
      {/* 门前小路 */}
      <path d="M560 720 C580 640, 600 560, 640 470 L720 470 C760 560, 780 640, 800 720 Z" fill="#e6c58a" opacity="0.85" />
      <g fill="#d9b98c" opacity="0.7">
        <ellipse cx="660" cy="660" rx="18" ry="6" />
        <ellipse cx="676" cy="600" rx="15" ry="5" />
        <ellipse cx="664" cy="540" rx="13" ry="5" />
      </g>
      {/* 角落树木与花草，中间留给小门 */}
      <PineTree x={92} y={676} s={1.35} />
      <PineTree x={26} y={694} s={1} />
      <Bush x={196} y={702} s={1} tone="dark" />
      <Bush x={1106} y={696} s={1.1} tone="mid" />
      <Bush x={1206} y={676} s={1} tone="light" />
      <Rock x={1218} y={706} s={1} />
      <Flower x={252} y={712} s={1} color="#fff3a8" />
      <Flower x={300} y={704} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1050} y={710} s={0.95} color="#fff" />
      <GrassTuft x={156} y={714} s={1.1} />
      <GrassTuft x={420} y={716} s={0.95} />
      <GrassTuft x={860} y={716} s={0.95} />
      <GrassTuft x={1150} y={714} s={1.15} />
    </svg>
  )
}
