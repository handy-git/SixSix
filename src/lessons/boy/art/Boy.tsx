import type { CSSProperties } from 'react'

interface BoyProps {
  className?: string
  style?: CSSProperties
  /** 是否带投影的完整角色 */
  detailed?: boolean
  /** 表情：look 微笑，happy 眯眼张嘴笑 */
  mood?: 'look' | 'happy'
  /** 手臂姿势：side 自然下垂，up 举起小手打招呼 */
  armPose?: 'side' | 'up'
}

/** 戴小蓝帽、穿短袖短裤的可爱小男孩：地图预览、认环节与玩环节共用 */
export function Boy({ className, style, detailed = true, mood = 'look', armPose = 'side' }: BoyProps) {
  const happy = mood === 'happy'
  const armUp = armPose === 'up'
  return (
    <svg className={className} style={style} viewBox="0 0 120 150" aria-hidden focusable="false">
      {detailed && <ellipse cx="60" cy="143" rx="34" ry="7" fill="#3a2410" opacity="0.2" />}
      {/* 腿 */}
      <g stroke="#e8b98a" strokeWidth="9" strokeLinecap="round" fill="none">
        <path d="M50 116 L 46 140" />
        <path d="M70 116 L 74 140" />
      </g>
      {/* 短裤 */}
      <path d="M40 102 L 80 102 L 82 118 L 66 118 L 60 110 L 54 118 L 38 118 Z" fill="#8a5a34" />
      {/* 胳膊 */}
      {armUp ? (
        <g stroke="#5aa9e6" strokeWidth="10" strokeLinecap="round" fill="none">
          <path d="M38 68 L 18 46" />
          <path d="M82 68 L 102 46" />
        </g>
      ) : (
        <g stroke="#5aa9e6" strokeWidth="10" strokeLinecap="round" fill="none">
          <path d="M38 72 L 18 84" />
          <path d="M82 72 L 102 84" />
        </g>
      )}
      {/* 手 */}
      <circle cx={armUp ? 18 : 18} cy={armUp ? 44 : 86} r="5" fill="#ffd9b3" />
      <circle cx={armUp ? 102 : 102} cy={armUp ? 44 : 86} r="5" fill="#ffd9b3" />
      {/* 短袖上衣 */}
      <path
        d="M36 62 C 36 52, 46 46, 60 46 C 74 46, 84 52, 84 62 L 86 104 L 34 104 Z"
        fill="#5aa9e6"
      />
      <path d="M36 62 C 46 52, 74 52, 84 62 L 84 70 C 70 62, 50 62, 36 70 Z" fill="#ffffff" opacity="0.22" />
      {/* 头 */}
      <circle cx="60" cy="32" r="25" fill="#ffd9b3" />
      {/* 短发 */}
      <path d="M35 30 C 35 12, 48 5, 60 5 C 72 5, 85 12, 85 30 C 78 18, 70 16, 60 16 C 50 16, 42 18, 35 30 Z" fill="#5b3d28" />
      {/* 小蓝帽 */}
      <path d="M37 22 C 40 8, 50 3, 60 3 C 70 3, 80 8, 83 22 C 72 14, 48 14, 37 22 Z" fill="#3d8bd6" />
      <path d="M82 20 L 104 24 L 83 29 Z" fill="#2f74b8" />
      {/* 眼睛 */}
      {happy ? (
        <g stroke="#3b2a1e" strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M46 32 Q 50 28, 54 32" />
          <path d="M66 32 Q 70 28, 74 32" />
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
