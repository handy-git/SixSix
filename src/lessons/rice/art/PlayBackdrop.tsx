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

/** 玩环节背景：农家小院的草地，木栅栏围出一片撒米的空地 */
export function PlayBackdrop() {
  const id = useUid('play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={220} y={72} s={1} opacity={0.85} />
      <Cloud x={1010} y={60} s={1.05} opacity={0.85} />
      {/* 远处山丘 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <RoundTree x={180} y={430} s={0.8} tone="mid" />
        <RoundTree x={1120} y={436} s={0.85} tone="light" />
        <PineTree x={40} y={566} s={1.1} />
      </g>
      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      {/* 撒米的泥土地 */}
      <ellipse cx="620" cy="612" rx="330" ry="86" fill="#e6c58a" opacity="0.85" />
      <ellipse cx="620" cy="612" rx="330" ry="86" fill="#d9ad68" opacity="0.25" />
      {/* 右侧木栅栏 */}
      <g transform="translate(1090 500)">
        <path d="M-40 20 C 30 8, 120 8, 190 18" stroke="#a86a3a" strokeWidth="13" strokeLinecap="round" fill="none" />
        <path d="M-20 4 L -20 -70 C -20 -84, 0 -84, 0 -70 L 0 0 Z" fill="#c98a52" stroke="#8a552c" strokeWidth="4" />
        <path d="M46 -4 L 46 -76 C 46 -90, 66 -90, 66 -76 L 66 2 Z" fill="#d3955c" stroke="#8a552c" strokeWidth="4" />
        <path d="M112 -2 L 112 -72 C 112 -86, 132 -86, 132 -72 L 132 4 Z" fill="#c98a52" stroke="#8a552c" strokeWidth="4" />
        <path d="M-6 -38 H -28 M 60 -42 H 38 M 126 -40 H 104" stroke="#8a552c" strokeWidth="5" strokeLinecap="round" />
      </g>
      <Bush x={230} y={620} s={1.05} tone="dark" />
      <Bush x={960} y={640} s={1.05} tone="mid" />
      <Flower x={330} y={684} s={1.1} color="#fff3a8" />
      <Flower x={420} y={700} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={880} y={694} s={1.05} color="#fff" />
      <Flower x={990} y={682} s={0.9} color="#ffe98a" />
      <GrassTuft x={280} y={712} s={1.2} />
      <GrassTuft x={520} y={714} s={1} />
      <GrassTuft x={820} y={714} s={1.1} />
      <GrassTuft x={1210} y={708} s={1.2} />
    </svg>
  )
}
