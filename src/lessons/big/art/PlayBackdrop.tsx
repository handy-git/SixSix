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

/** 玩环节背景：阳光草原——蓝天白云、绿树花丛，中间留给大象和气球 */
export function PlayBackdrop() {
  const id = useUid('big-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />

      {/* 太阳 */}
      <circle cx="1052" cy="118" r="72" fill={`url(#${id('sunGlow')})`} />
      <circle cx="1052" cy="118" r="38" fill="#ffd84d" />

      <Cloud x={180} y={72} s={1} opacity={0.86} />
      <Cloud x={720} y={52} s={1.1} opacity={0.8} />

      {/* 远山与树林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 300 C 180 262, 360 276, 520 306 C 700 266, 880 272, 1060 300 C 1160 278, 1230 282, 1280 292 L 1280 420 L 0 420 Z" fill="#a8dfc2" opacity="0.72" />
        <RoundTree x={150} y={404} s={0.95} tone="light" />
        <RoundTree x={1110} y={408} s={1} tone="mid" />
        <RoundTree x={990} y={416} s={0.72} tone="warm" />
      </g>

      {/* 草原 */}
      <path d="M0 384 C 240 364, 500 372, 760 388 C 980 370, 1160 376, 1280 384 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 540 C 260 514, 540 522, 780 544 C 1000 518, 1180 526, 1280 538 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.42" />

      {/* 角落的树和灌木，中间留给大象 */}
      <PineTree x={86} y={676} s={1.3} />
      <PineTree x={22} y={694} s={0.95} />
      <Bush x={210} y={702} s={1} tone="dark" />
      <Bush x={1096} y={696} s={1.1} tone="mid" />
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
