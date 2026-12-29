import { useId } from 'react'
import {
  Bush,
  Cloud,
  Flower,
  GrassTuft,
  RoundTree,
  RoundTreeDefs,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：草地上的比高矮小操场——远山、大树和花丛，中间留给两只兔子 */
export function PlayBackdrop() {
  const id = useUid('compare-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={60} s={1} opacity={0.85} />
      <Cloud x={980} y={74} s={1.08} opacity={0.8} />
      {/* 远山 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 320 C 180 276, 360 288, 520 320 C 700 276, 880 284, 1060 316 C 1160 292, 1230 296, 1280 306 L 1280 420 L 0 420 Z" fill="#a8dfc2" opacity="0.72" />
        <path d="M0 356 C 210 324, 420 332, 610 356 C 800 324, 990 332, 1170 352 C 1230 344, 1260 346, 1280 350 L 1280 420 L 0 420 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      {/* 近处草坡 */}
      <path d="M0 452 C 240 432, 500 440, 740 456 C 980 438, 1160 444, 1280 452 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 540 C 260 512, 540 520, 780 542 C 1000 516, 1180 524, 1280 536 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.4" />
      {/* 两侧树木灌木，中间留给兔子和身高尺 */}
      <RoundTree x={120} y={408} s={0.95} tone="mid" />
      <RoundTree x={1140} y={410} s={0.92} tone="light" />
      <Bush x={230} y={702} s={1} tone="dark" />
      <Bush x={1080} y={698} s={1.05} tone="mid" />
      <Flower x={300} y={712} s={1} color="#fff3a8" />
      <Flower x={980} y={710} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1030} y={716} s={0.85} color="#fff" />
      <GrassTuft x={180} y={714} s={1.1} />
      <GrassTuft x={880} y={716} s={0.95} />
      <GrassTuft x={1150} y={714} s={1.15} />
    </svg>
  )
}
