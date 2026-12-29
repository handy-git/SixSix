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

/** 玩环节背景：开满小花的院子草地——蓝天、圆树、花丛和草岸 */
export function PlayBackdrop() {
  const id = useUid('girl-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={60} s={1} opacity={0.85} />
      <Cloud x={1010} y={54} s={1.05} opacity={0.82} />
      {/* 远树与灌木丛 */}
      <g filter={`url(#${id('soft')})`}>
        <RoundTree x={150} y={408} s={0.95} tone="mid" />
        <RoundTree x={1130} y={408} s={0.92} tone="light" />
        <RoundTree x={1030} y={416} s={0.72} tone="warm" />
      </g>
      {/* 近处草地 */}
      <path d="M0 452 C 240 432, 500 440, 740 456 C 980 438, 1160 444, 1280 452 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 548 C 260 518, 540 526, 780 546 C 1000 520, 1180 528, 1280 540 L 1280 720 L 0 720 Z" fill="#ffd9e6" opacity="0.34" />
      {/* 角落灌木与花丛，中间留给小女孩和道具花 */}
      <Bush x={96} y={700} s={1} tone="dark" />
      <Bush x={1120} y={696} s={1.1} tone="mid" />
      <Bush x={1210} y={676} s={1} tone="light" />
      <Flower x={252} y={712} s={1} color="#fff3a8" />
      <Flower x={300} y={704} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1050} y={710} s={0.95} color="#ffffff" />
      <Flower x={1170} y={700} s={0.9} color="#cfeaff" core="#ffb52e" />
      <GrassTuft x={156} y={714} s={1.1} />
      <GrassTuft x={420} y={716} s={0.95} />
      <GrassTuft x={860} y={716} s={0.95} />
      <GrassTuft x={1150} y={714} s={1.15} />
    </svg>
  )
}
