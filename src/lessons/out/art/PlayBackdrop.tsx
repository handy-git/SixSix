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

/** 玩环节背景：清晨的小山坡——暖色天空、远山和草地，中间留给太阳和小动物 */
export function PlayBackdrop() {
  const id = useUid('out-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={70} s={0.95} opacity={0.85} />
      <Cloud x={1040} y={96} s={0.9} opacity={0.8} />
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 320 C 180 276, 360 286, 520 318 C 700 278, 880 284, 1060 314 C 1160 292, 1230 296, 1280 306 L 1280 430 L 0 430 Z" fill="#b7e0a4" opacity="0.7" />
        <path d="M0 356 C 220 326, 420 332, 610 356 C 800 326, 1000 334, 1180 354 C 1230 346, 1260 348, 1280 352 L 1280 430 L 0 430 Z" fill="#8ccf7b" opacity="0.85" />
        <RoundTree x={130} y={410} s={0.9} tone="mid" />
        <RoundTree x={1150} y={412} s={0.95} tone="light" />
        <RoundTree x={1040} y={420} s={0.7} tone="mid" />
      </g>
      <path d="M0 430 C 260 408, 520 416, 760 434 C 980 414, 1160 420, 1280 430 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 540 C 280 512, 560 520, 800 542 C 1020 518, 1180 526, 1280 536 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.4" />
      <PineTree x={70} y={676} s={1.3} />
      <PineTree x={20} y={696} s={1} />
      <Bush x={200} y={704} s={1} tone="dark" />
      <Bush x={1110} y={700} s={1.1} tone="mid" />
      <Bush x={1210} y={680} s={1} tone="light" />
      <Rock x={1222} y={708} s={1} />
      <Flower x={250} y={712} s={1} color="#fff3a8" />
      <Flower x={300} y={704} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1060} y={710} s={0.95} color="#fff" />
      <GrassTuft x={150} y={714} s={1.1} />
      <GrassTuft x={430} y={716} s={0.95} />
      <GrassTuft x={880} y={716} s={0.95} />
      <GrassTuft x={1160} y={714} s={1.15} />
    </svg>
  )
}
