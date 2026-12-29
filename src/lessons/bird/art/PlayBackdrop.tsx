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

/** 玩环节背景：春天的林间空地，一根从右侧伸入的粗树枝托着小鸟，树叶散开 */
export function PlayBackdrop() {
  const id = useUid('bird-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={180} y={86} s={0.95} opacity={0.85} />
      <Cloud x={980} y={70} s={1.05} opacity={0.8} />
      {/* 远处山丘与雾林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 340 C 170 296, 330 306, 490 336 C 660 292, 840 298, 1020 332 C 1130 306, 1220 310, 1280 322 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 380 C 210 342, 390 352, 570 378 C 770 344, 970 350, 1150 372 C 1215 362, 1255 364, 1280 368 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <RoundTree x={160} y={448} s={0.85} tone="light" />
        <RoundTree x={1160} y={452} s={0.9} tone="mid" />
        <RoundTree x={1230} y={438} s={0.7} tone="light" />
      </g>
      {/* 草地 */}
      <path d="M0 420 C 230 386, 450 398, 670 420 C 890 390, 1110 398, 1280 414 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 510 C 250 478, 530 488, 770 510 C 990 484, 1170 492, 1280 504 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      <PineTree x={120} y={580} s={1.3} />
      <Bush x={230} y={628} s={1.05} tone="dark" />
      {/* 横树枝：从画面右侧伸入，托住枝头的小鸟 */}
      <g filter={`url(#${id('shadow')})`}>
        <path d="M 1184 430 C 900 398, 560 396, 240 424 L 236 462 C 560 438, 900 438, 1184 462 Z" fill={`url(#${id('trunk')})`} />
        <path d="M 960 424 C 984 396, 1018 382, 1058 376 M 420 418 C 400 392, 370 378, 336 372" stroke="#8a552c" strokeWidth="18" strokeLinecap="round" fill="none" />
      </g>
      {/* 树枝上的叶片 */}
      <g fill="#5ab246">
        <ellipse cx="330" cy="398" rx="42" ry="22" transform="rotate(-22 330 398)" />
        <ellipse cx="500" cy="394" rx="38" ry="20" transform="rotate(12 500 394)" />
        <ellipse cx="700" cy="392" rx="42" ry="22" transform="rotate(-10 700 392)" />
        <ellipse cx="900" cy="398" rx="38" ry="20" transform="rotate(16 900 398)" />
        <ellipse cx="1070" cy="406" rx="42" ry="22" transform="rotate(-18 1070 406)" />
      </g>
      <g fill="#8fd358" opacity="0.8">
        <ellipse cx="410" cy="386" rx="26" ry="13" transform="rotate(20 410 386)" />
        <ellipse cx="800" cy="384" rx="26" ry="13" transform="rotate(-14 800 384)" />
        <ellipse cx="990" cy="392" rx="24" ry="12" transform="rotate(18 990 392)" />
      </g>
      <Bush x={1080} y={632} s={1.02} tone="light" />
      <Flower x={300} y={706} s={1} color="#fff6b0" />
      <Flower x={340} y={718} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1040} y={710} s={0.95} color="#fff" />
      <GrassTuft x={180} y={716} s={1.1} />
      <GrassTuft x={880} y={716} s={0.95} />
      <GrassTuft x={1160} y={716} s={1.1} />
    </svg>
  )
}
