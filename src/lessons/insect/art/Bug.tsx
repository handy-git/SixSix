import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

export type BugVariant = 'ladybug' | 'ant' | 'caterpillar'

interface BugArtProps extends LessonArtProps {
  variant?: BugVariant
}

/** 小虫子插画：地图预览、认字卡、玩和练环节共用；detailed 控制笑脸与细节 */
export function Bug({ className, style, detailed = true, variant = 'ladybug' }: BugArtProps) {
  const uid = useId().replace(/:/g, '')
  const shell = `ss-insect-shell-${uid}`
  const belly = `ss-insect-belly-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      <defs>
        <radialGradient id={shell} cx="38%" cy="32%" r="80%">
          <stop offset="0%" stopColor="#ff9a76" />
          <stop offset="55%" stopColor="#ef5b48" />
          <stop offset="100%" stopColor="#cf3a2c" />
        </radialGradient>
        <radialGradient id={belly} cx="42%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fff2d9" />
          <stop offset="100%" stopColor="#ffd9a6" />
        </radialGradient>
      </defs>
      {variant === 'ladybug' && <Ladybug detailed={detailed} shellId={shell} />}
      {variant === 'ant' && <Ant detailed={detailed} bellyId={belly} />}
      {variant === 'caterpillar' && <Caterpillar detailed={detailed} bellyId={belly} />}
    </svg>
  )
}

function Ladybug({ detailed, shellId }: { detailed: boolean; shellId: string }) {
  return (
    <g>
      {/* 六条腿 */}
      <g stroke="#5a3620" strokeWidth="6" strokeLinecap="round">
        <path d="M50 88 L32 104" />
        <path d="M50 104 L34 120" />
        <path d="M110 88 L128 104" />
        <path d="M110 104 L126 120" />
      </g>
      {/* 触角 */}
      <g stroke="#5a3620" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M68 36 Q60 18 52 12" />
        <path d="M92 36 Q100 18 108 12" />
      </g>
      {/* 身体 */}
      <ellipse cx="80" cy="92" rx="40" ry="42" fill={`url(#${shellId})`} />
      {/* 中缝 */}
      <path d="M80 52 L80 132" stroke="#5a3620" strokeWidth="4" strokeLinecap="round" />
      {/* 斑点 */}
      <circle cx="62" cy="76" r="7" fill="#5a3620" />
      <circle cx="60" cy="108" r="6" fill="#5a3620" />
      <circle cx="98" cy="76" r="7" fill="#5a3620" />
      <circle cx="100" cy="108" r="6" fill="#5a3620" />
      {/* 头 */}
      <circle cx="80" cy="42" r="18" fill="#5a3620" />
      {detailed && (
        <>
          <circle cx="72" cy="40" r="4.5" fill="#fff" />
          <circle cx="88" cy="40" r="4.5" fill="#fff" />
          <circle cx="73" cy="41" r="1.6" fill="#24130b" />
          <circle cx="89" cy="41" r="1.6" fill="#24130b" />
          <path d="M73 50 Q80 55 87 50" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
    </g>
  )
}

function Ant({ detailed, bellyId }: { detailed: boolean; bellyId: string }) {
  return (
    <g>
      {/* 六条腿 */}
      <g stroke="#4a2c16" strokeWidth="6" strokeLinecap="round">
        <path d="M58 84 L40 100" />
        <path d="M58 100 L42 116" />
        <path d="M102 84 L120 100" />
        <path d="M102 100 L118 116" />
      </g>
      {/* 触角 */}
      <g stroke="#4a2c16" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M62 34 Q52 16 44 10" />
        <path d="M68 32 Q66 14 62 6" />
      </g>
      {/* 腹部 */}
      <ellipse cx="104" cy="96" rx="30" ry="26" fill={`url(#${bellyId})`} />
      {/* 胸部 */}
      <ellipse cx="68" cy="92" rx="22" ry="20" fill="#4a2c16" />
      {/* 头 */}
      <circle cx="56" cy="46" r="18" fill="#4a2c16" />
      {detailed && (
        <>
          <circle cx="50" cy="44" r="4.5" fill="#fff" />
          <circle cx="62" cy="44" r="4.5" fill="#fff" />
          <circle cx="51" cy="45" r="1.6" fill="#24130b" />
          <circle cx="63" cy="45" r="1.6" fill="#24130b" />
          <path d="M50 54 Q56 58 62 54" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
    </g>
  )
}

function Caterpillar({ detailed, bellyId }: { detailed: boolean; bellyId: string }) {
  return (
    <g>
      {/* 触角 */}
      <g stroke="#3f8f34" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M64 34 Q56 16 48 10" />
        <path d="M76 34 Q84 16 92 10" />
      </g>
      {/* 身体分段，从后往前 */}
      <circle cx="106" cy="100" r="18" fill="#8fd35f" />
      <circle cx="84" cy="100" r="20" fill="#a5e06e" />
      <circle cx="60" cy="96" r="22" fill={`url(#${bellyId})`} />
      <circle cx="60" cy="60" r="20" fill="#a5e06e" />
      {detailed && (
        <>
          <circle cx="54" cy="58" r="4.5" fill="#fff" />
          <circle cx="68" cy="58" r="4.5" fill="#fff" />
          <circle cx="55" cy="59" r="1.6" fill="#24130b" />
          <circle cx="69" cy="59" r="1.6" fill="#24130b" />
          <path d="M54 68 Q61 72 68 68" fill="none" stroke="#3f8f34" strokeWidth="3" strokeLinecap="round" />
          <circle cx="106" cy="96" r="3" fill="#3f8f34" />
          <circle cx="84" cy="96" r="3" fill="#3f8f34" />
        </>
      )}
    </g>
  )
}
