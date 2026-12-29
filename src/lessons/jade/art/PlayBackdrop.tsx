import { useId } from 'react'
import { Bush, Cloud, Flower, GrassTuft, PineTree, Rock, SceneDefs } from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：林间木桌上铺着丝布，等着把小石头磨成玉石 */
export function PlayBackdrop() {
  const id = useUid('play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={240} y={72} s={1} opacity={0.85} />
      <Cloud x={1030} y={60} s={1.05} opacity={0.85} />

      {/* 柔焦远景山丘 */}
      <g filter={`url(#${id('softer')})`}>
        <path d="M0 330 C 180 286, 360 298, 540 330 C 720 286, 900 292, 1080 326 C 1170 302, 1230 306, 1280 318 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <PineTree x={104} y={560} s={1.25} />
      <PineTree x={1180} y={566} s={1.15} />
      <Bush x={230} y={620} s={1.05} tone="dark" />
      <Bush x={1060} y={624} s={1.1} tone="mid" />

      {/* 木桌台面 */}
      <path d="M0 540 C 240 520, 520 526, 760 542 C 960 528, 1140 532, 1280 544 L 1280 720 L 0 720 Z" fill={`url(#${id('trunk')})`} />
      <path d="M0 540 C 240 520, 520 526, 760 542 C 960 528, 1140 532, 1280 544" stroke="#e0a86a" strokeWidth="6" fill="none" opacity="0.6" />
      <path d="M120 610 C 360 594, 820 596, 1160 614" stroke="#7a4a26" strokeWidth="4" fill="none" opacity="0.35" />
      <path d="M180 668 C 420 654, 860 656, 1120 670" stroke="#7a4a26" strokeWidth="4" fill="none" opacity="0.3" />

      {/* 铺在桌上的丝布 */}
      <ellipse cx="640" cy="632" rx="330" ry="58" fill="#f7d9e2" opacity="0.92" />
      <ellipse cx="640" cy="624" rx="300" ry="46" fill="#fbe9ee" opacity="0.85" />
      <path d="M330 632 C 460 660, 820 660, 950 632" stroke="#e8a7b8" strokeWidth="3" fill="none" opacity="0.5" />

      <Rock x={180} y={690} s={0.8} />
      <Rock x={1110} y={692} s={0.85} />
      <Flower x={296} y={700} s={0.95} color="#fff3a8" />
      <Flower x={986} y={702} s={0.9} color="#ffd6e2" core="#ff9a3d" />
      <GrassTuft x={120} y={714} s={1.1} />
      <GrassTuft x={1180} y={714} s={1.1} />
    </svg>
  )
}
