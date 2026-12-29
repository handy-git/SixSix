import { useId } from 'react'
import { Bush, Cloud, GrassTuft, PineTree, Rock, RoundTree, SceneDefs } from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：晴朗天空下的发射场，地面留出小火箭起飞的位置 */
export function PlayBackdrop() {
  const id = useUid('up-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <defs>
        <linearGradient id={id('pad')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c9b89a" />
          <stop offset="100%" stopColor="#9c8766" />
        </linearGradient>
      </defs>

      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <circle cx="180" cy="120" r="180" fill={`url(#${id('sunGlow')})`} />
      <circle cx="180" cy="120" r="62" fill="#ffe36e" />
      <Cloud x={420} y={86} s={1} opacity={0.9} />
      <Cloud x={820} y={64} s={0.82} opacity={0.78} />
      <Cloud x={1040} y={150} s={0.7} opacity={0.7} />

      {/* 远处淡淡的山丘 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 430 C 180 360, 340 396, 520 426 C 700 372, 900 396, 1080 424 C 1170 392, 1230 396, 1280 410 L 1280 520 L 0 520 Z" fill="#b7e3a7" opacity="0.85" />
        <path d="M0 470 C 240 424, 460 448, 680 470 C 900 436, 1100 448, 1280 466 L 1280 560 L 0 560 Z" fill="#89c97d" opacity="0.7" />
      </g>

      {/* 草地与发射坪 */}
      <path d="M0 540 C 260 516, 620 516, 1280 540 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <ellipse cx="640" cy="636" rx="220" ry="42" fill={`url(#${id('pad')})`} />
      <ellipse cx="640" cy="628" rx="170" ry="30" fill="#d9c9a9" opacity="0.8" />

      {/* 前景树木花草 */}
      <PineTree x={110} y={694} s={1.2} />
      <RoundTree x={1186} y={700} s={1.06} tone="mid" />
      <Bush x={230} y={716} s={1} tone="dark" />
      <Bush x={1080} y={714} s={1.05} tone="light" />
      <Rock x={1210} y={716} s={0.8} />
      <GrassTuft x={300} y={718} s={1.1} />
      <GrassTuft x={900} y={718} s={0.95} />
      <GrassTuft x={1160} y={718} s={1.1} />
    </svg>
  )
}
