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

/** 玩环节背景：阳光草地上的林间空地，远处小树与野花 */
export function PlayBackdrop() {
  const id = useUid('de-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={230} y={72} s={1} opacity={0.85} />
      <Cloud x={1010} y={58} s={1.05} opacity={0.82} />
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
        <RoundTree x={170} y={430} s={0.9} tone="light" />
        <RoundTree x={1120} y={436} s={0.95} tone="mid" />
        <RoundTree x={1030} y={446} s={0.7} tone="light" />
      </g>
      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      <PineTree x={80} y={580} s={1.2} />
      <Bush x={230} y={620} s={1} tone="dark" />
      <Bush x={1080} y={624} s={1.05} tone="dark" />
      {/* 野花与草簇 */}
      <Flower x={360} y={600} s={1} color="#ffb6c2" core="#ff7a9a" />
      <Flower x={520} y={650} s={0.9} color="#fff3a0" />
      <Flower x={760} y={610} s={1} color="#ffd9a8" core="#f28a1c" />
      <Flower x={920} y={660} s={0.9} color="#ffb6c2" core="#ff7a9a" />
      <GrassTuft x={300} y={660} s={1.1} />
      <GrassTuft x={660} y={676} s={1} />
      <GrassTuft x={1000} y={650} s={1.1} />
    </svg>
  )
}
