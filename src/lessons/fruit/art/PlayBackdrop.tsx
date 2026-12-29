import { useId } from 'react'
import {
  Bush,
  Castle,
  CastleDefs,
  Cloud,
  Flower,
  GrassTuft,
  RoundTree,
  RoundTreeDefs,
  Rock,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：暖洋洋的果园、成排果树与林间空地 */
export function PlayBackdrop() {
  const id = useUid('play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <CastleDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={220} y={72} s={1} opacity={0.85} />
      <Cloud x={1040} y={60} s={1.05} opacity={0.85} />
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.9">
        <Castle x={180} y={356} s={0.58} />
        <RoundTree x={360} y={448} s={0.95} tone="warm" />
        <RoundTree x={900} y={448} s={1} tone="warm" />
        <RoundTree x={1140} y={444} s={0.8} tone="mid" />
        <RoundTree x={640} y={456} s={0.8} tone="light" />
      </g>
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      <Bush x={150} y={620} s={1.05} tone="dark" />
      <Bush x={1080} y={628} s={1.1} tone="mid" />
      <Rock x={500} y={672} s={0.9} />
      <Rock x={760} y={668} s={0.8} />
      <Flower x={280} y={684} s={1.1} color="#fff3a8" />
      <Flower x={380} y={700} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={920} y={694} s={1.05} color="#fff" />
      <Flower x={1010} y={682} s={0.9} color="#ffe98a" />
      <GrassTuft x={230} y={712} s={1.2} />
      <GrassTuft x={450} y={714} s={1} />
      <GrassTuft x={950} y={714} s={1.1} />
      <GrassTuft x={1220} y={708} s={1.2} />
    </svg>
  )
}
