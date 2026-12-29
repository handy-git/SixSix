import { useId } from 'react'
import {
  Bush,
  Cloud,
  Flower,
  GrassTuft,
  PineTree,
  RoundTree,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：左边是敞开大门的小屋，一条小路通向右边草地公园 */
export function PlayBackdrop() {
  const id = useUid('go-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={200} y={70} s={1} opacity={0.85} />
      <Cloud x={1020} y={60} s={1.05} opacity={0.85} />

      {/* 远处山丘 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>

      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />

      {/* 从家门口通向公园的小路 */}
      <path d="M250 560 C 380 590, 560 610, 720 600 C 880 592, 1020 570, 1180 586 L 1180 650 C 1000 632, 860 650, 700 650 C 520 650, 360 630, 230 600 Z" fill={`url(#${id('path')})`} />
      <path d="M250 560 C 380 590, 560 610, 720 600 C 880 592, 1020 570, 1180 586" stroke={`url(#${id('pathEdge')})`} strokeWidth="5" fill="none" opacity="0.7" />

      {/* 左边小屋，大门敞开 */}
      <g transform="translate(150 300)">
        <rect x="-10" y="70" width="180" height="150" rx="10" fill={`url(#${id('wall')})`} stroke="#d9b271" strokeWidth="4" />
        <path d="M-30 78 L 80 -12 L 190 78 Z" fill={`url(#${id('roof')})`} stroke="#a92f28" strokeWidth="4" />
        {/* 敞开的门 */}
        <path d="M58 220 L 58 132 C 58 116, 102 116, 102 132 L 102 220 Z" fill="#7a4a28" />
        <path d="M66 220 L 66 138 C 66 126, 94 126, 94 138 L 94 220 Z" fill="#5e351a" />
        {/* 打开的门板 */}
        <path d="M58 132 L 28 118 L 28 208 L 58 220 Z" fill="#a86a38" stroke="#7a4a28" strokeWidth="3" />
        {/* 窗 */}
        <rect x="16" y="100" width="30" height="34" rx="8" fill="#6bb6d6" stroke="#8a5a2c" strokeWidth="3" />
        <rect x="120" y="100" width="30" height="34" rx="8" fill="#6bb6d6" stroke="#8a5a2c" strokeWidth="3" />
      </g>

      {/* 右边公园树木 */}
      <g filter={`url(#${id('soft')})`} opacity="0.9">
        <RoundTree x={1020} y={430} s={0.9} tone="mid" />
        <RoundTree x={1170} y={448} s={0.8} tone="light" />
        <PineTree x={900} y={540} s={1.1} />
      </g>

      <Bush x={300} y={630} s={1.05} tone="dark" />
      <Bush x={1180} y={640} s={1.1} tone="mid" />
      <Flower x={360} y={684} s={1.1} color="#fff3a8" />
      <Flower x={430} y={700} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={880} y={694} s={1.05} color="#fff" />
      <Flower x={990} y={682} s={0.9} color="#ffe98a" />
      <GrassTuft x={260} y={712} s={1.2} />
      <GrassTuft x={520} y={714} s={1} />
      <GrassTuft x={820} y={714} s={1.1} />
      <GrassTuft x={1210} y={708} s={1.2} />
    </svg>
  )
}
