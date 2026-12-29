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

function useUid(): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-come-play-${name}-${uid}`
}

/** 玩环节背景：温馨小院，门檐下挂着风铃，木栅栏后藏着小客人 */
export function PlayBackdrop() {
  const id = useUid()
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <defs>
        <linearGradient id={id('beam')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c98f57" />
          <stop offset="100%" stopColor="#9a6636" />
        </linearGradient>
        <linearGradient id={id('fence')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b9824f" />
          <stop offset="100%" stopColor="#8a5a2e" />
        </linearGradient>
        <linearGradient id={id('ground')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fd46e" />
          <stop offset="100%" stopColor="#57a538" />
        </linearGradient>
      </defs>

      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <circle cx="1080" cy="120" r="170" fill={`url(#${id('sunGlow')})`} />
      <circle cx="1080" cy="120" r="60" fill="#ffe36e" />
      <Cloud x={210} y={72} s={1} opacity={0.9} />
      <Cloud x={720} y={56} s={0.8} opacity={0.76} />

      {/* 远处小树 */}
      <g filter={`url(#${id('soft')})`}>
        <RoundTree x={90} y={330} s={1.1} tone="light" />
        <RoundTree x={1180} y={316} s={1.15} tone="light" />
      </g>

      {/* 地面 */}
      <rect y="430" width="1280" height="290" fill={`url(#${id('ground')})`} />

      {/* 门檐横梁：风铃挂在梁下 */}
      <g>
        <path d="M150 236 L1130 236 L1160 268 L120 268 Z" fill={`url(#${id('beam')})`} />
        <rect x="150" y="268" width="980" height="20" rx="8" fill="#8a5a2e" />
        <rect x="196" y="226" width="888" height="14" rx="7" fill="#e9b98a" opacity="0.7" />
      </g>

      {/* 木栅栏：小客人在栅栏后探头 */}
      <g>
        <rect x="0" y="430" width="1280" height="26" fill={`url(#${id('fence')})`} />
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={i} x={24 + i * 70} y="456" width="26" height="120" rx="8" fill={`url(#${id('fence')})`} />
        ))}
        <rect x="0" y="540" width="1280" height="22" fill="#7d4a20" />
      </g>

      {/* 前景花草灌木 */}
      <Bush x={120} y={690} s={1.1} tone="dark" />
      <Bush x={1120} y={688} s={1.05} tone="dark" />
      <PineTree x={40} y={700} s={0.95} />
      <PineTree x={1230} y={704} s={0.9} />
      <Flower x={250} y={706} s={1} color="#fff6b0" />
      <Flower x={320} y={716} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1010} y={710} s={0.95} color="#ffffff" />
      <Flower x={1080} y={718} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <GrassTuft x={180} y={716} s={1.1} />
      <GrassTuft x={880} y={718} s={0.95} />
      <GrassTuft x={1170} y={716} s={1.1} />
      <Rock x={620} y={712} s={0.7} />
    </svg>
  )
}
