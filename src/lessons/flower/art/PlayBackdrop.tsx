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

/** 玩环节背景：阳光暖暖的小花园草地，远处小树与矮篱笆，留出台面放三朵可采的花 */
export function PlayBackdrop() {
  const id = useUid('flower-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={64} s={1} opacity={0.85} />
      <Cloud x={1020} y={76} s={1.05} opacity={0.85} />

      {/* 远处山丘与小树 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <RoundTree x={170} y={420} s={0.8} tone="mid" />
        <RoundTree x={1110} y={428} s={0.85} tone="light" />
        <PineTree x={1210} y={540} s={1.1} />
      </g>

      {/* 矮木篱笆 */}
      <g opacity="0.9">
        <path d="M0 452 L1280 452" stroke="#c99a5e" strokeWidth="10" strokeLinecap="round" />
        <path d="M0 486 L1280 486" stroke="#b98648" strokeWidth="9" strokeLinecap="round" />
        {[80, 220, 360, 500, 640, 780, 920, 1060, 1200].map((x) => (
          <g key={x}>
            <rect x={x - 11} y={418} width="22" height="86" rx="9" fill="#d9ab6d" stroke="#a9763c" strokeWidth="3" />
            <path d={`M${x - 11} 418 L${x} 402 L${x + 11} 418 Z`} fill="#e7bd82" stroke="#a9763c" strokeWidth="3" />
          </g>
        ))}
      </g>

      {/* 草地 */}
      <path d="M0 500 C 220 470, 440 482, 660 504 C 880 474, 1100 482, 1280 498 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />

      {/* 灌木与边角装饰花草（不落在可采目标区） */}
      <Bush x={120} y={620} s={1.05} tone="dark" />
      <Bush x={1080} y={628} s={1.1} tone="mid" />
      <Flower x={210} y={686} s={1} color="#fff3a8" />
      <Flower x={1010} y={690} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1180} y={676} s={0.9} color="#fff" />
      <GrassTuft x={280} y={712} s={1.1} />
      <GrassTuft x={560} y={714} s={1} />
      <GrassTuft x={880} y={714} s={1.1} />
      <GrassTuft x={1240} y={708} s={1.1} />
    </svg>
  )
}
