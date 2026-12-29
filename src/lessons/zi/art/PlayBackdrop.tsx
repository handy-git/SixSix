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

/** 玩环节背景：向阳的小菜园、泥土畦和远处草地树林 */
export function PlayBackdrop() {
  const id = useUid('play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      {/* 小太阳 */}
      <g>
        <circle cx="1080" cy="120" r="52" fill="#ffe88a" opacity="0.95" />
        <circle cx="1080" cy="120" r="38" fill="#ffd95e" />
        <g stroke="#ffd95e" strokeWidth="6" strokeLinecap="round" opacity="0.8">
          <path d="M1080 48 V 24" />
          <path d="M1080 192 V 168" />
          <path d="M1008 120 H 984" />
          <path d="M1176 120 H 1152" />
          <path d="M1028 68 L1010 50" />
          <path d="M1132 172 L1150 190" />
          <path d="M1132 68 L1150 50" />
          <path d="M1028 172 L1010 190" />
        </g>
      </g>
      <Cloud x={220} y={80} s={1} opacity={0.85} />
      <Cloud x={560} y={60} s={0.9} opacity={0.8} />
      {/* 远处山丘与树林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <RoundTree x={180} y={430} s={0.9} tone="mid" />
        <RoundTree x={1130} y={430} s={0.95} tone="light" />
        <RoundTree x={1220} y={420} s={0.7} tone="mid" />
      </g>
      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.4" />
      {/* 泥土畦：三粒种子埋在这条翻松的土里 */}
      <g className="ss-zi-play-soilbed">
        <path d="M220 560 C 400 536, 880 536, 1060 560 C 1090 596, 1086 660, 1050 690 C 820 712, 460 712, 236 690 C 204 660, 198 596, 220 560 Z" fill="#8a5a2e" />
        <path d="M240 576 C 420 556, 860 556, 1040 576 C 1058 606, 1054 652, 1028 674 C 800 694, 480 694, 258 674 C 234 652, 232 606, 240 576 Z" fill="#9d6a37" />
        <g stroke="#7c4e24" strokeWidth="5" strokeLinecap="round" opacity="0.55">
          <path d="M300 616 C 380 604, 470 604, 540 616" />
          <path d="M620 606 C 700 596, 800 596, 870 608" />
          <path d="M360 656 C 460 646, 620 646, 720 656" />
          <path d="M800 650 C 860 644, 930 646, 980 656" />
        </g>
      </g>
      <PineTree x={80} y={566} s={1.2} />
      <Bush x={150} y={640} s={1} tone="dark" />
      <Rock x={1140} y={660} s={0.9} />
      <Bush x={1080} y={640} s={1} tone="mid" />
      <Flower x={180} y={686} s={1.05} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1160} y={690} s={0.95} color="#fff3a8" />
      <Flower x={90} y={700} s={0.9} color="#fff" />
      <GrassTuft x={240} y={712} s={1.1} />
      <GrassTuft x={1000} y={714} s={1.1} />
      <GrassTuft x={1240} y={708} s={1.2} />
    </svg>
  )
}
