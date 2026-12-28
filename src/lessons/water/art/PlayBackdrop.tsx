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

/** 玩环节背景：森林边的小河滩——远山、小河、芦苇和草岸 */
export function PlayBackdrop() {
  const id = useUid('water-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={210} y={64} s={1} opacity={0.85} />
      <Cloud x={1000} y={52} s={1.05} opacity={0.82} />
      {/* 远山与雾林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 316 C 170 270, 340 282, 500 316 C 680 270, 860 276, 1040 312 C 1140 288, 1220 292, 1280 302 L 1280 420 L 0 420 Z" fill="#a8dfc2" opacity="0.72" />
        <path d="M0 352 C 200 320, 400 328, 590 352 C 780 320, 980 328, 1160 350 C 1220 342, 1250 344, 1280 348 L 1280 420 L 0 420 Z" fill="#8acb7c" opacity="0.85" />
        <RoundTree x={144} y={404} s={0.95} tone="mid" />
        <RoundTree x={1150} y={406} s={0.92} tone="light" />
        <RoundTree x={1052} y={414} s={0.72} tone="mid" />
      </g>
      {/* 小河 */}
      <path
        d="M0 376 C 200 360, 420 368, 640 380 C 860 368, 1080 362, 1280 374 L 1280 474 C 1080 462, 860 466, 640 476 C 420 466, 200 462, 0 474 Z"
        fill={`url(#${id('water')})`}
      />
      <g stroke="#e9fbff" strokeLinecap="round" fill="none" opacity="0.75">
        <path d="M120 400 C 190 394, 260 394, 330 400" strokeWidth="5" />
        <path d="M520 412 C 600 406, 690 406, 770 412" strokeWidth="6" />
        <path d="M900 398 C 970 392, 1050 392, 1120 398" strokeWidth="5" />
        <path d="M360 436 C 430 430, 510 430, 580 436" strokeWidth="5" />
        <path d="M790 440 C 860 434, 940 434, 1010 440" strokeWidth="6" />
      </g>
      <g fill="#ffffff" opacity="0.7">
        <ellipse cx="240" cy="422" rx="16" ry="4" />
        <ellipse cx="640" cy="396" rx="20" ry="5" />
        <ellipse cx="1020" cy="424" rx="18" ry="4" />
      </g>
      {/* 远岸芦苇 */}
      <g stroke="#4c9a3c" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M470 376 C 468 350, 472 332, 480 316" />
        <path d="M498 376 C 500 352, 506 340, 516 328" />
        <path d="M846 374 C 844 350, 848 334, 856 318" />
        <path d="M874 374 C 876 354, 882 342, 892 332" />
      </g>
      <g fill="#8a5a2c">
        <ellipse cx="481" cy="310" rx="6" ry="16" transform="rotate(6 481 310)" />
        <ellipse cx="517" cy="322" rx="6" ry="15" transform="rotate(12 517 322)" />
        <ellipse cx="857" cy="312" rx="6" ry="16" transform="rotate(6 857 312)" />
        <ellipse cx="893" cy="326" rx="6" ry="15" transform="rotate(12 893 326)" />
      </g>
      {/* 近处草岸 */}
      <path d="M0 452 C 240 432, 500 440, 740 456 C 980 438, 1160 444, 1280 452 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 540 C 260 512, 540 520, 780 542 C 1000 516, 1180 524, 1280 536 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.42" />
      {/* 角落的树和灌木，中间留给乌鸦和瓶子 */}
      <PineTree x={92} y={676} s={1.35} />
      <PineTree x={26} y={694} s={1} />
      <Bush x={196} y={702} s={1} tone="dark" />
      <Bush x={1106} y={696} s={1.1} tone="mid" />
      <Bush x={1206} y={676} s={1} tone="light" />
      <Rock x={1218} y={706} s={1} />
      <Flower x={252} y={712} s={1} color="#fff3a8" />
      <Flower x={300} y={704} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1050} y={710} s={0.95} color="#fff" />
      <GrassTuft x={156} y={714} s={1.1} />
      <GrassTuft x={420} y={716} s={0.95} />
      <GrassTuft x={860} y={716} s={0.95} />
      <GrassTuft x={1150} y={714} s={1.15} />
    </svg>
  )
}