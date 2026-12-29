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

/** 玩环节背景：晴日花园——远山、草地、灌木和散落的小花 */
export function PlayBackdrop() {
  const id = useUid('open-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={240} y={66} s={1} opacity={0.85} />
      <Cloud x={1010} y={54} s={1.05} opacity={0.82} />

      {/* 远山与树林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 316 C 170 272, 340 284, 500 316 C 680 272, 860 278, 1040 312 C 1140 290, 1220 294, 1280 304 L 1280 430 L 0 430 Z" fill="#a8dfc2" opacity="0.72" />
        <path d="M0 352 C 200 320, 400 328, 590 352 C 780 320, 980 328, 1160 350 C 1220 342, 1250 344, 1280 348 L 1280 430 L 0 430 Z" fill="#8acb7c" opacity="0.85" />
        <RoundTree x={150} y={402} s={0.95} tone="mid" />
        <RoundTree x={1148} y={404} s={0.92} tone="light" />
        <RoundTree x={1056} y={414} s={0.72} tone="mid" />
      </g>

      {/* 草地 */}
      <path d="M0 452 C 240 432, 500 440, 740 456 C 980 438, 1160 444, 1280 452 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 540 C 260 512, 540 520, 780 542 C 1000 516, 1180 524, 1280 536 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.42" />

      {/* 角落灌木与树，中间留给三朵小花 */}
      <PineTree x={96} y={676} s={1.35} />
      <PineTree x={30} y={694} s={1} />
      <Bush x={206} y={702} s={1} tone="dark" />
      <Bush x={1100} y={696} s={1.1} tone="mid" />
      <Bush x={1206} y={676} s={1} tone="light" />
      <Rock x={1218} y={706} s={1} />

      {/* 散落的小花和草叶 */}
      <Flower x={260} y={712} s={1} color="#fff3a8" />
      <Flower x={312} y={704} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1052} y={710} s={0.95} color="#fff" />
      <Flower x={1006} y={700} s={0.85} color="#ffe98a" />
      <GrassTuft x={160} y={714} s={1.1} />
      <GrassTuft x={430} y={716} s={0.95} />
      <GrassTuft x={850} y={716} s={0.95} />
      <GrassTuft x={1150} y={714} s={1.15} />
    </svg>
  )
}
