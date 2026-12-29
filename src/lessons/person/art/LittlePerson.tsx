import type { CSSProperties } from 'react'

interface LittlePersonProps {
  className?: string
  style?: CSSProperties
  /** 衣服颜色 */
  tone?: string
  /** side：手臂平伸拉手；up：举起小手打招呼 */
  armPose?: 'side' | 'up'
  /** 表情：look 微笑，happy 眯眼张嘴笑 */
  mood?: 'look' | 'happy'
}

/** 一个圆头圆身的可爱小人儿：头、上衣、两条胳膊和两条小腿 */
export function LittlePerson({
  className,
  style,
  tone = '#ff8a5c',
  armPose = 'side',
  mood = 'look',
}: LittlePersonProps) {
  const happy = mood === 'happy'
  const armUp = armPose === 'up'
  return (
    <svg className={className} style={style} viewBox="0 0 120 150" aria-hidden focusable="false">
      {/* 腿 */}
      <g stroke="#5b4636" strokeWidth="10" strokeLinecap="round" fill="none">
        <path d="M48 112 L 44 138" />
        <path d="M72 112 L 76 138" />
      </g>
      {/* 胳膊 */}
      {armUp ? (
        <g stroke={tone} strokeWidth="10" strokeLinecap="round" fill="none">
          <path d="M38 66 L 18 44" />
          <path d="M82 66 L 102 44" />
        </g>
      ) : (
        <g stroke={tone} strokeWidth="10" strokeLinecap="round" fill="none">
          <path d="M38 70 L 16 80" />
          <path d="M82 70 L 104 80" />
        </g>
      )}
      {/* 上衣 */}
      <path
        d="M36 62 C 36 52, 46 46, 60 46 C 74 46, 84 52, 84 62 L 86 108 C 86 116, 76 120, 60 120 C 44 120, 34 116, 34 108 Z"
        fill={tone}
      />
      <path d="M36 62 C 46 52, 74 52, 84 62 L 84 70 C 70 62, 50 62, 36 70 Z" fill="#ffffff" opacity="0.22" />
      {/* 头 */}
      <circle cx="60" cy="30" r="25" fill="#ffd9b3" />
      {/* 头发 */}
      <path d="M35 28 C 35 10, 48 2, 60 2 C 72 2, 85 10, 85 28 C 78 18, 70 16, 60 16 C 50 16, 42 18, 35 28 Z" fill="#6b4630" />
      {/* 眼睛 */}
      {happy ? (
        <g stroke="#3b2a1e" strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M46 30 Q 50 26 54 30" />
          <path d="M66 30 Q 70 26 74 30" />
        </g>
      ) : (
        <g fill="#3b2a1e">
          <circle cx="50" cy="30" r="3.2" />
          <circle cx="70" cy="30" r="3.2" />
        </g>
      )}
      {/* 腮红和嘴 */}
      <ellipse cx="42" cy="38" rx="4.5" ry="3" fill="#ff9d8a" opacity="0.6" />
      <ellipse cx="78" cy="38" rx="4.5" ry="3" fill="#ff9d8a" opacity="0.6" />
      {happy ? (
        <path d="M52 40 Q 60 48, 68 40 Q 60 44, 52 40 Z" fill="#b4513f" />
      ) : (
        <path d="M53 40 Q 60 46, 67 40" stroke="#b4513f" strokeWidth="3" strokeLinecap="round" fill="none" />
      )}
    </svg>
  )
}
