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

/** 玩环节背景：暖阳草地上的圆形小舞台，三个站位从左到右排好 */
export function PlayBackdrop() {
  const id = useUid('middle-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <defs>
        <linearGradient id={id('stage')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd98f" />
          <stop offset="100%" stopColor="#f0a95a" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <circle cx="200" cy="120" r="170" fill={`url(#${id('sunGlow')})`} />
      <circle cx="200" cy="120" r="62" fill="#ffe36e" />
      <Cloud x={520} y={76} s={0.9} opacity={0.85} />
      <Cloud x={900} y={60} s={0.75} opacity={0.7} />

      {/* 草地 */}
      <path d="M0 430 C 220 396, 460 414, 640 430 C 860 408, 1080 412, 1280 430 L 1280 720 L 0 720 Z" fill="#a8d97f" opacity="0.9" />
      <path d="M0 470 C 260 438, 520 456, 720 470 C 940 452, 1120 456, 1280 470 L 1280 720 L 0 720 Z" fill="#86c467" opacity="0.85" />

      {/* 圆形舞台 */}
      <ellipse cx="640" cy="556" rx="330" ry="92" fill={`url(#${id('stage')})`} />
      <ellipse cx="640" cy="540" rx="330" ry="92" fill="#ffd98f" />

      {/* 三个站位：左、中、右 */}
      {[400, 640, 880].map((x) => (
        <ellipse key={x} cx={x} cy="566" rx="78" ry="22" fill="#fff3d9" opacity="0.55" />
      ))}

      <RoundTree x={96} y={700} s={1.1} tone="warm" />
      <RoundTree x={1180} y={700} s={1.1} tone="warm" />
      <Bush x={250} y={716} s={1} tone="dark" />
      <Bush x={1030} y={716} s={1.05} tone="light" />
      <Flower x={330} y={708} s={1} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={960} y={710} s={0.95} color="#fff6b0" />
      <GrassTuft x={180} y={716} s={1.1} />
      <GrassTuft x={1120} y={718} s={1.1} />
      <GrassTuft x={560} y={718} s={0.9} />
    </svg>
  )
}
