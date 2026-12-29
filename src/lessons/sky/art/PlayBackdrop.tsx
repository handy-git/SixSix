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

/** 玩环节背景：晴朗蓝天、暖太阳、飘云和开阔草地，风筝在草地上等待放飞 */
export function PlayBackdrop() {
  const id = useUid('skyplay')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      {/* 太阳与光晕 */}
      <circle cx="1060" cy="116" r="92" fill={`url(#${id('sunGlow')})`} />
      <circle cx="1060" cy="116" r="46" fill="#ffe27a" />
      <circle cx="1060" cy="116" r="36" fill="#ffd94d" />
      <Cloud x={200} y={96} s={1.05} opacity={0.92} />
      <Cloud x={620} y={64} s={0.85} opacity={0.85} />
      <Cloud x={900} y={190} s={0.7} opacity={0.8} />
      {/* 远处柔化山丘 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 180 292, 360 300, 540 332 C 720 296, 900 300, 1080 330 C 1170 312, 1230 314, 1280 322 L 1280 470 L 0 470 Z" fill="#b5e3c8" opacity="0.75" />
        <path d="M0 376 C 220 342, 400 350, 600 374 C 780 344, 980 350, 1160 370 C 1220 362, 1250 364, 1280 368 L 1280 520 L 0 520 Z" fill="#8fcf84" opacity="0.85" />
      </g>
      {/* 草地 */}
      <path d="M0 418 C 220 386, 460 396, 680 418 C 900 388, 1100 396, 1280 412 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 508 C 260 478, 540 488, 780 510 C 1000 484, 1180 492, 1280 502 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.42" />
      <PineTree x={108} y={580} s={1.25} />
      <RoundTree x={1180} y={452} s={0.9} tone="light" />
      <RoundTree x={1096} y={456} s={0.7} tone="mid" />
      <Bush x={240} y={632} s={1.05} tone="dark" />
      <Bush x={1010} y={640} s={1.1} tone="mid" />
      <Rock x={150} y={676} s={0.95} />
      <Flower x={340} y={690} s={1.1} color="#fff3a8" />
      <Flower x={430} y={704} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={880} y={696} s={1.05} color="#fff" />
      <Flower x={1010} y={684} s={0.9} color="#ffe98a" />
      <Flower x={700} y={706} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <GrassTuft x={280} y={712} s={1.2} />
      <GrassTuft x={560} y={714} s={1} />
      <GrassTuft x={940} y={714} s={1.1} />
      <GrassTuft x={1220} y={708} s={1.2} />
    </svg>
  )
}
