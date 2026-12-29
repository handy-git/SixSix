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

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：暖融融的小院草地，三件小事就在院子里一件一件做完 */
export function PlayBackdrop() {
  const id = useUid('le-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={190} y={70} s={0.9} opacity={0.85} />
      <Cloud x={960} y={56} s={1.05} opacity={0.8} />
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 170 288, 340 300, 500 330 C 680 290, 860 296, 1040 326 C 1140 304, 1220 308, 1280 318 L 1280 430 L 0 430 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 366 C 200 332, 400 342, 590 366 C 780 332, 980 340, 1160 362 C 1220 354, 1250 356, 1280 360 L 1280 430 L 0 430 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <RoundTree x={150} y={690} s={1.1} tone="warm" />
      <RoundTree x={1150} y={700} s={1.15} tone="mid" />
      <Bush x={260} y={712} s={1} tone="dark" />
      <Bush x={1030} y={710} s={1.02} tone="light" />
      {/* 草地 */}
      <path d="M0 430 C 240 400, 520 416, 760 410 C 980 406, 1160 416, 1280 428 L 1280 720 L 0 720 Z" fill="#8fc96f" />
      <path d="M0 520 C 260 492, 560 508, 820 500 C 1020 496, 1180 506, 1280 516 L 1280 720 L 0 720 Z" fill="#73b85a" opacity="0.85" />
      <Flower x={330} y={706} s={1} color="#fff6b0" />
      <Flower x={960} y={710} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={700} y={716} s={0.85} color="#fff" />
      <GrassTuft x={120} y={716} s={1.1} />
      <GrassTuft x={560} y={716} s={0.95} />
      <GrassTuft x={1180} y={716} s={1.1} />
    </svg>
  )
}
