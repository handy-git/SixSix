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

/** 玩环节背景：雨后天晴的草地——蓝天软云、湿润草地、小水洼和小花 */
export function PlayBackdrop() {
  const id = useUid('umbrella-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      {/* 雨后蓝天 */}
      <rect width="1280" height="720" fill="#b9e2f7" />
      <rect width="1280" height="360" fill="#9ed6f1" opacity="0.5" />
      <Cloud x={220} y={70} s={1.1} opacity={0.95} fill="#ffffff" />
      <Cloud x={880} y={56} s={1.2} opacity={0.92} fill="#f6fbff" />
      <Cloud x={600} y={120} s={0.85} opacity={0.8} fill="#eef7fc" />
      {/* 远处山丘 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 318 C 170 276, 340 288, 500 318 C 680 276, 860 282, 1040 316 C 1140 294, 1220 298, 1280 306 L 1280 420 L 0 420 Z" fill="#a9d8a4" opacity="0.72" />
        <path d="M0 354 C 200 324, 400 332, 590 354 C 780 324, 980 332, 1160 352 C 1220 346, 1250 348, 1280 350 L 1280 420 L 0 420 Z" fill="#83c778" opacity="0.85" />
        <RoundTree x={150} y={406} s={0.92} tone="light" />
        <RoundTree x={1150} y={408} s={0.9} tone="mid" />
        <RoundTree x={1050} y={416} s={0.7} tone="mid" />
      </g>
      {/* 湿润草地 */}
      <path d="M0 452 C 240 432, 500 440, 740 456 C 980 438, 1160 444, 1280 452 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 540 C 260 512, 540 520, 780 542 C 1000 516, 1180 524, 1280 536 L 1280 720 L 0 720 Z" fill="#5aa83f" opacity="0.38" />
      {/* 小水洼 */}
      <g fill="#cfeefb" opacity="0.9">
        <ellipse cx="330" cy="616" rx="60" ry="13" />
        <ellipse cx="860" cy="652" rx="74" ry="15" />
        <ellipse cx="1080" cy="600" rx="44" ry="10" />
      </g>
      <g stroke="#eafaff" strokeLinecap="round" fill="none" opacity="0.8">
        <path d="M300 616 C 324 610, 346 610, 368 616" strokeWidth="4" />
        <path d="M826 652 C 856 645, 886 645, 914 652" strokeWidth="4" />
      </g>
      {/* 边缘树木和灌木，中间留给小狐狸和小伞 */}
      <PineTree x={92} y={676} s={1.35} />
      <PineTree x={26} y={694} s={1} />
      <Bush x={196} y={702} s={1} tone="dark" />
      <Bush x={1106} y={696} s={1.1} tone="mid" />
      <Bush x={1206} y={676} s={1} tone="light" />
      <Rock x={1218} y={706} s={1} />
      <Flower x={252} y={712} s={1} color="#fff3a8" />
      <Flower x={300} y={704} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1050} y={710} s={0.95} color="#fff" />
      <Flower x={760} y={706} s={0.9} color="#ffe98a" />
      <GrassTuft x={156} y={714} s={1.1} />
      <GrassTuft x={430} y={716} s={0.95} />
      <GrassTuft x={880} y={716} s={0.95} />
      <GrassTuft x={1150} y={714} s={1.15} />
    </svg>
  )
}
