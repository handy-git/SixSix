import { useId, type CSSProperties } from 'react'

interface RabbitProps {
  className?: string
  style?: CSSProperties
  /** look：等着吃胡萝卜；happy：两根胡萝卜都送到，眯眼张嘴欢呼 */
  pose?: 'look' | 'happy'
}

/** 故事主角小白兔：侧身朝左，粉耳朵粉脸蛋 */
export function Rabbit({ className, style, pose = 'look' }: RabbitProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-two-rabbit-body-${uid}`
  const happy = pose === 'happy'
  return (
    <svg className={className} style={style} viewBox="0 0 220 190" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="28%" r="86%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f3ece1" />
          <stop offset="100%" stopColor="#dccfba" />
        </radialGradient>
      </defs>
      {/* 耳朵 */}
      <g>
        <path d="M78 56 C 66 28, 64 8, 74 0 C 86 8, 90 30, 88 54 Z" fill={`url(#${body})`} />
        <path d="M80 48 C 74 28, 74 14, 78 8 C 84 16, 85 32, 84 48 Z" fill="#f7b8c4" opacity="0.85" />
        <path d="M104 52 C 100 24, 106 6, 118 2 C 124 16, 118 38, 110 54 Z" fill={`url(#${body})`} />
        <path d="M106 46 C 104 28, 108 14, 114 10 C 116 20, 112 34, 108 46 Z" fill="#f7b8c4" opacity="0.85" />
      </g>
      {/* 身体 */}
      <ellipse cx="108" cy="138" rx="56" ry="44" fill={`url(#${body})`} />
      <ellipse cx="96" cy="150" rx="38" ry="26" fill="#efe5d4" opacity="0.7" />
      {/* 尾巴 */}
      <circle cx="162" cy="140" r="18" fill="#f8f2e8" />
      {/* 头 */}
      <circle cx="92" cy="86" r="46" fill={`url(#${body})`} />
      {/* 眼睛 */}
      {happy ? (
        <path d="M62 82 Q 72 72 82 82" stroke="#5a4632" strokeWidth="5" strokeLinecap="round" fill="none" />
      ) : (
        <>
          <circle cx="70" cy="82" r="11" fill="#fff" />
          <circle cx="67" cy="83" r="5.5" fill="#3a2c1e" />
          <circle cx="65" cy="80" r="2" fill="#fff" />
        </>
      )}
      {/* 鼻子和嘴 */}
      <path d="M52 96 Q 58 100, 64 96" stroke="#e8909f" strokeWidth="4" strokeLinecap="round" fill="none" />
      {happy ? (
        <path d="M54 104 Q 62 116, 72 104 Q 62 110, 54 104 Z" fill="#b85a4a" />
      ) : (
        <path d="M58 106 Q 64 112, 72 106" stroke="#5a4632" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      )}
      {/* 脸蛋 */}
      <ellipse cx="84" cy="96" rx="8" ry="5" fill="#f7b8c4" opacity="0.55" />
      {/* 前爪 */}
      <g fill={`url(#${body})`}>
        <ellipse cx="72" cy="132" rx="16" ry="11" />
        <ellipse cx="106" cy="134" rx="16" ry="11" />
      </g>
    </svg>
  )
}
