import type { CSSProperties } from 'react'

interface GirlProps {
  className?: string
  style?: CSSProperties
  /** 表情：look 微笑，happy 眯眼张嘴笑 */
  mood?: 'look' | 'happy'
  /** 已经戴到发上的小花数量（0–3） */
  flowers?: number
  /** 手臂姿势：side 自然下垂，up 举起小手打招呼 */
  armPose?: 'side' | 'up'
}

/** 扎着双马尾、穿小裙子的可爱小女孩：地图预览、认环节与玩环节共用 */
export function Girl({ className, style, mood = 'look', flowers = 0, armPose = 'side' }: GirlProps) {
  const happy = mood === 'happy'
  const armUp = armPose === 'up'
  const flowerSlots = [
    { x: 34, y: 12, r: 7 },
    { x: 86, y: 12, r: 7 },
    { x: 60, y: 4, r: 7 },
  ]
  const flowerColors = ['#ff9ec4', '#ffd27a', '#9ecfff']
  return (
    <svg className={className} style={style} viewBox="0 0 120 150" aria-hidden focusable="false">
      {/* 腿 */}
      <g stroke="#5b4636" strokeWidth="10" strokeLinecap="round" fill="none">
        <path d="M48 116 L 44 140" />
        <path d="M72 116 L 76 140" />
      </g>
      {/* 胳膊 */}
      {armUp ? (
        <g stroke="#f27ba6" strokeWidth="10" strokeLinecap="round" fill="none">
          <path d="M38 70 L 18 48" />
          <path d="M82 70 L 102 48" />
        </g>
      ) : (
        <g stroke="#f27ba6" strokeWidth="10" strokeLinecap="round" fill="none">
          <path d="M38 74 L 16 84" />
          <path d="M82 74 L 104 84" />
        </g>
      )}
      {/* 小裙子 */}
      <path
        d="M36 64 C 36 54, 46 48, 60 48 C 74 48, 84 54, 84 64 L 88 112 C 88 120, 76 124, 60 124 C 44 124, 32 120, 32 112 Z"
        fill="#f27ba6"
      />
      <path d="M36 64 C 46 54, 74 54, 84 64 L 84 72 C 70 64, 50 64, 36 72 Z" fill="#ffffff" opacity="0.22" />
      {/* 双马尾 */}
      <path d="M34 26 C 20 22, 14 36, 18 52 C 20 60, 28 60, 32 54 Z" fill="#6b4630" />
      <path d="M86 26 C 100 22, 106 36, 102 52 C 100 60, 92 60, 88 54 Z" fill="#6b4630" />
      {/* 头 */}
      <circle cx="60" cy="32" r="25" fill="#ffd9b3" />
      {/* 头发刘海 */}
      <path d="M35 30 C 35 12, 48 4, 60 4 C 72 4, 85 12, 85 30 C 78 20, 70 18, 60 18 C 50 18, 42 20, 35 30 Z" fill="#6b4630" />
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
      {/* 戴到发上的小花 */}
      {flowerSlots.slice(0, flowers).map((slot, i) => (
        <g key={i} transform={`translate(${slot.x} ${slot.y})`}>
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-5"
              rx="3.4"
              ry="5"
              fill={flowerColors[i]}
              transform={`rotate(${deg})`}
            />
          ))}
          <circle r="3" fill="#ffb52e" />
        </g>
      ))}
    </svg>
  )
}
