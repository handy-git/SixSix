import { useId } from 'react'
import {
  Bush,
  Cloud,
  Flower,
  GrassTuft,
  PineTree,
  RoundTree,
  Rock,
  RoundTreeDefs,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：森林中央的小草坪，留给老虎大王和散落的王冠宝石 */
export function PlayBackdrop() {
  const id = useUid('king-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={70} s={1} opacity={0.85} />
      <Cloud x={1010} y={58} s={1.05} opacity={0.82} />
      {/* 远山与树林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 316 C 170 270, 340 282, 500 316 C 680 270, 860 276, 1040 312 C 1140 288, 1220 292, 1280 302 L 1280 420 L 0 420 Z" fill="#a8dfc2" opacity="0.72" />
        <path d="M0 352 C 200 320, 400 328, 590 352 C 780 320, 980 328, 1160 350 C 1220 342, 1250 344, 1280 348 L 1280 420 L 0 420 Z" fill="#8acb7c" opacity="0.85" />
        <RoundTree x={150} y={404} s={0.95} tone="mid" />
        <RoundTree x={1148} y={406} s={0.92} tone="light" />
        <RoundTree x={1050} y={414} s={0.72} tone="mid" />
      </g>
      {/* 草坪 */}
      <path d="M0 452 C 240 432, 500 440, 740 456 C 980 438, 1160 444, 1280 452 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 540 C 260 512, 540 520, 780 542 C 1000 516, 1180 524, 1280 536 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.42" />
      {/* 角落的树和灌木，中间留给大王和宝石 */}
      <PineTree x={92} y={676} s={1.35} />
      <PineTree x={26} y={694} s={1} />
      <Bush x={200} y={702} s={1} tone="dark" />
      <Bush x={1106} y={696} s={1.1} tone="mid" />
      <Bush x={1206} y={676} s={1} tone="light" />
      <Rock x={1218} y={706} s={1} />
      <Flower x={252} y={712} s={1} color="#fff3a8" />
      <Flower x={300} y={704} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1050} y={710} s={0.95} color="#fff" />
      <GrassTuft x={156} y={714} s={1.1} />
      <GrassTuft x={420} y={716} s={0.95} />
      <GrassTuft x={860} y={716} s={0.95} />
      <GrassTuft x={1150} y={714} s={1.15} />
    </svg>
  )
}
