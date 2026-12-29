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

/** 玩环节背景：暖暖的木桌小场景——软草地、树丛和小花，中间留给浆果木碗 */
export function PlayBackdrop() {
  const id = useUid('few-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={210} y={74} s={1} opacity={0.85} />
      <Cloud x={1000} y={60} s={1.05} opacity={0.82} />
      {/* 缓坡与树丛 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 332 C 180 290, 360 298, 520 332 C 700 292, 880 298, 1060 328 C 1160 306, 1230 310, 1280 318 L 1280 430 L 0 430 Z" fill="#a8dfc2" opacity="0.72" />
        <path d="M0 368 C 200 336, 400 344, 590 368 C 780 336, 980 344, 1160 366 C 1220 358, 1250 360, 1280 364 L 1280 430 L 0 430 Z" fill="#8acb7c" opacity="0.85" />
        <RoundTree x={150} y={412} s={0.95} tone="warm" />
        <RoundTree x={1146} y={414} s={0.9} tone="light" />
        <RoundTree x={1046} y={422} s={0.7} tone="mid" />
      </g>
      {/* 草地 */}
      <path d="M0 450 C 240 430, 500 438, 740 454 C 980 436, 1160 442, 1280 450 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 538 C 260 510, 540 518, 780 540 C 1000 514, 1180 522, 1280 534 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.42" />
      {/* 角落植物，中间留给浆果和木碗 */}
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
