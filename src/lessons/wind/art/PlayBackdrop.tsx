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

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：起风的草地，远处树丘和白云，草叶随风弯向一边 */
export function PlayBackdrop() {
  const id = useUid('wind-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={76} s={1} opacity={0.85} />
      <Cloud x={880} y={58} s={1.08} opacity={0.85} />
      <Cloud x={1080} y={120} s={0.8} opacity={0.7} />
      {/* 远处山丘 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <RoundTree x={180} y={430} s={0.8} tone="mid" />
        <RoundTree x={1120} y={436} s={0.85} tone="light" />
      </g>
      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      {/* 风的流线 */}
      <g stroke="#ffffff" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.55">
        <path d="M120 210 C 260 184, 380 196, 500 182" />
        <path d="M760 190 C 880 170, 1000 182, 1140 168" />
        <path d="M300 276 C 420 256, 540 266, 660 254" />
      </g>
      <g stroke="#eaf7ff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.6">
        <path d="M180 250 C 280 234, 380 240, 470 232" />
        <path d="M840 236 C 940 220, 1030 228, 1120 218" />
      </g>
      {/* 左侧松树与灌木 */}
      <PineTree x={96} y={566} s={1.3} />
      <PineTree x={30} y={590} s={1} />
      <Bush x={1040} y={620} s={1.1} tone="dark" />
      <Bush x={1160} y={648} s={1} tone="light" />
      <Rock x={300} y={676} s={0.9} />
      <Rock x={980} y={672} s={0.8} />
      <Flower x={220} y={684} s={1.05} color="#fff3a8" />
      <Flower x={380} y={700} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={760} y={694} s={1.05} color="#fff" />
      <Flower x={900} y={682} s={0.9} color="#ffe98a" />
      <Flower x={1180} y={690} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <GrassTuft x={150} y={712} s={1.2} />
      <GrassTuft x={520} y={714} s={1} />
      <GrassTuft x={880} y={714} s={1.1} />
      <GrassTuft x={1240} y={708} s={1.2} />
    </svg>
  )
}
