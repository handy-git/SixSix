import { useId } from 'react'
import {
  Bush,
  Cloud,
  Flower,
  GrassTuft,
  PineTree,
  RoundTree,
  RoundTreeDefs,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：晴朗的草地花园，一排小花等着小蝴蝶飞来歇好 */
export function PlayBackdrop() {
  const id = useUid('five-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <circle cx="1050" cy="116" r="170" fill={`url(#${id('sunGlow')})`} />
      <circle cx="1050" cy="116" r="62" fill="#ffe36e" />
      <Cloud x={200} y={70} s={1} opacity={0.9} />
      <Cloud x={700} y={58} s={0.8} opacity={0.78} />
      {/* 远处树林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 340 C 160 292, 320 314, 480 342 C 640 296, 820 308, 980 340 C 1110 302, 1210 308, 1280 322 L 1280 470 L 0 470 Z" fill="#b9e2a8" opacity="0.85" />
        <RoundTree x={180} y={400} s={0.85} tone="light" />
        <RoundTree x={1080} y={402} s={0.9} tone="mid" />
      </g>
      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      {/* 一排等候的小花：蝴蝶飞来歇在上面 */}
      <Flower x={356} y={452} s={1.1} color="#ffd6e2" />
      <Flower x={488} y={440} s={1} color="#fff6b0" />
      <Flower x={620} y={452} s={1.1} color="#d6efff" />
      <Flower x={752} y={440} s={1} color="#ffe1d6" />
      <Flower x={884} y={452} s={1.1} color="#e6d6ff" />
      {/* 前景树木花草 */}
      <PineTree x={108} y={694} s={1.28} />
      <PineTree x={30} y={710} s={0.92} />
      <RoundTree x={1190} y={700} s={1.05} tone="mid" />
      <Bush x={214} y={716} s={1} tone="dark" />
      <Bush x={1116} y={714} s={1.05} tone="light" />
      <Flower x={262} y={708} s={1} color="#fff6b0" />
      <Flower x={302} y={720} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1050} y={712} s={0.95} color="#ffffff" />
      <GrassTuft x={166} y={718} s={1.1} />
      <GrassTuft x={880} y={718} s={0.95} />
      <GrassTuft x={1160} y={718} s={1.1} />
    </svg>
  )
}
