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

/** 玩环节背景：林间空地，一根麻绳牵着三张提问卡片的位置 */
export function PlayBackdrop() {
  const id = useUid('ask-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={240} y={72} s={1} opacity={0.85} />
      <Cloud x={1010} y={64} s={1.05} opacity={0.85} />
      {/* 远处山丘与雾林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <RoundTree x={300} y={446} s={0.85} tone="light" />
        <RoundTree x={1080} y={444} s={0.9} tone="mid" />
        <RoundTree x={1190} y={430} s={0.7} tone="light" />
      </g>
      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      {/* 左右松树与灌木 */}
      <PineTree x={108} y={566} s={1.35} />
      <PineTree x={28} y={590} s={1} />
      <Bush x={230} y={620} s={1.05} tone="dark" />
      <Bush x={1010} y={636} s={1.1} tone="mid" />
      {/* 牵卡片的麻绳与木桩 */}
      <g>
        <path d="M150 248 L 150 330" stroke="#8a552c" strokeWidth="16" strokeLinecap="round" />
        <path d="M1130 248 L 1130 330" stroke="#8a552c" strokeWidth="16" strokeLinecap="round" />
        <path d="M150 252 C 380 286, 900 286, 1130 252" stroke="#a86a3a" strokeWidth="7" strokeLinecap="round" fill="none" />
        <circle cx="150" cy="248" r="10" fill="#c98a52" stroke="#8a552c" strokeWidth="4" />
        <circle cx="1130" cy="248" r="10" fill="#c98a52" stroke="#8a552c" strokeWidth="4" />
        {/* 绳上三个小木夹位置 */}
        <g fill="#d3955c" stroke="#8a552c" strokeWidth="3">
          <rect x="386" y="270" width="18" height="30" rx="5" />
          <rect x="631" y="276" width="18" height="30" rx="5" />
          <rect x="876" y="270" width="18" height="30" rx="5" />
        </g>
      </g>
      <Rock x={560} y={676} s={1} />
      <Rock x={760} y={668} s={0.8} />
      <Flower x={300} y={684} s={1.1} color="#fff3a8" />
      <Flower x={366} y={700} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={900} y={694} s={1.05} color="#fff" />
      <Flower x={1010} y={682} s={0.9} color="#ffe98a" />
      <Flower x={640} y={700} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <GrassTuft x={250} y={712} s={1.2} />
      <GrassTuft x={460} y={714} s={1} />
      <GrassTuft x={940} y={714} s={1.1} />
      <GrassTuft x={1220} y={708} s={1.2} />
    </svg>
  )
}
