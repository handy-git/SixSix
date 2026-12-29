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

/** 玩环节背景：暖暖的草地小广场，天空、大树和小花，中间留给排队的小人儿 */
export function PlayBackdrop() {
  const id = useUid('person-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={70} s={1} opacity={0.85} />
      <Cloud x={980} y={56} s={1.05} opacity={0.82} />
      <circle cx="1120" cy="120" r="46" fill="#ffe57d" opacity="0.9" />
      <circle cx="1120" cy="120" r="70" fill="#fff0a8" opacity="0.3" />

      {/* 远处树影 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 200 288, 380 300, 560 330 C 740 292, 920 298, 1100 326 C 1180 306, 1230 310, 1280 318 L 1280 420 L 0 420 Z" fill="#a8dfc2" opacity="0.7" />
        <RoundTree x={150} y={416} s={0.9} tone="mid" />
        <RoundTree x={1140} y={418} s={0.92} tone="light" />
      </g>

      {/* 草地 */}
      <path d="M0 388 C 240 366, 520 374, 760 392 C 980 372, 1160 378, 1280 388 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 520 C 280 492, 560 500, 800 522 C 1020 496, 1180 504, 1280 516 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.4" />

      {/* 角落灌木和花草，中间留空给排队队伍 */}
      <Bush x={104} y={690} s={1.1} tone="dark" />
      <Bush x={1178} y={688} s={1.05} tone="mid" />
      <Flower x={220} y={706} s={1} color="#fff3a8" />
      <Flower x={286} y={698} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1024} y={704} s={0.95} color="#ffffff" />
      <Flower x={1096} y={696} s={0.85} color="#ffd6e2" />
      <GrassTuft x={156} y={712} s={1.1} />
      <GrassTuft x={380} y={714} s={0.95} />
      <GrassTuft x={880} y={714} s={0.95} />
      <GrassTuft x={1150} y={712} s={1.1} />
    </svg>
  )
}
