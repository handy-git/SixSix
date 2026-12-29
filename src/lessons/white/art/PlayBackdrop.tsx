import { useId } from 'react'
import {
  Bush,
  Cloud,
  Flower,
  GrassTuft,
  RoundTree,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：晴朗蓝天、暖暖的太阳和远处绿绿的草地，天空留出位置给三朵待擦的云 */
export function PlayBackdrop() {
  const id = useUid('white-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <defs>
        <linearGradient id={id('meadow')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b7e87a" />
          <stop offset="100%" stopColor="#6cbb44" />
        </linearGradient>
      </defs>

      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <circle cx="1080" cy="118" r="170" fill={`url(#${id('sunGlow')})`} />
      <circle cx="1080" cy="118" r="60" fill="#ffe36e" />

      {/* 远处淡淡的云，不和三朵待擦的云挤在一起 */}
      <Cloud x={170} y={120} s={0.7} opacity={0.55} />
      <Cloud x={620} y={86} s={0.55} opacity={0.45} />

      {/* 草地 */}
      <path d="M0 560 C 220 524, 460 536, 680 562 C 880 536, 1080 544, 1280 560 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} opacity="0.95" />
      <path d="M0 610 C 260 578, 520 590, 760 612 C 960 590, 1120 596, 1280 610 L 1280 720 L 0 720 Z" fill="#8ed25c" opacity="0.6" />

      <RoundTree x={120} y={690} s={0.95} tone="mid" />
      <RoundTree x={1180} y={700} s={0.9} tone="light" />
      <Bush x={250} y={710} s={1} tone="dark" />
      <Bush x={1080} y={712} s={1.05} tone="light" />
      <Flower x={320} y={706} s={1} color="#fff6b0" />
      <Flower x={880} y={708} s={0.9} color="#ffffff" />
      <GrassTuft x={190} y={716} s={1.1} />
      <GrassTuft x={760} y={718} s={0.95} />
      <GrassTuft x={1160} y={716} s={1.1} />
    </svg>
  )
}
