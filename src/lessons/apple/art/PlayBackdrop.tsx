import { useId } from 'react'
import {
  Bush,
  Castle,
  CastleDefs,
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

/** 玩环节背景：结满苹果的大树、林间空地与木栅栏 */
export function PlayBackdrop() {
  const id = useUid('play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <CastleDefs />
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <Cloud x={260} y={70} s={1} opacity={0.85} />
      <Cloud x={1020} y={60} s={1.05} opacity={0.85} />
      {/* 远处山丘、城堡与雾林 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 330 C 160 288, 320 298, 480 330 C 660 286, 840 292, 1020 326 C 1130 300, 1220 304, 1280 316 L 1280 470 L 0 470 Z" fill="#a8dfc2" opacity="0.7" />
        <path d="M0 372 C 200 336, 380 344, 560 370 C 760 336, 960 342, 1140 366 C 1210 356, 1250 358, 1280 362 L 1280 520 L 0 520 Z" fill="#8acb7c" opacity="0.85" />
      </g>
      <g filter={`url(#${id('soft')})`} opacity="0.85">
        <Castle x={210} y={352} s={0.62} />
        <RoundTree x={430} y={440} s={0.85} tone="mid" />
        <RoundTree x={1130} y={444} s={0.9} tone="light" />
        <RoundTree x={1210} y={430} s={0.7} tone="mid" />
      </g>
      {/* 草地 */}
      <path d="M0 410 C 220 378, 440 390, 660 412 C 880 382, 1100 390, 1280 406 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 500 C 240 470, 520 480, 760 502 C 980 476, 1160 484, 1280 496 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.45" />
      {/* 左侧松树与灌木 */}
      <PineTree x={112} y={566} s={1.35} />
      <PineTree x={30} y={590} s={1} />
      <Bush x={220} y={620} s={1.05} tone="dark" />
      {/* 林间小路 */}
      <path d="M 320 720 C 380 650, 500 606, 640 574 C 700 560, 760 548, 820 530 L 866 548 C 800 570, 740 584, 684 600 C 560 636, 456 678, 410 720 Z" fill={`url(#${id('pathEdge')})`} />
      <path d="M 346 720 C 404 662, 516 618, 650 588 C 708 574, 762 562, 814 546 L 842 556 C 788 576, 732 590, 676 606 C 556 640, 452 684, 392 720 Z" fill={`url(#${id('path')})`} />
      <ellipse cx="520" cy="676" rx="34" ry="9" fill="#e6c58a" opacity="0.75" />
      <ellipse cx="668" cy="616" rx="28" ry="8" fill="#e6c58a" opacity="0.7" />
      {/* 大苹果树 */}
      <g className="ss-apple-play-tree">
        <ellipse cx="716" cy="646" rx="190" ry="34" fill="#2f6a2a" opacity="0.35" />
        <path d="M 676 640 C 690 590, 686 520, 676 448 L 756 448 C 748 520, 750 590, 772 640 C 746 654, 702 654, 676 640 Z" fill={`url(#${id('trunk')})`} />
        <path d="M 700 630 C 708 560, 706 500, 700 452 M 734 630 C 730 560, 734 500, 740 452" stroke="#7a4a26" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
        <path d="M 696 470 C 660 430, 620 408, 570 392 M 744 470 C 784 430, 830 410, 884 396" stroke="#8a552c" strokeWidth="20" strokeLinecap="round" fill="none" />
        <g filter={`url(#${id('shadow')})`}>
          <circle cx="500" cy="342" r="140" fill="#3d8c3a" />
          <circle cx="940" cy="342" r="140" fill="#3d8c3a" />
          <circle cx="720" cy="252" r="192" fill="#3f8f3a" />
          <circle cx="720" cy="392" r="150" fill="#3b8938" />
          <circle cx="436" cy="302" r="40" fill="#46983d" />
          <circle cx="1004" cy="310" r="42" fill="#46983d" />
          <circle cx="588" cy="128" r="36" fill="#57ab44" />
          <circle cx="852" cy="118" r="38" fill="#57ab44" />
          <circle cx="720" cy="78" r="42" fill="#63b748" />
          <circle cx="466" cy="404" r="36" fill="#3f8f3a" />
          <circle cx="980" cy="408" r="38" fill="#3f8f3a" />
        </g>
        <g>
          <circle cx="556" cy="256" r="114" fill="#5ab246" />
          <circle cx="866" cy="244" r="118" fill="#55ab44" />
          <circle cx="720" cy="172" r="132" fill="#68bb4c" />
          <circle cx="628" cy="352" r="108" fill="#54a743" />
          <circle cx="812" cy="360" r="108" fill="#50a241" />
          <circle cx="494" cy="356" r="76" fill="#4c9c40" />
          <circle cx="950" cy="358" r="78" fill="#49983f" />
          <circle cx="720" cy="268" r="96" fill="#5eb247" />
        </g>
        <ellipse cx="640" cy="142" rx="96" ry="48" fill="#a9e264" opacity="0.62" />
        <ellipse cx="802" cy="172" rx="64" ry="34" fill="#9bda5d" opacity="0.55" />
        <ellipse cx="524" cy="248" rx="56" ry="30" fill="#96d75c" opacity="0.5" />
        <ellipse cx="902" cy="286" rx="48" ry="26" fill="#8fd358" opacity="0.45" />
        <ellipse cx="700" cy="310" rx="60" ry="30" fill="#86cf54" opacity="0.42" />
        <ellipse cx="610" cy="398" rx="52" ry="24" fill="#7cc951" opacity="0.35" />
        <g fill="#3a8938" opacity="0.5">
          <ellipse cx="588" cy="318" rx="14" ry="8" transform="rotate(-28 588 318)" />
          <ellipse cx="822" cy="288" rx="15" ry="8" transform="rotate(24 822 288)" />
          <ellipse cx="716" cy="212" rx="14" ry="8" transform="rotate(-12 716 212)" />
          <ellipse cx="486" cy="330" rx="13" ry="7" transform="rotate(32 486 330)" />
          <ellipse cx="962" cy="336" rx="13" ry="7" transform="rotate(-30 962 336)" />
          <ellipse cx="764" cy="420" rx="14" ry="8" transform="rotate(18 764 420)" />
        </g>
        <g fill="#b6e76d" opacity="0.55">
          <ellipse cx="666" cy="112" rx="13" ry="7" transform="rotate(-24 666 112)" />
          <ellipse cx="768" cy="148" rx="12" ry="6" transform="rotate(16 768 148)" />
          <ellipse cx="560" cy="216" rx="12" ry="6" transform="rotate(-16 560 216)" />
        </g>
        <path d="M 468 430 C 556 468, 884 468, 972 430 C 906 486, 780 502, 720 502 C 660 502, 534 486, 468 430 Z" fill="#2c7431" opacity="0.42" />
      </g>
      <Rock x={640} y={668} s={1.1} />
      <Rock x={820} y={664} s={0.85} />
      <Bush x={960} y={640} s={1.1} tone="mid" />
      <Bush x={1060} y={666} s={1} tone="light" />
      <g transform="translate(1136 566)">
        <path d="M-110 24 C -40 10, 50 10, 120 22" stroke="#a86a3a" strokeWidth="13" strokeLinecap="round" fill="none" />
        <path d="M-86 4 L -86 -66 C -86 -80, -66 -80, -66 -66 L -66 0 Z" fill="#c98a52" stroke="#8a552c" strokeWidth="4" />
        <path d="M-26 0 L -26 -74 C -26 -88, -6 -88, -6 -74 L -6 -2 Z" fill="#d3955c" stroke="#8a552c" strokeWidth="4" />
        <path d="M34 -4 L 34 -68 C 34 -82, 54 -82, 54 -68 L 54 2 Z" fill="#c98a52" stroke="#8a552c" strokeWidth="4" />
        <path d="M-70 -40 H -82 M -10 -44 H -22 M 50 -42 H 38" stroke="#8a552c" strokeWidth="5" strokeLinecap="round" />
      </g>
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
