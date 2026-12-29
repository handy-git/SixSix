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

/** 玩环节背景：阳光暖暖的小草坡——树丛、小花和软软的草地 */
export function PlayBackdrop() {
  const id = useUid('small-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={230} y={70} s={1} opacity={0.85} />
      <Cloud x={980} y={56} s={1.05} opacity={0.82} />
      {/* 缓坡与树丛 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 180 288, 360 296, 520 330 C 700 290, 880 296, 1060 326 C 1160 304, 1230 308, 1280 316 L 1280 430 L 0 430 Z" fill="#a8dfc2" opacity="0.72" />
        <path d="M0 366 C 200 334, 400 342, 590 366 C 780 334, 980 342, 1160 364 C 1220 356, 1250 358, 1280 362 L 1280 430 L 0 430 Z" fill="#8acb7c" opacity="0.85" />
        <RoundTree x={150} y={410} s={0.95} tone="warm" />
        <RoundTree x={1146} y={412} s={0.9} tone="light" />
        <RoundTree x={1046} y={420} s={0.7} tone="mid" />
      </g>
      {/* 草地 */}
      <path d="M0 448 C 240 428, 500 436, 740 452 C 980 434, 1160 440, 1280 448 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 536 C 260 508, 540 516, 780 538 C 1000 512, 1180 520, 1280 532 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.42" />
      {/* 角落植物，中间留给绒球和小猫 */}
      <PineTree x={86} y={676} s={1.3} />
      <PineTree x={24} y={694} s={1} />
      <Bush x={196} y={700} s={1} tone="dark" />
      <Bush x={1106} y={694} s={1.1} tone="mid" />
      <Bush x={1206} y={674} s={1} tone="light" />
      <Rock x={1218} y={704} s={1} />
      <Flower x={252} y={710} s={1} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={300} y={702} s={0.85} color="#fff3a8" />
      <Flower x={1050} y={708} s={0.95} color="#fff" />
      <GrassTuft x={156} y={712} s={1.1} />
      <GrassTuft x={420} y={714} s={0.95} />
      <GrassTuft x={860} y={714} s={0.95} />
      <GrassTuft x={1150} y={712} s={1.15} />
    </svg>
  )
}
