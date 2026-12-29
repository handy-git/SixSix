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

/** 玩环节背景：阳光草地——中间大树、右边小池塘、左边小花，小动物就在这些地方 */
export function PlayBackdrop() {
  const id = useUid('zai-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={220} y={64} s={1} opacity={0.85} />
      <Cloud x={1000} y={52} s={1.05} opacity={0.82} />
      {/* 远山柔焦 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 320 C 170 276, 340 286, 500 320 C 680 276, 860 282, 1040 316 C 1140 292, 1220 296, 1280 306 L 1280 420 L 0 420 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 356 C 200 324, 400 332, 590 356 C 780 324, 980 332, 1160 354 C 1220 346, 1250 348, 1280 352 L 1280 420 L 0 420 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      {/* 中间大树 */}
      <RoundTree x={640} y={428} s={1.25} tone="mid" />
      {/* 右边小池塘 */}
      <ellipse cx="980" cy="600" rx="170" ry="58" fill={`url(#${id('water')})`} />
      <g stroke="#e9fbff" strokeLinecap="round" fill="none" opacity="0.75">
        <path d="M880 592 C 930 586, 980 586, 1030 592" strokeWidth="5" />
        <path d="M920 612 C 970 606, 1020 606, 1070 612" strokeWidth="6" />
      </g>
      {/* 草地 */}
      <path d="M0 440 C 240 420, 500 430, 740 446 C 980 428, 1160 434, 1280 442 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 540 C 260 514, 540 522, 780 542 C 1000 518, 1180 526, 1280 538 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.42" />
      {/* 灌木、花、草 */}
      <Bush x={120} y={690} s={1.1} tone="dark" />
      <Bush x={470} y={700} s={0.9} tone="light" />
      <Bush x={1180} y={688} s={1.05} tone="mid" />
      <Flower x={250} y={660} s={1.15} color="#fff3a8" />
      <Flower x={306} y={684} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={180} y={690} s={1} color="#fff" />
      <GrassTuft x={380} y={710} s={1.1} />
      <GrassTuft x={560} y={714} s={0.95} />
      <GrassTuft x={860} y={712} s={0.95} />
      <GrassTuft x={1120} y={710} s={1.15} />
    </svg>
  )
}
