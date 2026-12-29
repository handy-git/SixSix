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

/** 玩环节背景：晴朗的小操场，蓝天白云下一片绿草地 */
export function PlayBackdrop() {
  const id = useUid('hit-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bfe6ff" />
          <stop offset="60%" stopColor="#e6f4ff" />
          <stop offset="100%" stopColor="#fff3d9" />
        </linearGradient>
        <linearGradient id={id('grass')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7cc94f" />
          <stop offset="100%" stopColor="#4ea239" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={200} y={96} s={0.9} opacity={0.85} fill="#fff6ea" />
      <Cloud x={760} y={70} s={0.72} opacity={0.75} fill="#fff6ea" />
      <Cloud x={1080} y={130} s={0.8} opacity={0.7} fill="#fff6ea" />
      {/* 草地 */}
      <path d="M0 430 C 220 396, 420 414, 640 430 C 860 404, 1060 408, 1280 428 L1280 720 L0 720 Z" fill={`url(#${id('grass')})`} />
      <path d="M0 500 C 260 462, 520 486, 780 478 C 1000 472, 1140 452, 1280 490 L1280 720 L0 720 Z" fill="#3f8f34" opacity="0.55" />
      <RoundTree x={116} y={696} s={1.05} tone="warm" />
      <RoundTree x={1180} y={700} s={1.1} tone="light" />
      <Bush x={230} y={712} s={1} tone="dark" />
      <Bush x={1060} y={710} s={1.02} tone="light" />
      <Flower x={310} y={706} s={1} color="#fff6b0" />
      <Flower x={352} y={718} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={980} y={712} s={0.95} color="#fff" />
      <GrassTuft x={170} y={716} s={1.1} />
      <GrassTuft x={860} y={716} s={0.95} />
      <GrassTuft x={1150} y={716} s={1.1} />
    </svg>
  )
}
