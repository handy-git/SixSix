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

/** 玩环节背景：草地上的小餐桌，远处树丛、花丛和云朵 */
export function PlayBackdrop() {
  const id = useUid('several-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={200} y={72} s={1} opacity={0.85} />
      <Cloud x={1030} y={64} s={1.05} opacity={0.85} />
      {/* 远处山丘与树丛 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <RoundTree x={170} y={430} s={0.85} tone="light" />
        <RoundTree x={1110} y={436} s={0.9} tone="mid" />
        <RoundTree x={1210} y={424} s={0.7} tone="light" />
      </g>
      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      {/* 小餐桌：桌面与桌腿，留给前景可点的小果子 */}
      <g opacity="0.95">
        <ellipse cx="640" cy="560" rx="300" ry="70" fill="#f4d9a6" opacity="0.5" />
        <ellipse cx="640" cy="560" rx="300" ry="70" fill="none" stroke="#e9bd78" strokeWidth="6" opacity="0.5" />
        <path d="M360 520 L920 520 L888 586 L392 586 Z" fill="#c98a48" stroke="#8a552c" strokeWidth="3" />
        <path d="M360 520 L920 520 L906 536 L374 536 Z" fill="#e0a563" />
        <path d="M430 586 L418 660 L452 660 L460 586 Z" fill="#a06a34" />
        <path d="M830 586 L838 660 L872 660 L858 586 Z" fill="#a06a34" />
      </g>
      <Bush x={120} y={630} s={1.1} tone="dark" />
      <Bush x={1140} y={624} s={1.05} tone="mid" />
      <Flower x={300} y={684} s={1.1} color="#fff3a8" />
      <Flower x={380} y={700} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={920} y={694} s={1.05} color="#fff" />
      <Flower x={1010} y={682} s={0.9} color="#ffe98a" />
      <Flower x={620} y={700} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <GrassTuft x={250} y={712} s={1.2} />
      <GrassTuft x={470} y={714} s={1} />
      <GrassTuft x={860} y={714} s={1.1} />
      <GrassTuft x={1220} y={708} s={1.2} />
    </svg>
  )
}
