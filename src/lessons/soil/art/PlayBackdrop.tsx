import { useId } from 'react'
import {
  Bush,
  Cloud,
  Flower,
  GrassTuft,
  PineTree,
  RoundTree,
  RoundTreeDefs,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：暖洋洋的小花园，一垄松软的泥土摆在中间 */
export function PlayBackdrop() {
  const id = useUid('soil-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <defs>
        <linearGradient id={id('bed')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9a6130" />
          <stop offset="100%" stopColor="#6e3f1c" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <circle cx="1060" cy="118" r="180" fill={`url(#${id('sunGlow')})`} />
      <circle cx="1060" cy="118" r="66" fill="#ffe36e" />
      <Cloud x={230} y={70} s={1} opacity={0.9} />
      <Cloud x={770} y={54} s={0.8} opacity={0.78} />
      {/* 远处草地 */}
      <path d="M0 430 C 220 388, 420 406, 640 430 C 860 396, 1060 402, 1280 424 L 1280 720 L 0 720 Z" fill="#89c97d" opacity="0.85" />
      <path d="M0 470 C 240 432, 460 450, 680 470 C 900 442, 1100 448, 1280 466 L 1280 720 L 0 720 Z" fill="#6fb85f" opacity="0.8" />
      {/* 一垄松软的泥土 */}
      <path d="M120 560 C 300 516, 520 506, 700 516 C 880 526, 1060 516, 1160 560 L 1160 720 L 120 720 Z" fill={`url(#${id('bed')})`} />
      <path d="M120 560 C 300 536, 520 528, 700 536 C 880 544, 1060 536, 1160 560 L 1160 600 C 980 574, 300 574, 120 600 Z" fill="#563013" opacity="0.45" />
      {/* 土块颗粒 */}
      <g fill="#4a2a10" opacity="0.5">
        <circle cx="300" cy="620" r="7" />
        <circle cx="470" cy="650" r="6" />
        <circle cx="640" cy="616" r="7" />
        <circle cx="820" cy="652" r="6" />
        <circle cx="990" cy="620" r="7" />
      </g>
      {/* 前景树木花草 */}
      <PineTree x={108} y={694} s={1.28} />
      <RoundTree x={1186} y={700} s={1.06} tone="mid" />
      <PineTree x={1242} y={716} s={0.95} />
      <Bush x={204} y={716} s={1} tone="dark" />
      <Bush x={1120} y={714} s={1.05} tone="light" />
      <Flower x={262} y={708} s={1} color="#fff6b0" />
      <Flower x={302} y={720} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1050} y={712} s={0.95} color="#fff" />
      <GrassTuft x={166} y={718} s={1.1} />
      <GrassTuft x={880} y={718} s={0.95} />
      <GrassTuft x={1160} y={718} s={1.1} />
    </svg>
  )
}
