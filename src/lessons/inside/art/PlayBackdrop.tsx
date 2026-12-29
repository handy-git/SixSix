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

/** 玩环节背景：暖暖的小房间外的草地，散落着几个空盒子和小玩具 */
export function PlayBackdrop() {
  const id = useUid('inside-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={220} y={72} s={1} opacity={0.85} />
      <Cloud x={1040} y={64} s={1.05} opacity={0.85} />
      {/* 远处山丘 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <RoundTree x={250} y={430} s={0.85} tone="mid" />
        <RoundTree x={1080} y={436} s={0.9} tone="light" />
        <PineTree x={1180} y={560} s={1.2} />
      </g>
      {/* 草地与小地毯 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <ellipse cx="640" cy="600" rx="330" ry="86" fill="#f4d9a6" opacity="0.55" />
      <ellipse cx="640" cy="600" rx="330" ry="86" fill="none" stroke="#e9bd78" strokeWidth="6" opacity="0.5" />
      {/* 角落的空盒子 */}
      <g transform="translate(150 520)">
        <rect x="0" y="20" width="74" height="52" rx="8" fill="#9ecf7a" stroke="#5f9a48" strokeWidth="3" />
        <rect x="-8" y="0" width="90" height="18" rx="7" fill="#b7df95" stroke="#5f9a48" strokeWidth="3" />
      </g>
      <g transform="translate(1050 540)">
        <rect x="0" y="18" width="66" height="46" rx="8" fill="#f2b36a" stroke="#c9822f" strokeWidth="3" />
        <rect x="-8" y="0" width="82" height="16" rx="7" fill="#ffc98a" stroke="#c9822f" strokeWidth="3" />
      </g>
      <Bush x={210} y={630} s={1.05} tone="dark" />
      <Bush x={940} y={640} s={1.1} tone="mid" />
      <Flower x={330} y={684} s={1.1} color="#fff3a8" />
      <Flower x={400} y={700} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={880} y={694} s={1.05} color="#fff" />
      <Flower x={990} y={682} s={0.9} color="#ffe98a" />
      <GrassTuft x={250} y={712} s={1.2} />
      <GrassTuft x={500} y={714} s={1} />
      <GrassTuft x={920} y={714} s={1.1} />
      <GrassTuft x={1200} y={708} s={1.2} />
    </svg>
  )
}
