import { useId } from 'react'
import { Bush, Cloud, Flower, GrassTuft, PineTree, Rock, RoundTree, RoundTreeDefs, SceneDefs } from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：雨后初晴的小山坡——蓝天、软云、草地，中间留给水坑和小狐狸 */
export function PlayBackdrop() {
  const id = useUid('down-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={70} s={0.95} opacity={0.8} />
      <Cloud x={1060} y={60} s={1.05} opacity={0.78} />
      <Cloud x={720} y={36} s={0.8} opacity={0.65} />
      {/* 远山与雾林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 300 C 180 258, 360 272, 520 304 C 700 262, 880 270, 1060 300 C 1150 282, 1220 288, 1280 296 L 1280 420 L 0 420 Z" fill="#b7e3c4" opacity="0.7" />
        <path d="M0 340 C 220 312, 420 318, 610 342 C 800 312, 1000 320, 1180 340 C 1230 332, 1255 334, 1280 338 L 1280 420 L 0 420 Z" fill="#8fcf86" opacity="0.82" />
        <RoundTree x={150} y={406} s={0.92} tone="light" />
        <RoundTree x={1148} y={408} s={0.9} tone="mid" />
        <RoundTree x={1056} y={416} s={0.7} tone="light" />
      </g>
      {/* 近处草地 */}
      <path d="M0 452 C 240 432, 500 440, 740 456 C 980 438, 1160 444, 1280 452 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 548 C 260 520, 540 528, 780 548 C 1000 522, 1180 530, 1280 542 L 1280 720 L 0 720 Z" fill="#69bf3f" opacity="0.4" />
      {/* 角落的树和灌木，中间留给云朵、水坑和小狐狸 */}
      <PineTree x={88} y={676} s={1.3} />
      <PineTree x={24} y={694} s={1} />
      <Bush x={200} y={702} s={1} tone="dark" />
      <Bush x={1108} y={696} s={1.1} tone="mid" />
      <Bush x={1206} y={676} s={1} tone="light" />
      <Rock x={1220} y={706} s={1} />
      <Flower x={256} y={712} s={1} color="#fff3a8" />
      <Flower x={304} y={704} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1050} y={710} s={0.95} color="#fff" />
      <GrassTuft x={156} y={714} s={1.1} />
      <GrassTuft x={420} y={716} s={0.95} />
      <GrassTuft x={860} y={716} s={0.95} />
      <GrassTuft x={1150} y={714} s={1.15} />
    </svg>
  )
}
