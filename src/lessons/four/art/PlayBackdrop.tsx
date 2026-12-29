import { useId } from 'react'
import { Bush, Cloud, Flower, GrassTuft, PineTree, Rock, RoundTree, RoundTreeDefs, SceneDefs } from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：暖融融的小院草地，远处矮树成排，脚下是小木舞台 */
export function PlayBackdrop() {
  const id = useUid('four-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe6b8" />
          <stop offset="55%" stopColor="#ffefd2" />
          <stop offset="100%" stopColor="#dff0d8" />
        </linearGradient>
        <linearGradient id={id('hillFar')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c2dcae" />
          <stop offset="100%" stopColor="#9cc48e" />
        </linearGradient>
        <linearGradient id={id('stage')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c98a4b" />
          <stop offset="100%" stopColor="#a86a32" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={220} y={92} s={0.85} opacity={0.8} fill="#fff6ea" />
      <Cloud x={700} y={64} s={0.7} opacity={0.7} fill="#fff6ea" />
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 360 C 180 300, 360 330, 520 356 C 680 300, 860 318, 1020 354 C 1130 312, 1230 314, 1280 330 L 1280 470 L 0 470 Z" fill={`url(#${id('hillFar')})`} opacity="0.9" />
        <path d="M0 400 C 240 356, 460 376, 660 400 C 860 366, 1060 372, 1280 392 L 1280 480 L 0 480 Z" fill="#a9d29a" opacity="0.72" />
      </g>
      <RoundTree x={120} y={700} s={1.0} tone="warm" />
      <PineTree x={1170} y={706} s={1.1} />
      <RoundTree x={1060} y={712} s={0.86} tone="light" />
      <Bush x={250} y={714} s={1} tone="dark" />
      <Bush x={1180} y={714} s={0.95} tone="light" />
      <Rock x={1080} y={716} s={0.75} />
      <Flower x={300} y={708} s={1} color="#fff6b0" />
      <Flower x={340} y={718} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1020} y={712} s={0.9} color="#fff" />
      <GrassTuft x={180} y={716} s={1.1} />
      <GrassTuft x={900} y={716} s={0.95} />
      {/* 脚下小木舞台 */}
      <rect x="0" y="600" width="1280" height="120" fill={`url(#${id('stage')})`} />
      <rect x="0" y="600" width="1280" height="10" fill="#8f5726" opacity="0.55" />
      <path d="M0 640 L1280 640" stroke="#8f5726" strokeWidth="4" opacity="0.35" />
      <path d="M0 680 L1280 680" stroke="#8f5726" strokeWidth="4" opacity="0.35" />
    </svg>
  )
}
