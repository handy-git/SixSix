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

/** 玩环节背景：小树林草地，矮灌木连成一排，小动物藏在灌木后面 */
export function PlayBackdrop() {
  const id = useUid('ba-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={200} y={64} s={1} opacity={0.85} />
      <Cloud x={960} y={52} s={1.05} opacity={0.82} />

      {/* 远处草坡 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 300 C 200 268, 420 282, 640 306 C 860 276, 1060 282, 1280 300 L 1280 430 L 0 430 Z" fill="#a8dfc2" opacity="0.72" />
        <path d="M0 350 C 220 322, 460 332, 700 354 C 920 328, 1120 334, 1280 350 L 1280 430 L 0 430 Z" fill="#8acb7c" opacity="0.85" />
        <RoundTree x={140} y={404} s={0.95} tone="mid" />
        <RoundTree x={1140} y={406} s={0.92} tone="light" />
        <RoundTree x={1030} y={416} s={0.7} tone="mid" />
      </g>

      {/* 草地 */}
      <path d="M0 430 C 260 408, 520 418, 760 436 C 980 418, 1160 424, 1280 434 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} opacity="0.95" />

      {/* 灌木一排，挡住小动物的身体 */}
      <Bush x={150} y={600} s={1.5} tone="dark" />
      <Bush x={380} y={616} s={1.35} tone="mid" />
      <Bush x={620} y={606} s={1.5} tone="dark" />
      <Bush x={860} y={616} s={1.35} tone="mid" />
      <Bush x={1080} y={600} s={1.5} tone="dark" />

      <PineTree x={70} y={676} s={1.2} />
      <PineTree x={1210} y={670} s={1.1} />
      <Rock x={1180} y={706} s={1} />
      <Flower x={250} y={712} s={1} color="#fff3a8" />
      <Flower x={520} y={714} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={960} y={712} s={0.95} color="#fff" />
      <GrassTuft x={150} y={714} s={1.1} />
      <GrassTuft x={430} y={716} s={0.95} />
      <GrassTuft x={760} y={716} s={0.95} />
      <GrassTuft x={1140} y={714} s={1.1} />
    </svg>
  )
}
