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

/** 玩环节背景：暖洋洋的草原，一条土路从起点通到远处的栅栏 */
export function PlayBackdrop() {
  const id = useUid('horse-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={70} s={1} opacity={0.85} />
      <Cloud x={980} y={58} s={1.05} opacity={0.82} />
      <Cloud x={620} y={110} s={0.8} opacity={0.7} />

      {/* 远山 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 300 C 180 258, 360 270, 520 300 C 700 260, 880 266, 1060 298 C 1160 276, 1230 280, 1280 290 L 1280 420 L 0 420 Z" fill="#a8dfc2" opacity="0.72" />
        <path d="M0 340 C 220 310, 420 318, 610 340 C 800 312, 1000 320, 1170 338 C 1230 330, 1260 332, 1280 336 L 1280 420 L 0 420 Z" fill="#8acb7c" opacity="0.85" />
        <RoundTree x={120} y={404} s={0.95} tone="light" />
        <RoundTree x={1150} y={406} s={0.92} tone="mid" />
        <RoundTree x={1040} y={414} s={0.7} tone="warm" />
      </g>

      {/* 草地 */}
      <path d="M0 400 C 260 380, 540 388, 780 404 C 1000 386, 1180 392, 1280 400 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />

      {/* 土路 */}
      <path
        d="M0 470 C 260 452, 560 460, 820 474 C 1020 460, 1180 466, 1280 472 L 1280 566 C 1080 552, 820 560, 560 548 C 320 536, 140 544, 0 556 Z"
        fill={`url(#${id('path')})`}
      />
      <path d="M0 470 C 260 452, 560 460, 820 474 C 1020 460, 1180 466, 1280 472" stroke={`url(#${id('pathEdge')})`} strokeWidth="6" fill="none" opacity="0.6" />

      {/* 终点栅栏（右侧） */}
      <g stroke="#a96f3a" strokeLinecap="round" fill="none">
        <path d="M1090 430 L 1090 560" strokeWidth="10" />
        <path d="M1160 424 L 1160 556" strokeWidth="10" />
        <path d="M1230 430 L 1230 560" strokeWidth="10" />
        <path d="M1076 466 L 1244 460" strokeWidth="9" />
        <path d="M1076 514 L 1244 508" strokeWidth="9" />
      </g>

      {/* 近处花草灌木 */}
      <Bush x={70} y={690} s={1.1} tone="dark" />
      <Bush x={300} y={702} s={0.9} tone="mid" />
      <Bush x={1000} y={700} s={1} tone="light" />
      <Flower x={220} y={706} s={1} color="#fff3a8" />
      <Flower x={380} y={700} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={680} y={710} s={0.95} color="#fff" />
      <Flower x={900} y={704} s={0.9} color="#ffd6e2" />
      <GrassTuft x={150} y={712} s={1.1} />
      <GrassTuft x={500} y={714} s={0.95} />
      <GrassTuft x={820} y={714} s={0.95} />
      <GrassTuft x={1180} y={712} s={1.1} />
    </svg>
  )
}
