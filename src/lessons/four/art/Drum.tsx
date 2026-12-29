import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 圆鼓鼓的小红鼓：奶白鼓面、金边、红鼓身，玩/认/练环节共用；detailed 控制投影与装饰细节 */
export function Drum({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-four-drum-body-${uid}`
  const head = `ss-four-drum-head-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 140 130" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2615a" />
          <stop offset="100%" stopColor="#cf3731" />
        </linearGradient>
        <radialGradient id={head} cx="42%" cy="32%" r="82%">
          <stop offset="0%" stopColor="#fffdf4" />
          <stop offset="100%" stopColor="#ffe9c4" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="70" cy="120" rx="44" ry="6" fill="#3a2410" opacity="0.16" />}

      {/* 两根鼓槌，交叉靠在鼓后 */}
      <g stroke="#d99a55" strokeWidth="8" strokeLinecap="round" fill="none">
        <path d="M30 18 L96 76" />
        <path d="M110 18 L44 76" />
      </g>
      <circle cx="30" cy="18" r="7" fill="#f6b531" />
      <circle cx="110" cy="18" r="7" fill="#f6b531" />

      {/* 鼓身 */}
      <path d="M28 54 L28 94 Q28 114 70 114 Q112 114 112 94 L112 54 Z" fill={`url(#${body})`} />
      {/* 鼓身浅色三角飘带 */}
      <path d="M40 70 L56 70 L48 94 Z" fill="#fff3d6" opacity="0.9" />
      <path d="M70 70 L86 70 L78 94 Z" fill="#fff3d6" opacity="0.9" />
      <path d="M100 70 L112 70 L104 94 Z" fill="#fff3d6" opacity="0.9" />
      {/* 底部金边 */}
      <path d="M28 94 Q28 114 70 114 Q112 114 112 94 L112 102 Q112 110 70 110 Q28 110 28 102 Z" fill="#e89a22" />
      {/* 鼓面与上箍 */}
      <ellipse cx="70" cy="50" rx="42" ry="14" fill={`url(#${head})`} />
      <ellipse cx="70" cy="50" rx="42" ry="14" fill="none" stroke="#e89a22" strokeWidth="3" />
      <path d="M28 54 Q28 40 70 40 Q112 40 112 54 L112 60 Q112 48 70 48 Q28 48 28 60 Z" fill="#f6b531" />
      {detailed && <circle cx="70" cy="50" r="5.5" fill="#f6b531" opacity="0.85" />}
    </svg>
  )
}
