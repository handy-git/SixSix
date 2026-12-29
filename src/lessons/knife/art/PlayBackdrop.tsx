import { useId } from 'react'
import {
  Bush,
  Cloud,
  Flower,
  GrassTuft,
  PineTree,
  RoundTree,
  RoundTreeDefs,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：阳光下的林间小木桌，铺着菜板准备分水果 */
export function PlayBackdrop() {
  const id = useUid('play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={250} y={66} s={1} opacity={0.85} />
      <Cloud x={1030} y={56} s={1.05} opacity={0.85} />
      {/* 远处山丘与柔焦树 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 320 C 180 282, 360 294, 540 320 C 720 284, 920 292, 1100 316 C 1190 296, 1240 300, 1280 308 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <RoundTree x={150} y={430} s={1.5} tone="mid" />
        <RoundTree x={1130} y={436} s={1.6} tone="light" />
        <PineTree x={60} y={452} s={1.1} />
        <PineTree x={1220} y={450} s={1.1} />
      </g>
      {/* 草地 */}
      <path d="M0 410 C 220 380, 440 390, 660 412 C 880 384, 1100 392, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 472, 520 482, 760 502 C 980 478, 1160 486, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      {/* 小木桌桌面 */}
      <g>
        <path d="M 120 548 L 1160 548 L 1120 668 L 160 668 Z" fill="#c98a52" stroke="#8a552c" strokeWidth="5" />
        <path d="M 120 548 L 1160 548 L 1148 586 L 132 586 Z" fill="#e0a365" opacity="0.85" />
        <path d="M 260 560 L 250 656 M 480 556 L 476 664 M 700 556 L 704 664 M 920 558 L 930 660" stroke="#a8652c" strokeWidth="4" opacity="0.5" />
        {/* 菜板 */}
        <rect x="380" y="500" width="470" height="120" rx="22" fill="#f0d9a8" stroke="#b98a4e" strokeWidth="5" />
        <rect x="400" y="516" width="430" height="88" rx="16" fill="#f7e6bd" opacity="0.7" />
        <circle cx="812" cy="522" r="10" fill="#b98a4e" />
      </g>
      {/* 桌边与花草 */}
      <Bush x={210} y={650} s={1.05} tone="dark" />
      <Bush x={1060} y={650} s={1.1} tone="mid" />
      <Flower x={300} y={688} s={1.1} color="#fff3a8" />
      <Flower x={980} y={690} s={1} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={620} y={700} s={0.95} color="#fff" />
      <GrassTuft x={180} y={708} s={1.2} />
      <GrassTuft x={1100} y={710} s={1.15} />
    </svg>
  )
}
