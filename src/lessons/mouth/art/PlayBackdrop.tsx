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

/** 玩环节背景：暖洋洋的草地小坡，远处树影，中间留给小河马和果子 */
export function PlayBackdrop() {
  const id = useUid('mouth-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={70} s={0.95} opacity={0.85} />
      <Cloud x={980} y={56} s={1.05} opacity={0.8} />
      {/* 远树缓坡 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 322 C 180 284, 360 296, 540 322 C 720 286, 900 292, 1080 318 C 1180 296, 1240 300, 1280 310 L 1280 430 L 0 430 Z" fill="#a8dfc2" opacity="0.7" />
        <RoundTree x={150} y={418} s={0.9} tone="light" />
        <RoundTree x={1120} y={420} s={0.95} tone="mid" />
        <RoundTree x={1010} y={428} s={0.7} tone="warm" />
      </g>
      {/* 近草坡 */}
      <path d="M0 452 C 240 432, 500 440, 740 456 C 980 438, 1160 444, 1280 452 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 540 C 260 514, 540 522, 780 542 C 1000 516, 1180 524, 1280 536 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.4" />
      {/* 角落灌木与花草，中间留空 */}
      <Bush x={104} y={700} s={1.1} tone="dark" />
      <Bush x={210} y={706} s={0.9} tone="mid" />
      <Bush x={1160} y={700} s={1.1} tone="mid" />
      <Rock x={1230} y={706} s={0.9} />
      <Flower x={280} y={712} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={350} y={704} s={0.8} color="#fff3a8" />
      <Flower x={1080} y={710} s={0.9} color="#fff" />
      <GrassTuft x={150} y={714} s={1.1} />
      <GrassTuft x={430} y={716} s={0.95} />
      <GrassTuft x={900} y={716} s={0.95} />
      <GrassTuft x={1190} y={714} s={1.1} />
    </svg>
  )
}
