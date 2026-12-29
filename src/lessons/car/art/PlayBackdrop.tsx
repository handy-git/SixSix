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

/** 玩环节背景：院子里的小车道——蓝天、草地、矮树和一条弯弯的水泥路 */
export function PlayBackdrop() {
  const id = useUid('car-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={70} s={1} opacity={0.85} />
      <Cloud x={980} y={56} s={1.05} opacity={0.82} />

      {/* 远处草坡 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 300 C 200 268, 420 282, 640 306 C 860 276, 1060 282, 1280 300 L 1280 430 L 0 430 Z" fill="#a8dfc2" opacity="0.72" />
        <path d="M0 350 C 220 322, 460 332, 700 354 C 920 328, 1120 334, 1280 350 L 1280 430 L 0 430 Z" fill="#8acb7c" opacity="0.85" />
        <RoundTree x={150} y={404} s={0.95} tone="mid" />
        <RoundTree x={1130} y={406} s={0.92} tone="light" />
        <RoundTree x={1036} y={416} s={0.7} tone="mid" />
      </g>

      {/* 水泥路 */}
      <path
        d="M0 470 C 260 448, 520 458, 760 476 C 980 460, 1160 466, 1280 478 L 1280 720 L 0 720 Z"
        fill={`url(#${id('path')})`}
      />
      <path
        d="M0 470 C 260 448, 520 458, 760 476 C 980 460, 1160 466, 1280 478"
        fill="none"
        stroke={`url(#${id('pathEdge')})`}
        strokeWidth="6"
        opacity="0.6"
      />
      {/* 路面虚线 */}
      <g stroke="#fff3d6" strokeWidth="7" strokeLinecap="round" opacity="0.8">
        <path d="M140 560 L 220 560" />
        <path d="M420 578 L 500 578" />
        <path d="M720 584 L 800 584" />
        <path d="M1010 572 L 1090 572" />
      </g>

      {/* 草地边角与灌木，中间留给小汽车和泡泡 */}
      <path d="M0 620 C 240 596, 520 606, 760 624 C 980 602, 1160 610, 1280 620 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} opacity="0.9" />
      <PineTree x={86} y={676} s={1.3} />
      <PineTree x={24} y={694} s={1} />
      <Bush x={200} y={702} s={1} tone="dark" />
      <Bush x={1110} y={696} s={1.1} tone="mid" />
      <Bush x={1210} y={676} s={1} tone="light" />
      <Rock x={1220} y={706} s={1} />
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
