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

/** 玩环节背景：山脚下的一片片稻田——远山、田埂、小苗和草丛 */
export function PlayBackdrop() {
  const id = useUid('field-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={60} s={1} opacity={0.85} />
      <Cloud x={980} y={50} s={1.05} opacity={0.82} />
      {/* 远山 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 310 C 170 266, 340 278, 500 310 C 680 266, 860 272, 1040 308 C 1140 284, 1220 288, 1280 298 L 1280 420 L 0 420 Z" fill="#a8dfc2" opacity="0.72" />
        <path d="M0 350 C 200 318, 400 326, 590 350 C 780 318, 980 326, 1160 348 C 1220 340, 1250 342, 1280 346 L 1280 420 L 0 420 Z" fill="#8acb7c" opacity="0.85" />
        <RoundTree x={140} y={402} s={0.95} tone="mid" />
        <RoundTree x={1150} y={404} s={0.92} tone="light" />
        <RoundTree x={1052} y={412} s={0.72} tone="mid" />
      </g>
      {/* 稻田地面 */}
      <path d="M0 420 C 240 402, 520 410, 760 426 C 980 408, 1160 414, 1280 422 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      {/* 田埂横条 */}
      <g stroke="#8a6a3c" strokeLinecap="round" fill="none" opacity="0.8">
        <path d="M60 470 C 300 454, 620 462, 1220 478" strokeWidth="10" />
        <path d="M40 540 C 320 522, 680 530, 1240 548" strokeWidth="11" />
        <path d="M60 616 C 340 598, 700 606, 1220 624" strokeWidth="12" />
      </g>
      {/* 成排小苗 */}
      <g fill="#3f9335">
        {[150, 320, 490, 660, 830, 1000, 1170].map((x) => (
          <g key={x}>
            <path d={`M${x} 452 C ${x - 3} 442, ${x - 9} 438, ${x - 14} 436 C ${x - 8} 442, ${x - 3} 448, ${x} 454 Z`} />
            <path d={`M${x} 452 C ${x + 3} 442, ${x + 9} 438, ${x + 14} 436 C ${x + 8} 442, ${x + 3} 448, ${x} 454 Z`} />
          </g>
        ))}
      </g>
      <g fill="#4fad42">
        {[230, 400, 570, 740, 910, 1080].map((x) => (
          <g key={x}>
            <path d={`M${x} 522 C ${x - 3} 512, ${x - 9} 508, ${x - 14} 506 C ${x - 8} 512, ${x - 3} 518, ${x} 524 Z`} />
            <path d={`M${x} 522 C ${x + 3} 512, ${x + 9} 508, ${x + 14} 506 C ${x + 8} 512, ${x + 3} 518, ${x} 524 Z`} />
          </g>
        ))}
      </g>
      {/* 角落的树和草丛，中间留给青蛙和虫子 */}
      <Bush x={196} y={700} s={1} tone="dark" />
      <Bush x={1106} y={694} s={1.1} tone="mid" />
      <Bush x={1206} y={674} s={1} tone="light" />
      <Flower x={252} y={712} s={1} color="#fff3a8" />
      <Flower x={1050} y={710} s={0.95} color="#ffd6e2" core="#ff9a3d" />
      <GrassTuft x={156} y={714} s={1.1} />
      <GrassTuft x={420} y={716} s={0.95} />
      <GrassTuft x={860} y={716} s={0.95} />
      <GrassTuft x={1150} y={714} s={1.15} />
    </svg>
  )
}
