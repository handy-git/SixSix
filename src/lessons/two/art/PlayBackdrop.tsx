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

/** 玩环节背景：阳光暖暖的小草坡——蓝天白云、绿树和小野花 */
export function PlayBackdrop() {
  const uid = useId().replace(/:/g, '')
  const id = (name: string) => `ss-two-play-${name}-${uid}`
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={70} s={1} opacity={0.86} />
      <Cloud x={980} y={56} s={1.04} opacity={0.82} />
      {/* 草坡 */}
      <path
        d="M0 388 C 220 356, 460 364, 640 388 C 840 360, 1060 366, 1280 386 L 1280 720 L 0 720 Z"
        fill={`url(#${id('meadow')})`}
      />
      <g filter={`url(#${id('soft')})`}>
        <RoundTree x={150} y={430} s={0.9} tone="mid" />
        <RoundTree x={1130} y={426} s={0.94} tone="light" />
        <Bush x={1020} y={452} s={0.72} tone="mid" />
        <Bush x={250} y={458} s={0.66} tone="light" />
      </g>
      {/* 野花和草丛 */}
      <Flower x={120} y={560} s={1.1} />
      <Flower x={220} y={620} s={0.9} color="#ffd3e0" core="#f2739a" />
      <Flower x={1080} y={580} s={1} color="#fff3a8" />
      <Flower x={960} y={636} s={0.86} color="#ffd3e0" core="#f2739a" />
      <GrassTuft x={330} y={600} s={1} />
      <GrassTuft x={880} y={590} s={1.1} color="#3f9335" />
      <GrassTuft x={600} y={640} s={0.9} color="#4ca33a" />
    </svg>
  )
}
