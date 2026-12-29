import { useId } from 'react'
import {
  Bush,
  Cloud,
  Flower,
  GrassTuft,
  PineTree,
  Rock,
  RoundTree,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：林中空地——蓝天、远山树影、草地与角落灌木 */
export function PlayBackdrop() {
  const id = useUid('wood-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={190} y={70} s={1} opacity={0.85} />
      <Cloud x={1020} y={56} s={1.05} opacity={0.82} />
      {/* 远处树影 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 300 C 180 262, 360 276, 520 306 C 700 266, 880 274, 1060 304 C 1160 284, 1230 290, 1280 300 L 1280 420 L 0 420 Z" fill="#a9dfa0" opacity="0.7" />
        <path d="M0 340 C 220 308, 420 318, 610 342 C 800 310, 1000 318, 1180 338 C 1230 332, 1260 334, 1280 338 L 1280 420 L 0 420 Z" fill="#8acb7c" opacity="0.85" />
        <RoundTree x={130} y={402} s={0.95} tone="mid" />
        <RoundTree x={1160} y={404} s={0.92} tone="light" />
        <RoundTree x={1056} y={414} s={0.7} tone="mid" />
      </g>
      {/* 草地 */}
      <path d="M0 430 C 240 410, 500 418, 740 434 C 980 416, 1160 422, 1280 430 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 520 C 260 494, 540 502, 780 524 C 1000 500, 1180 506, 1280 518 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.42" />
      {/* 角落树木与灌木，中间留给小树和狐狸 */}
      <PineTree x={86} y={678} s={1.3} />
      <PineTree x={24} y={696} s={1} />
      <Bush x={200} y={704} s={1} tone="dark" />
      <Bush x={1110} y={696} s={1.1} tone="mid" />
      <Bush x={1210} y={676} s={1} tone="light" />
      <Rock x={1220} y={706} s={1} />
      <Flower x={252} y={712} s={1} color="#fff3a8" />
      <Flower x={304} y={704} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1050} y={710} s={0.95} color="#fff" />
      <GrassTuft x={156} y={714} s={1.1} />
      <GrassTuft x={420} y={716} s={0.95} />
      <GrassTuft x={860} y={716} s={0.95} />
      <GrassTuft x={1150} y={714} s={1.15} />
    </svg>
  )
}
