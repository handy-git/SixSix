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

/** 玩环节背景：草地野餐垫、林间空地与野花 */
export function PlayBackdrop() {
  const id = useUid('ge-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={220} y={70} s={1} opacity={0.85} />
      <Cloud x={1000} y={58} s={1.05} opacity={0.85} />
      {/* 远处山丘 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <RoundTree x={200} y={440} s={0.85} tone="mid" />
        <RoundTree x={1120} y={440} s={0.9} tone="light" />
        <RoundTree x={1210} y={428} s={0.7} tone="mid" />
      </g>
      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      <PineTree x={112} y={566} s={1.3} />
      <Bush x={230} y={620} s={1.05} tone="dark" />
      <Bush x={1010} y={636} s={1.1} tone="mid" />
      {/* 野餐垫：格纹方毯，铺在草地中间偏左 */}
      <g transform="translate(300 478) rotate(-3 190 80)">
        <rect width="380" height="150" rx="18" fill="#ffd9e2" />
        <rect width="380" height="150" rx="18" fill="#ffb3c8" opacity="0.35" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={`v${i}`} d={`M${76 * i + 19} 0 L${76 * i + 19} 150`} stroke="#fff" strokeWidth="12" opacity="0.55" />
        ))}
        {[0, 1].map((i) => (
          <path key={`h${i}`} d={`M0 ${50 * i + 50} L380 ${50 * i + 50}`} stroke="#fff" strokeWidth="12" opacity="0.55" />
        ))}
        <rect width="380" height="150" rx="18" fill="none" stroke="#e78aa3" strokeWidth="6" opacity="0.7" />
      </g>
      <Flower x={280} y={684} s={1.1} color="#fff3a8" />
      <Flower x={420} y={700} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={900} y={694} s={1.05} color="#fff" />
      <Flower x={1030} y={682} s={0.9} color="#ffe98a" />
      <Flower x={640} y={700} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <GrassTuft x={250} y={712} s={1.2} />
      <GrassTuft x={520} y={714} s={1} />
      <GrassTuft x={860} y={714} s={1.1} />
      <GrassTuft x={1220} y={708} s={1.2} />
    </svg>
  )
}
