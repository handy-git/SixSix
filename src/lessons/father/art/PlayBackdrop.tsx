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

/** 玩环节背景：暖暖的公园草地，天空、大树和小花，中间留给爸爸和小宝贝 */
export function PlayBackdrop() {
  const id = useUid('father-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <defs>
        <linearGradient id={id('grass')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9fdc8a" />
          <stop offset="100%" stopColor="#5ea857" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <circle cx="1060" cy="118" r="180" fill={`url(#${id('sunGlow')})`} />
      <circle cx="1060" cy="118" r="66" fill="#ffe36e" />
      <Cloud x={220} y={70} s={1} opacity={0.9} />
      <Cloud x={760} y={54} s={0.8} opacity={0.78} />
      <path d="M0 430 C 220 390, 420 410, 640 430 C 860 410, 1060 392, 1280 424 L 1280 720 L 0 720 Z" fill={`url(#${id('grass')})`} />
      <RoundTree x={120} y={694} s={1.18} tone="warm" />
      <RoundTree x={1170} y={700} s={1.1} tone="light" />
      <Bush x={240} y={716} s={1} tone="dark" />
      <Bush x={1080} y={714} s={1.05} tone="light" />
      <Flower x={300} y={708} s={1} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={980} y={710} s={0.95} color="#fff6b0" />
      <Flower x={1040} y={720} s={0.85} color="#ffffff" />
      <GrassTuft x={180} y={718} s={1.1} />
      <GrassTuft x={860} y={718} s={0.95} />
      <GrassTuft x={1160} y={718} s={1.1} />
    </svg>
  )
}
