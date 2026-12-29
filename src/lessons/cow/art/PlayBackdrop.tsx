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

/** 玩环节背景：阳光暖暖的牧场——蓝天、白云、青草地和木栅栏 */
export function PlayBackdrop() {
  const id = useUid('cow-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />

      {/* 太阳 */}
      <circle cx="188" cy="118" r="52" fill="#ffd968" opacity="0.95" />
      <circle cx="188" cy="118" r="66" fill="#ffd968" opacity="0.25" />

      <Cloud x={420} y={70} s={1} opacity={0.85} />
      <Cloud x={980} y={56} s={1.05} opacity={0.82} />

      {/* 远山与树林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 320 C 170 276, 340 288, 500 320 C 680 276, 860 282, 1040 318 C 1140 294, 1220 298, 1280 308 L 1280 420 L 0 420 Z" fill="#a8dfc2" opacity="0.72" />
        <path d="M0 356 C 200 324, 400 332, 590 356 C 780 324, 980 332, 1160 354 C 1220 346, 1250 348, 1280 352 L 1280 420 L 0 420 Z" fill="#8acb7c" opacity="0.85" />
        <RoundTree x={150} y={408} s={0.95} tone="light" />
        <RoundTree x={1150} y={410} s={0.92} tone="mid" />
        <RoundTree x={1052} y={416} s={0.72} tone="light" />
      </g>

      {/* 木栅栏 */}
      <g fill="#b98a55">
        <rect x="0" y="404" width="1280" height="16" rx="6" />
        <rect x="0" y="442" width="1280" height="16" rx="6" />
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={64 + i * 148} y="386" width="18" height="76" rx="7" />
        ))}
      </g>
      <g fill="#9c6f3d" opacity="0.55">
        <rect x="0" y="416" width="1280" height="4" />
        <rect x="0" y="454" width="1280" height="4" />
      </g>

      {/* 草地 */}
      <path d="M0 470 C 240 450, 500 458, 740 474 C 980 456, 1160 462, 1280 470 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 560 C 260 532, 540 540, 780 562 C 1000 536, 1180 544, 1280 556 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.42" />

      {/* 角落植物，中间留给小牛和青草 */}
      <Bush x={96} y={696} s={1} tone="dark" />
      <Bush x={1116} y={692} s={1.1} tone="mid" />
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
