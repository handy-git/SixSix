import { useId } from 'react'
import { Bush, Cloud, Flower, GrassTuft, PineTree, Rock, RoundTree, RoundTreeDefs, SceneDefs } from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：正午的院子，天空湛蓝，太阳挂在头顶正上方，草地绿油油 */
export function PlayBackdrop() {
  const id = useUid('noon-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <defs>
        <linearGradient id={id('noonSky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ed4f5" />
          <stop offset="55%" stopColor="#c9ecfb" />
          <stop offset="100%" stopColor="#eaf8e6" />
        </linearGradient>
        <linearGradient id={id('grass')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7cc94f" />
          <stop offset="100%" stopColor="#4ea239" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('noonSky')})`} />
      <circle cx="640" cy="120" r="120" fill="#fff3b0" opacity="0.85" />
      <circle cx="640" cy="120" r="72" fill="#ffd95e" />
      <Cloud x={220} y={110} s={0.85} opacity={0.8} fill="#ffffff" />
      <Cloud x={960} y={90} s={0.7} opacity={0.7} fill="#ffffff" />
      <path d="M-80 720 C 140 560, 340 500, 560 520 C 760 538, 920 480, 1120 520 C 1230 542, 1320 610, 1360 720 Z" fill={`url(#${id('grass')})`} />
      <RoundTree x={108} y={706} s={1.05} tone="warm" />
      <RoundTree x={1170} y={704} s={1.1} tone="warm" />
      <PineTree x={1210} y={714} s={0.9} />
      <Bush x={230} y={714} s={1} tone="dark" />
      <Bush x={1050} y={712} s={1.02} tone="light" />
      <Rock x={1180} y={716} s={0.75} />
      <Flower x={300} y={710} s={1} color="#fff6b0" />
      <Flower x={342} y={718} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1000} y={714} s={0.95} color="#fff" />
      <GrassTuft x={180} y={718} s={1.1} />
      <GrassTuft x={820} y={718} s={0.95} />
      <GrassTuft x={1130} y={718} s={1.1} />
    </svg>
  )
}
