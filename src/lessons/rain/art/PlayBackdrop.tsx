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

/** 玩环节背景：阴雨天的小草地——灰蓝天空、厚云、湿润草地和小水洼 */
export function PlayBackdrop() {
  const id = useUid('rain-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      {/* 阴天灰蓝天空 */}
      <rect width="1280" height="720" fill="#bcd6e4" />
      <rect width="1280" height="360" fill="#a9c9da" opacity="0.55" />
      <Cloud x={260} y={70} s={1.15} opacity={0.95} fill="#f4f8fa" />
      <Cloud x={920} y={52} s={1.25} opacity={0.92} fill="#eef3f6" />
      <Cloud x={620} y={110} s={0.9} opacity={0.8} fill="#e6eef2" />
      {/* 远山与雾林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 316 C 170 272, 340 284, 500 316 C 680 272, 860 278, 1040 312 C 1140 290, 1220 294, 1280 302 L 1280 420 L 0 420 Z" fill="#a3cbb8" opacity="0.7" />
        <path d="M0 352 C 200 322, 400 330, 590 352 C 780 322, 980 330, 1160 350 C 1220 344, 1250 346, 1280 348 L 1280 420 L 0 420 Z" fill="#83bd7c" opacity="0.82" />
        <RoundTree x={144} y={404} s={0.95} tone="mid" />
        <RoundTree x={1150} y={406} s={0.92} tone="light" />
        <RoundTree x={1052} y={414} s={0.72} tone="mid" />
      </g>
      {/* 湿润草地 */}
      <path d="M0 452 C 240 432, 500 440, 740 456 C 980 438, 1160 444, 1280 452 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 540 C 260 512, 540 520, 780 542 C 1000 516, 1180 524, 1280 536 L 1280 720 L 0 720 Z" fill="#5aa83f" opacity="0.4" />
      {/* 小水洼 */}
      <g fill="#bfe9f7" opacity="0.9">
        <ellipse cx="300" cy="612" rx="64" ry="14" />
        <ellipse cx="820" cy="648" rx="78" ry="16" />
        <ellipse cx="1080" cy="596" rx="46" ry="11" />
      </g>
      <g stroke="#eafaff" strokeLinecap="round" fill="none" opacity="0.8">
        <path d="M268 612 C 292 606, 316 606, 338 612" strokeWidth="4" />
        <path d="M780 648 C 812 641, 844 641, 872 648" strokeWidth="4" />
      </g>
      {/* 角落的树和灌木，中间留给小狐狸和小伞 */}
      <PineTree x={92} y={676} s={1.35} />
      <PineTree x={26} y={694} s={1} />
      <Bush x={196} y={702} s={1} tone="dark" />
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
