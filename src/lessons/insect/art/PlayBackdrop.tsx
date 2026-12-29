import { useId } from 'react'
import {
  Bush,
  Cloud,
  Flower,
  GrassTuft,
  RoundTree,
  RoundTreeDefs,
  Rock,
  SceneDefs,
} from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：春日草地——远山、树丛、小花和草叶，中间留给小虫子和叶子 */
export function PlayBackdrop() {
  const id = useUid('insect-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={70} s={1} opacity={0.85} />
      <Cloud x={980} y={58} s={1.05} opacity={0.82} />
      {/* 远山与树丛 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 300 C 170 256, 340 268, 500 300 C 680 256, 860 262, 1040 298 C 1140 274, 1220 278, 1280 288 L 1280 410 L 0 410 Z" fill="#a8dfc2" opacity="0.72" />
        <path d="M0 340 C 200 308, 400 316, 590 340 C 780 308, 980 316, 1160 338 C 1220 330, 1250 332, 1280 336 L 1280 410 L 0 410 Z" fill="#8acb7c" opacity="0.85" />
        <RoundTree x={132} y={396} s={0.95} tone="mid" />
        <RoundTree x={1148} y={398} s={0.92} tone="light" />
        <RoundTree x={1044} y={406} s={0.7} tone="mid" />
      </g>
      {/* 近处草岸 */}
      <path d="M0 430 C 240 410, 500 418, 740 434 C 980 416, 1160 422, 1280 430 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 520 C 260 492, 540 500, 780 522 C 1000 496, 1180 504, 1280 516 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.42" />
      {/* 灌木与石头，中间留给叶子和小虫子 */}
      <Bush x={86} y={686} s={1.1} tone="dark" />
      <Bush x={1120} y={680} s={1.1} tone="mid" />
      <Bush x={1216} y={662} s={1} tone="light" />
      <Rock x={1186} y={700} s={1} />
      <Flower x={210} y={706} s={1} color="#fff3a8" />
      <Flower x={268} y={698} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1010} y={704} s={0.95} color="#fff" />
      <Flower x={1080} y={694} s={0.8} color="#ffe1d6" core="#f58a70" />
      <GrassTuft x={150} y={710} s={1.1} />
      <GrassTuft x={420} y={712} s={0.95} />
      <GrassTuft x={860} y={712} s={0.95} />
      <GrassTuft x={1150} y={710} s={1.1} />
    </svg>
  )
}
