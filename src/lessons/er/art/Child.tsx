import type { CSSProperties } from 'react'

interface ChildProps {
  className?: string
  style?: CSSProperties
  /** 是否带投影与高光的完整造型 */
  detailed?: boolean
  /** 衣服颜色 */
  tone?: string
  /** 表情：look 微笑，happy 眯眼张嘴笑 */
  mood?: 'look' | 'happy'
}

/** 儿童节派对上的快乐小朋友：戴条纹小尖帽、挥着小手 */
export function Child({ className, style, detailed = true, tone = '#ff8a5c', mood = 'look' }: ChildProps) {
  const happy = mood === 'happy'
  return (
    <svg className={className} style={style} viewBox="0 0 120 150" aria-hidden focusable="false">
      {detailed && <ellipse cx="60" cy="143" rx="30" ry="6" fill="#5a2a12" opacity="0.18" />}
      {/* 小腿与鞋子 */}
      <g stroke="#5b4636" strokeWidth="10" strokeLinecap="round" fill="none">
        <path d="M48 112 L 45 132" />
        <path d="M72 112 L 75 132" />
      </g>
      <ellipse cx="43" cy="137" rx="10" ry="6" fill="#7b4a22" />
      <ellipse cx="77" cy="137" rx="10" ry="6" fill="#7b4a22" />
      {/* 挥动的小手与另一条胳膊 */}
      <g stroke={tone} strokeWidth="10" strokeLinecap="round" fill="none">
        <path d="M38 66 L 20 42" />
        <path d="M82 70 L 102 80" />
      </g>
      <circle cx="19" cy="40" r="6.5" fill="#ffd9b3" />
      <circle cx="103" cy="81" r="6.5" fill="#ffd9b3" />
      {/* 上衣 */}
      <path
        d="M36 62 C 36 52, 46 46, 60 46 C 74 46, 84 52, 84 62 L 86 108 C 86 116, 76 120, 60 120 C 44 120, 34 116, 34 108 Z"
        fill={tone}
      />
      <path d="M36 62 C 46 52, 74 52, 84 62 L 84 70 C 70 62, 50 62, 36 70 Z" fill="#ffffff" opacity="0.22" />
      {/* 头 */}
      <circle cx="60" cy="32" r="25" fill="#ffd9b3" />
      {/* 头发 */}
      <path d="M35 30 C 35 14, 47 6, 60 6 C 73 6, 85 14, 85 30 C 78 20, 70 18, 60 18 C 50 18, 42 20, 35 30 Z" fill="#6b4630" />
      {/* 小尖帽 */}
      <path d="M50 10 L 60 -16 L 70 10 Z" fill="#ff6b8a" />
      <path d="M55 0 L 65 0 L 67 5 L 53 5 Z" fill="#ffe98a" />
      <circle cx="60" cy="-16" r="5" fill="#ffe98a" />
      {/* 眼睛 */}
      {happy ? (
        <g stroke="#3b2a1e" strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M46 32 Q 50 28 54 32" />
          <path d="M66 32 Q 70 28 74 32" />
        </g>
      ) : (
        <g fill="#3b2a1e">
          <circle cx="50" cy="32" r="3.2" />
          <circle cx="70" cy="32" r="3.2" />
        </g>
      )}
      {/* 腮红和嘴 */}
      <ellipse cx="42" cy="40" rx="4.5" ry="3" fill="#ff9d8a" opacity="0.6" />
      <ellipse cx="78" cy="40" rx="4.5" ry="3" fill="#ff9d8a" opacity="0.6" />
      {happy ? (
        <path d="M52 42 Q 60 50, 68 42 Q 60 46, 52 42 Z" fill="#b4513f" />
      ) : (
        <path d="M53 42 Q 60 48, 67 42" stroke="#b4513f" strokeWidth="3" strokeLinecap="round" fill="none" />
      )}
    </svg>
  )
}
