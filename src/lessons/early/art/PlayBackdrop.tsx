import { useId } from 'react'
import { Bush, Cloud, Flower, GrassTuft, PineTree, Rock, RoundTree, RoundTreeDefs, SceneDefs } from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：清晨的山坡，东边天空刚泛起暖橘晨光，远处山峦一层一层 */
export function PlayBackdrop() {
  const id = useUid('early-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <defs>
        <linearGradient id={id('dawn')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd2a6" />
          <stop offset="45%" stopColor="#ffe9c6" />
          <stop offset="100%" stopColor="#cfeeff" />
        </linearGradient>
        <linearGradient id={id('hillFar')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bcd9b0" />
          <stop offset="100%" stopColor="#8fbf86" />
        </linearGradient>
        <linearGradient id={id('hillNear')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7cc94f" />
          <stop offset="100%" stopColor="#4ea239" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('dawn')})`} />
      <circle cx="220" cy="170" r="140" fill={`url(#${id('sunGlow')})`} opacity="0.6" />
      <Cloud x={240} y={92} s={0.9} opacity={0.85} fill="#fff6ea" />
      <Cloud x={720} y={64} s={0.7} opacity={0.7} fill="#fff6ea" />
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 360 C 160 300, 320 326, 480 356 C 640 296, 820 316, 980 354 C 1110 310, 1210 312, 1280 330 L 1280 470 L 0 470 Z" fill={`url(#${id('hillFar')})`} opacity="0.9" />
        <path d="M0 400 C 220 356, 420 374, 620 400 C 830 364, 1050 370, 1280 392 L 1280 480 L 0 480 Z" fill="#9ed08e" opacity="0.72" />
      </g>
      <path d="M-80 720 C 120 600, 260 520, 420 500 C 560 482, 680 520, 800 500 C 960 474, 1120 560, 1360 720 Z" fill={`url(#${id('hillNear')})`} />
      <path d="M420 500 C 560 482, 680 520, 800 500 C 720 540, 640 600, 600 720 L 380 720 C 420 620, 420 560, 420 500 Z" fill="#3f8f34" opacity="0.5" />
      <PineTree x={104} y={690} s={1.2} />
      <RoundTree x={1180} y={700} s={1.04} tone="warm" />
      <PineTree x={1240} y={712} s={0.9} />
      <Bush x={210} y={712} s={1} tone="dark" />
      <Bush x={1110} y={710} s={1.02} tone="light" />
      <Rock x={1216} y={714} s={0.8} />
      <Flower x={268} y={706} s={1} color="#fff6b0" />
      <Flower x={306} y={718} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1052} y={710} s={0.95} color="#fff" />
      <GrassTuft x={166} y={716} s={1.1} />
      <GrassTuft x={880} y={716} s={0.95} />
      <GrassTuft x={1160} y={716} s={1.1} />
    </svg>
  )
}
