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

/** 玩环节背景：晴朗山坡下的一片草地，空出中间地面捡石子 */
export function PlayBackdrop() {
  const id = useUid('stone-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <circle cx="1060" cy="118" r="180" fill={`url(#${id('sunGlow')})`} />
      <circle cx="1060" cy="118" r="66" fill="#ffe36e" />
      <Cloud x={220} y={76} s={1} opacity={0.9} />
      <Cloud x={760} y={58} s={0.8} opacity={0.78} />
      {/* 远处平缓的小山坡 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 360 C 160 300, 320 326, 470 356 C 630 300, 820 316, 980 356 C 1110 312, 1210 314, 1280 334 L 1280 470 L 0 470 Z" fill="#b9df96" opacity="0.9" />
        <path d="M0 400 C 220 356, 420 374, 620 400 C 830 366, 1050 372, 1280 394 L 1280 480 L 0 480 Z" fill="#8fc978" opacity="0.75" />
      </g>
      {/* 草地地面 */}
      <path d="M0 430 C 260 396, 520 416, 760 432 C 960 446, 1130 430, 1280 416 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 470 C 300 438, 620 456, 900 472 C 1080 482, 1190 474, 1280 466 L 1280 720 L 0 720 Z" fill="#66b34a" opacity="0.5" />
      {/* 前景树木花草，左右留出层次 */}
      <PineTree x={116} y={700} s={1.26} />
      <RoundTree x={1190} y={704} s={1.06} tone="warm" />
      <PineTree x={1244} y={716} s={0.92} />
      <Bush x={206} y={718} s={1} tone="dark" />
      <Bush x={1118} y={716} s={1.05} tone="light" />
      <Flower x={300} y={710} s={1} color="#fff6b0" />
      <Flower x={344} y={720} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1060} y={714} s={0.95} color="#fff" />
      <GrassTuft x={166} y={718} s={1.1} />
      <GrassTuft x={860} y={718} s={0.95} />
      <GrassTuft x={1160} y={718} s={1.1} />
      <GrassTuft x={470} y={712} s={0.9} />
    </svg>
  )
}
