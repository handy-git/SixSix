import { useId } from 'react'
import {
  Bush,
  Cloud,
  Flower,
  GrassTuft,
  PineTree,
  Rock,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：青草地、木栅栏与远处小丘，留给小羊和羊毛篮子 */
export function PlayBackdrop() {
  const id = useUid('sheep-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={220} y={72} s={1} opacity={0.85} />
      <Cloud x={1010} y={64} s={1.05} opacity={0.85} />
      {/* 远处山丘与雾林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <PineTree x={104} y={566} s={1.3} />
      <PineTree x={24} y={592} s={1} />
      <Bush x={250} y={624} s={1.05} tone="dark" />
      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      {/* 右侧木栅栏 */}
      <g transform="translate(980 560)">
        <path d="M-40 26 C 40 10, 150 10, 240 24" stroke="#a86a3a" strokeWidth="13" strokeLinecap="round" fill="none" />
        <path d="M-10 4 L -10 -70 C -10 -84, 10 -84, 10 -70 L 10 0 Z" fill="#c98a52" stroke="#8a552c" strokeWidth="4" />
        <path d="M66 0 L 66 -78 C 66 -92, 86 -92, 86 -78 L 86 2 Z" fill="#d3955c" stroke="#8a552c" strokeWidth="4" />
        <path d="M142 -4 L 142 -72 C 142 -86, 162 -86, 162 -72 L 162 4 Z" fill="#c98a52" stroke="#8a552c" strokeWidth="4" />
        <path d="M4 -40 H -8 M 82 -44 H 70 M 158 -42 H 146" stroke="#8a552c" strokeWidth="5" strokeLinecap="round" />
      </g>
      <Rock x={300} y={668} s={1} />
      <Bush x={1120} y={636} s={1.1} tone="mid" />
      <Flower x={360} y={684} s={1.1} color="#fff3a8" />
      <Flower x={430} y={700} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={880} y={694} s={1.05} color="#fff" />
      <Flower x={1060} y={682} s={0.9} color="#ffe98a" />
      <GrassTuft x={220} y={712} s={1.2} />
      <GrassTuft x={560} y={714} s={1} />
      <GrassTuft x={760} y={714} s={1.1} />
      <GrassTuft x={1210} y={708} s={1.2} />
    </svg>
  )
}
