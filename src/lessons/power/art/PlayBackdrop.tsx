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

/** 玩环节背景：阳光菜园，草地中间留一块松软的泥土，萝卜就长在这里 */
export function PlayBackdrop() {
  const id = useUid('power-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <RoundTreeDefs />
      <defs>
        <linearGradient id={id('soil')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a5a34" />
          <stop offset="100%" stopColor="#5f3a1e" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('sky')})`} />
      <circle cx="1060" cy="120" r="170" fill={`url(#${id('sunGlow')})`} />
      <circle cx="1060" cy="120" r="60" fill="#ffe36e" />
      <Cloud x={220} y={70} s={1} opacity={0.88} />
      <Cloud x={760} y={52} s={0.82} opacity={0.78} />
      {/* 远处树丛 */}
      <g filter={`url(#${id('soft')})`}>
        <RoundTree x={150} y={400} s={1.05} tone="mid" />
        <RoundTree x={1120} y={402} s={0.95} tone="light" />
        <RoundTree x={1010} y={418} s={0.72} tone="mid" />
        <PineTree x={60} y={410} s={1} />
      </g>
      {/* 木栅栏 */}
      <g fill="#d9a963" stroke="#b07f3e" strokeWidth="3">
        <rect x={300} y={360} width={14} height={72} rx={6} />
        <rect x={380} y={360} width={14} height={72} rx={6} />
        <rect x={460} y={360} width={14} height={72} rx={6} />
        <rect x={900} y={360} width={14} height={72} rx={6} />
        <rect x={980} y={360} width={14} height={72} rx={6} />
        <rect x={1060} y={360} width={14} height={72} rx={6} />
        <rect x={286} y={378} width={800} height={14} rx={7} />
        <rect x={286} y={404} width={800} height={14} rx={7} />
      </g>
      {/* 草地 */}
      <path d="M0 430 C 240 412, 520 420, 760 436 C 980 418, 1160 424, 1280 432 L 1280 720 L 0 720 Z" fill={`url(#${id('meadow')})`} />
      <path d="M0 540 C 260 514, 540 522, 780 544 C 1000 518, 1180 526, 1280 538 L 1280 720 L 0 720 Z" fill="#6bc040" opacity="0.42" />
      {/* 萝卜周围的松土堆 */}
      <ellipse cx={700} cy={588} rx={170} ry={52} fill={`url(#${id('soil')})`} />
      <ellipse cx={700} cy={580} rx={140} ry={38} fill="#7a4c28" opacity="0.85" />
      <g fill="#4f2f16" opacity="0.55">
        <circle cx={600} cy={588} r={5} />
        <circle cx={660} cy={600} r={4} />
        <circle cx={740} cy={590} r={5} />
        <circle cx={796} cy={596} r={4} />
        <circle cx={630} cy={572} r={4} />
      </g>
      {/* 角落树木花草，中间留给小狐狸和萝卜 */}
      <PineTree x={104} y={680} s={1.3} />
      <Bush x={196} y={700} s={1} tone="dark" />
      <Bush x={1110} y={696} s={1.05} tone="mid" />
      <Rock x={1218} y={706} s={0.8} />
      <Flower x={250} y={712} s={1} color="#fff3a8" />
      <Flower x={300} y={704} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={1050} y={710} s={0.95} color="#fff" />
      <GrassTuft x={156} y={714} s={1.1} />
      <GrassTuft x={420} y={716} s={0.95} />
      <GrassTuft x={860} y={716} s={0.95} />
      <GrassTuft x={1150} y={714} s={1.15} />
    </svg>
  )
}
