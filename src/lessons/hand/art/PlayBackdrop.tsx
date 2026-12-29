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

/** 玩环节背景：阳光暖暖的游戏角，中间一块大大的画板，等着盖小手印 */
export function PlayBackdrop() {
  const id = useUid('hand-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <defs>
        <linearGradient id={id('board')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3d6" />
          <stop offset="100%" stopColor="#f6dcae" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <circle cx="1050" cy="116" r="180" fill={`url(#${id('sunGlow')})`} />
      <circle cx="1050" cy="116" r="64" fill="#ffe36e" />
      <Cloud x={220} y={66} s={1} opacity={0.9} />
      <Cloud x={740} y={52} s={0.8} opacity={0.78} />
      {/* 远处草地 */}
      <path d="M0 380 C 220 352, 460 362, 640 380 C 860 360, 1060 356, 1280 378 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} opacity="0.92" />
      {/* 中央大画板 */}
      <g>
        <rect x="300" y="150" width="680" height="360" rx="34" fill="#c9975a" />
        <rect x="316" y="166" width="648" height="328" rx="26" fill={`url(#${id('board')})`} />
        <rect x="560" y="510" width="34" height="120" fill="#9b6133" />
        <rect x="686" y="510" width="34" height="120" fill="#9b6133" />
      </g>
      {/* 两侧树木花草 */}
      <RoundTree x={120} y={404} s={1} tone="mid" />
      <RoundTree x={1170} y={406} s={0.95} tone="light" />
      <Bush x={210} y={716} s={1} tone="dark" />
      <Bush x={1100} y={714} s={1.05} tone="light" />
      <Flower x={260} y={708} s={1} color="#fff6b0" />
      <Flower x={1030} y={712} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <GrassTuft x={170} y={718} s={1.1} />
      <GrassTuft x={880} y={718} s={0.95} />
      <GrassTuft x={1160} y={718} s={1.1} />
    </svg>
  )
}
