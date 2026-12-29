import { useId } from 'react'
import {
  Bush,
  Castle,
  CastleDefs,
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

/** 玩环节背景：春日草地、远丘与小树，留出右侧空地摆三朵可摘的小花 */
export function PlayBackdrop() {
  const id = useUid('duo-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <CastleDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={220} y={72} s={1} opacity={0.85} />
      <Cloud x={1040} y={64} s={1.05} opacity={0.85} />
      {/* 远处山丘、城堡与雾林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <Castle x={180} y={352} s={0.62} />
        <RoundTree x={420} y={440} s={0.85} tone="mid" />
        <RoundTree x={1150} y={438} s={0.9} tone="light" />
        <RoundTree x={1230} y={430} s={0.7} tone="mid" />
      </g>
      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      {/* 左侧松树与灌木 */}
      <PineTree x={108} y={566} s={1.3} />
      <PineTree x={28} y={592} s={1} />
      <Bush x={220} y={620} s={1.05} tone="dark" />
      {/* 林间小路 */}
      <path d="M 300 720 C 360 650, 480 606, 620 574 C 680 560, 740 548, 800 530 L 846 548 C 780 570, 720 584, 664 600 C 540 636, 436 678, 390 720 Z" fill={`url(#${id('pathEdge')})`} />
      <path d="M 326 720 C 384 662, 496 618, 630 588 C 688 574, 742 562, 794 546 L 822 556 C 768 576, 712 590, 656 606 C 536 640, 432 684, 372 720 Z" fill={`url(#${id('path')})`} />
      <Rock x={1080} y={668} s={1} />
      <Bush x={1160} y={640} s={1.05} tone="mid" />
      <Bush x={900} y={672} s={0.95} tone="light" />
      {/* 边角点缀小花，可摘的三朵由场景组件摆到空地中央 */}
      <Flower x={260} y={684} s={1.05} color="#fff3a8" />
      <Flower x={330} y={702} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1190} y={690} s={1} color="#fff" />
      <Flower x={1120} y={704} s={0.85} color="#ffe98a" />
      <GrassTuft x={220} y={712} s={1.2} />
      <GrassTuft x={430} y={714} s={1} />
      <GrassTuft x={1000} y={714} s={1.1} />
      <GrassTuft x={1240} y={708} s={1.2} />
    </svg>
  )
}
