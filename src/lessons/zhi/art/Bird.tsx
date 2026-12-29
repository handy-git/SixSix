import { useId, type CSSProperties } from 'react'

interface BirdProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整立体小鸟；false 用于进度小图标 */
  detailed?: boolean
  /** sleep：闭着眼睛睡觉；awake：睁着眼睛唱歌 */
  pose?: 'sleep' | 'awake'
}

/** 林间小蓝鸟：圆滚滚身体、奶油肚皮、橙色小嘴和小脚，侧身朝右 */
export function Bird({ className, style, detailed = true, pose = 'awake' }: BirdProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-zhi-bird-body-${uid}`
  const belly = `ss-zhi-bird-belly-${uid}`
  const beak = `ss-zhi-bird-beak-${uid}`
  const sleepy = pose === 'sleep'
  return (
    <svg className={className} style={style} viewBox="0 0 200 184" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="28%" r="84%">
          <stop offset="0%" stopColor="#7fd4f2" />
          <stop offset="45%" stopColor="#45b3e6" />
          <stop offset="100%" stopColor="#1f83bd" />
        </radialGradient>
        <linearGradient id={belly} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3fbff" />
          <stop offset="100%" stopColor="#cfeef9" />
        </linearGradient>
        <linearGradient id={beak} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffc04d" />
          <stop offset="100%" stopColor="#ef8a1c" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="98" cy="170" rx="46" ry="7" fill="#5a2a12" opacity="0.16" />}
      {/* 尾巴 */}
      <path d="M58 116 C 30 112, 10 98, 2 78 C 26 80, 50 88, 70 100 Z" fill="#1f83bd" />
      <path d="M56 126 C 30 126, 10 118, -2 106 C 20 102, 48 104, 68 112 Z" fill="#2c95cf" />
      {/* 脚 */}
      <g stroke="#f29a24" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M84 148 L 82 168 M 82 168 L 66 170 M 82 168 L 98 170" />
        <path d="M116 148 L 116 168 M 116 168 L 100 170 M 116 168 L 132 170" />
      </g>
      {/* 身体 */}
      <ellipse cx="100" cy="104" rx="58" ry="52" fill={`url(#${body})`} />
      <ellipse cx="94" cy="120" rx="40" ry="30" fill={`url(#${belly})`} />
      {/* 翅膀 */}
      <path d="M72 92 C 94 78, 124 82, 140 102 C 130 126, 96 138, 66 122 C 58 110, 62 98, 72 92 Z" fill="#2c95cf" />
      <path d="M84 102 C 100 96, 118 100, 130 110" stroke="#7fcff0" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
      {/* 头和身体连成一体 */}
      <circle cx="132" cy="62" r="36" fill={`url(#${body})`} />
      {/* 眼睛 */}
      {sleepy ? (
        <>
          <path d="M128 58 Q 136 50 144 58" stroke="#173a52" strokeWidth="5" strokeLinecap="round" fill="none" />
          <ellipse cx="138" cy="76" rx="8" ry="5" fill="#ff9a8a" opacity="0.4" />
        </>
      ) : (
        <>
          <circle cx="138" cy="56" r="11" fill="#fff" />
          <circle cx="141" cy="57" r="5.5" fill="#173a52" />
          <circle cx="143" cy="54" r="2" fill="#fff" />
          <ellipse cx="126" cy="74" rx="8" ry="5" fill="#ff9a8a" opacity="0.35" />
        </>
      )}
      {/* 嘴 */}
      <path d="M162 60 L 196 52 L 166 72 Z" fill={`url(#${beak})`} />
      <path d="M166 72 L 192 80 L 164 80 Z" fill="#e07f16" />
      {/* 头顶小羽 */}
      <path d="M124 28 C 118 14, 132 8, 142 18 C 136 22, 132 26, 132 32 Z" fill="#2c95cf" />
    </svg>
  )
}
