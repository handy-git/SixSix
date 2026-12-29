import { useId } from 'react'
import {
  Bush,
  Cloud,
  Flower,
  GrassTuft,
  Rock,
  RoundTree,
  RoundTreeDefs,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：暖暖的林间小空地——暖阳、草地和小野花，中间留给宝箱和小宝贝 */
export function PlayBackdrop() {
  const id = useUid('have-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={170} y={70} s={1} opacity={0.85} />
      <Cloud x={960} y={56} s={1.08} opacity={0.8} />
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 306 C 180 268, 360 282, 520 306 C 700 266, 880 274, 1060 304 C 1160 284, 1230 288, 1280 298 L 1280 420 L 0 420 Z" fill="#b7e2a4" opacity="0.72" />
        <path d="M0 350 C 200 320, 400 328, 600 352 C 800 322, 980 328, 1160 350 C 1220 342, 1250 344, 1280 348 L 1280 420 L 0 420 Z" fill="#8fcf7e" opacity="0.85" />
        <RoundTree x={120} y={402} s={0.95} tone="warm" />
        <RoundTree x={1160} y={404} s={0.95} tone="light" />
        <RoundTree x={1040} y={414} s={0.7} tone="mid" />
      </g>
      {/* 空地 */}
      <path d="M0 452 C 240 432, 500 440, 740 456 C 980 438, 1160 444, 1280 452 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 540 C 260 512, 540 520, 780 542 C 1000 516, 1180 524, 1280 536 L 1280 720 L 0 720 Z" fill="#74c454" opacity="0.4" />
      <Bush x={180} y={702} s={1} tone="dark" />
      <Bush x={1110} y={696} s={1.1} tone="mid" />
      <Rock x={1220} y={706} s={1} />
      <Flower x={252} y={712} s={1} color="#fff3a8" />
      <Flower x={310} y={704} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1050} y={710} s={0.95} color="#fff" />
      <GrassTuft x={156} y={714} s={1.1} />
      <GrassTuft x={430} y={716} s={0.95} />
      <GrassTuft x={860} y={716} s={0.95} />
      <GrassTuft x={1150} y={714} s={1.15} />
    </svg>
  )
}
