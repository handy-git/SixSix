import { useId } from 'react'
import {
  Bush,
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

/** 玩环节背景：林间空地，一根横着的粗树枝托着一只只小鸟 */
export function PlayBackdrop() {
  const id = useUid('zhi-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={220} y={80} s={1} opacity={0.85} />
      <Cloud x={1000} y={64} s={1.05} opacity={0.85} />
      {/* 远处山丘与雾林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <RoundTree x={180} y={440} s={0.85} tone="mid" />
        <RoundTree x={1120} y={444} s={0.9} tone="light" />
        <RoundTree x={1210} y={430} s={0.7} tone="mid" />
      </g>
      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      <PineTree x={108} y={566} s={1.35} />
      <Bush x={220} y={620} s={1.05} tone="dark" />
      {/* 横树枝：从画面左侧伸入，托住三只小鸟 */}
      <g filter={`url(#${id('shadow')})`}>
        <path d="M 96 452 C 360 416, 760 414, 1180 436 L 1180 472 C 760 452, 360 456, 96 484 Z" fill={`url(#${id('trunk')})`} />
        <path d="M 300 446 C 280 416, 252 400, 216 392 M 900 436 C 926 408, 960 396, 1000 392" stroke="#8a552c" strokeWidth="18" strokeLinecap="round" fill="none" />
      </g>
      {/* 树枝上的叶片 */}
      <g fill="#5ab246">
        <ellipse cx="260" cy="404" rx="42" ry="22" transform="rotate(-24 260 404)" />
        <ellipse cx="420" cy="400" rx="38" ry="20" transform="rotate(12 420 400)" />
        <ellipse cx="620" cy="396" rx="42" ry="22" transform="rotate(-10 620 396)" />
        <ellipse cx="820" cy="400" rx="38" ry="20" transform="rotate(16 820 400)" />
        <ellipse cx="1010" cy="410" rx="42" ry="22" transform="rotate(-18 1010 410)" />
      </g>
      <g fill="#8fd358" opacity="0.8">
        <ellipse cx="330" cy="392" rx="26" ry="13" transform="rotate(20 330 392)" />
        <ellipse cx="720" cy="388" rx="26" ry="13" transform="rotate(-14 720 388)" />
        <ellipse cx="930" cy="396" rx="24" ry="12" transform="rotate(18 930 396)" />
      </g>
      <Rock x={640} y={668} s={1.1} />
      <Rock x={820} y={664} s={0.85} />
      <Bush x={960} y={640} s={1.1} tone="mid" />
      <Bush x={1060} y={666} s={1} tone="light" />
      <Flower x={300} y={684} s={1.1} color="#fff3a8" />
      <Flower x={366} y={700} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={900} y={694} s={1.05} color="#fff" />
      <Flower x={1010} y={682} s={0.9} color="#ffe98a" />
      <Flower x={600} y={700} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <GrassTuft x={250} y={712} s={1.2} />
      <GrassTuft x={460} y={714} s={1} />
      <GrassTuft x={940} y={714} s={1.1} />
      <GrassTuft x={1220} y={708} s={1.2} />
    </svg>
  )
}
