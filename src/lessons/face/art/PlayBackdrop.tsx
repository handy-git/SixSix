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

/** 玩环节背景：暖暖的草地上摆着小木桌，烤盘就放在桌上 */
export function PlayBackdrop() {
  const id = useUid('face-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={200} y={70} s={1} opacity={0.85} />
      <Cloud x={1060} y={62} s={1.05} opacity={0.85} />
      {/* 远处山丘 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <RoundTree x={240} y={430} s={0.85} tone="mid" />
        <RoundTree x={1090} y={436} s={0.9} tone="light" />
        <PineTree x={1180} y={560} s={1.2} />
      </g>
      {/* 草地与小木桌 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <ellipse cx="640" cy="606" rx="300" ry="72" fill="#c98a4a" opacity="0.28" />
      <rect x="452" y="560" width="376" height="26" rx="12" fill="#b9773a" stroke="#8a5424" strokeWidth="4" />
      <rect x="492" y="586" width="26" height="92" fill="#9a5f2c" />
      <rect x="762" y="586" width="26" height="92" fill="#9a5f2c" />
      {/* 空烤盘 */}
      <rect x="516" y="512" width="248" height="42" rx="12" fill="#e9d3ac" stroke="#b98a4e" strokeWidth="4" />
      <rect x="534" y="522" width="212" height="22" rx="8" fill="#f6e6c6" />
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
