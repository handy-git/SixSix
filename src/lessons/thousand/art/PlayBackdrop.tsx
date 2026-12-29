import { useId } from 'react'
import {
  Bush,
  Cloud,
  Flower,
  GrassTuft,
  RoundTree,
  RoundTreeDefs,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：暖洋洋的公园草地，秋千立在草坪中间 */
export function PlayBackdrop() {
  const id = useUid('thousand-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <defs>
        <linearGradient id={id('lawn')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a8d987" />
          <stop offset="100%" stopColor="#6cb55a" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <circle cx="1080" cy="120" r="180" fill={`url(#${id('sunGlow')})`} />
      <circle cx="1080" cy="120" r="64" fill="#ffe36e" />
      <Cloud x={220} y={80} s={1} opacity={0.9} />
      <Cloud x={720} y={58} s={0.8} opacity={0.78} />

      {/* 远处草地 */}
      <path d="M0 420 C 220 376, 460 396, 640 420 C 860 388, 1080 396, 1280 416 L 1280 720 L 0 720 Z" fill={`url(#${id('lawn')})`} />
      <path d="M0 480 C 260 448, 520 466, 760 484 C 960 466, 1140 472, 1280 486 L 1280 720 L 0 720 Z" fill="#7fc468" opacity="0.7" />

      {/* 两侧树木和花草，中间留出秋千位置 */}
      <RoundTree x={120} y={690} s={1.2} tone="warm" />
      <RoundTree x={1160} y={694} s={1.1} tone="mid" />
      <Bush x={250} y={712} s={1} tone="dark" />
      <Bush x={1010} y={714} s={1.05} tone="light" />
      <Flower x={330} y={708} s={1} color="#fff6b0" />
      <Flower x={290} y={718} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={930} y={710} s={0.95} color="#fff" />
      <GrassTuft x={180} y={716} s={1.1} />
      <GrassTuft x={1080} y={716} s={1.1} />
      <GrassTuft x={620} y={718} s={0.9} />
    </svg>
  )
}
