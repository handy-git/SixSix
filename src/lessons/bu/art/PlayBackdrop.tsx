import { useId } from 'react'
import { Bush, Cloud, Flower, GrassTuft, PineTree, RoundTree, RoundTreeDefs, SceneDefs } from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：暖暖的草地上铺着餐垫，远处树丛一层一层，点心摆在木桌上 */
export function PlayBackdrop() {
  const id = useUid('bu-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe9c2" />
          <stop offset="55%" stopColor="#fff3dd" />
          <stop offset="100%" stopColor="#dff0e2" />
        </linearGradient>
        <linearGradient id={id('table')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c98a4e" />
          <stop offset="100%" stopColor="#a96a34" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={200} y={86} s={0.9} opacity={0.85} fill="#fff6ea" />
      <Cloud x={700} y={64} s={0.7} opacity={0.7} fill="#fff6ea" />

      <path d="M0 380 C 180 320, 360 346, 520 372 C 680 316, 860 336, 1020 370 C 1140 330, 1230 332, 1280 350 L 1280 500 L 0 500 Z" fill="#bcd9b0" opacity="0.9" />
      <path d="M-80 720 C 140 600, 300 520, 460 500 C 600 484, 720 520, 860 500 C 1020 478, 1180 560, 1360 720 Z" fill="#7cc94f" />

      <PineTree x={110} y={690} s={1.2} />
      <RoundTree x={1180} y={700} s={1.04} tone="warm" />
      <PineTree x={1240} y={712} s={0.9} />
      <Bush x={220} y={712} s={1} tone="dark" />
      <Bush x={1110} y={710} s={1.02} tone="light" />
      <Flower x={270} y={706} s={1} color="#fff6b0" />
      <Flower x={306} y={718} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1052} y={710} s={0.95} color="#fff" />
      <GrassTuft x={166} y={716} s={1.1} />
      <GrassTuft x={880} y={716} s={0.95} />

      {/* 木桌：下半截横条，挡住点心底部 */}
      <rect x="-20" y="560" width="1320" height="160" fill={`url(#${id('table')}`} />
      <rect x="-20" y="560" width="1320" height="18" fill="#8f5527" opacity="0.35" />
    </svg>
  )
}
