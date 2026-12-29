import { useId } from 'react'
import { Bush, Cloud, Flower, GrassTuft, PineTree, RoundTree, RoundTreeDefs, SceneDefs } from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：夏日瓜田——暖晴天空、远山田垄和爬满叶子的瓜藤 */
export function PlayBackdrop() {
  const id = useUid('melon-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe9b0" />
          <stop offset="50%" stopColor="#fff1d0" />
          <stop offset="100%" stopColor="#dff0c8" />
        </linearGradient>
        <linearGradient id={id('field')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ecf5e" />
          <stop offset="100%" stopColor="#57a83e" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={80} s={0.9} opacity={0.85} fill="#fff6ea" />
      <Cloud x={860} y={56} s={1.05} opacity={0.8} fill="#fff6ea" />
      <circle cx={1080} cy={150} r={90} fill="#fff0b8" opacity={0.55} />

      {/* 远山与田垄 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 180 284, 360 296, 540 330 C 720 286, 900 292, 1080 326 C 1180 300, 1240 304, 1280 312 L 1280 430 L 0 430 Z" fill="#b7dd9a" opacity={0.78} />
        <path d="M0 370 C 220 338, 420 346, 620 370 C 820 338, 1020 346, 1180 368 C 1230 360, 1260 362, 1280 366 L 1280 430 L 0 430 Z" fill="#93cc78" opacity={0.86} />
      </g>

      {/* 瓜田地面 */}
      <path d="M-60 720 C 160 560, 360 500, 640 492 C 920 500, 1120 560, 1340 720 Z" fill={`url(#${id('field')})`} />
      <path d="M-60 720 C 180 610, 380 560, 640 552 C 900 560, 1100 610, 1340 720 Z" fill="#4c9a38" opacity={0.4} />

      {/* 田垄泥土 */}
      <g fill="#8a5a2c" opacity={0.5}>
        <path d="M120 560 C 260 536, 420 528, 560 536 L 556 556 C 420 548, 260 556, 124 578 Z" />
        <path d="M720 536 C 860 528, 1020 536, 1160 560 L 1156 578 C 1020 556, 860 548, 724 556 Z" />
      </g>

      {/* 瓜藤与叶片 */}
      <g fill="none" stroke="#3f8f34" strokeWidth="7" strokeLinecap="round">
        <path d="M180 520 C 300 500, 420 512, 520 500" />
        <path d="M760 500 C 860 512, 980 500, 1100 520" />
      </g>
      <g fill="#6fc24f" stroke="#3f9335" strokeWidth="3" strokeLinejoin="round">
        <path d="M260 506 C 250 486, 266 470, 284 474 C 288 492, 280 502, 260 506 Z" />
        <path d="M420 506 C 430 486, 414 470, 396 474 C 392 492, 400 502, 420 506 Z" />
        <path d="M840 506 C 830 486, 846 470, 864 474 C 868 492, 860 502, 840 506 Z" />
        <path d="M1000 506 C 1010 486, 994 470, 976 474 C 972 492, 980 502, 1000 506 Z" />
      </g>

      <PineTree x={96} y={690} s={1.2} />
      <RoundTree x={1190} y={700} s={1.0} tone="warm" />
      <Bush x={210} y={710} s={1} tone="dark" />
      <Bush x={1110} y={708} s={1.02} tone="light" />
      <Flower x={268} y={704} s={1} color="#fff6b0" />
      <Flower x={306} y={716} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1052} y={708} s={0.95} color="#fff" />
      <GrassTuft x={166} y={714} s={1.1} />
      <GrassTuft x={620} y={716} s={0.95} />
      <GrassTuft x={1160} y={714} s={1.1} />
    </svg>
  )
}
