import { useId, type CSSProperties } from 'react'

interface ChestProps {
  className?: string
  style?: CSSProperties
  /** 宝箱是否打开：盖子掀起、里面露出宝贝 */
  open?: boolean
  /** 是否带高光与投影的完整宝箱 */
  detailed?: boolean
}

/** 暖暖的木制小宝箱：地图预览、认环节插画和玩环节都用它 */
export function Chest({ className, style, open = false, detailed = true }: ChestProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-have-chest-body-${uid}`
  const lid = `ss-have-chest-lid-${uid}`
  const wood = `ss-have-chest-wood-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 200 170" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b97a3e" />
          <stop offset="55%" stopColor="#93592a" />
          <stop offset="100%" stopColor="#6b3c1b" />
        </linearGradient>
        <linearGradient id={lid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cf9151" />
          <stop offset="100%" stopColor="#8a5125" />
        </linearGradient>
        <linearGradient id={wood} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c481f" />
          <stop offset="50%" stopColor="#9c6130" />
          <stop offset="100%" stopColor="#7c481f" />
        </linearGradient>
      </defs>

      {detailed && <ellipse cx="100" cy="156" rx="72" ry="9" fill="#3a2410" opacity="0.2" />}

      {/* 箱内宝贝：宝箱打开时露出来 */}
      {open && (
        <g>
          <circle cx="70" cy="98" r="12" fill="#ffd84d" />
          <circle cx="100" cy="92" r="14" fill="#7cc9f5" />
          <circle cx="130" cy="98" r="12" fill="#ff9ec2" />
          <path d="M100 60 l 5 11 12 1 -9 8 3 12 -11 -7 -11 7 3 -12 -9 -8 12 -1 Z" fill="#fff3a8" />
        </g>
      )}

      {/* 箱体 */}
      <rect x="28" y="92" width="144" height="56" rx="12" fill={`url(#${body})`} />
      <rect x="28" y="92" width="144" height="56" rx="12" fill="none" stroke="#5a3214" strokeWidth="3" />
      {/* 木板竖缝 */}
      <line x1="70" y1="96" x2="70" y2="144" stroke={`url(#${wood})`} strokeWidth="3" />
      <line x1="130" y1="96" x2="130" y2="144" stroke={`url(#${wood})`} strokeWidth="3" />
      {/* 金边横带 */}
      <rect x="28" y="110" width="144" height="10" fill="#f4c452" opacity="0.9" />
      <rect x="28" y="128" width="144" height="10" fill="#f4c452" opacity="0.9" />

      {/* 箱盖：闭合时盖在箱体上方；打开时绕后沿掀起 */}
      <g
        style={{
          transformOrigin: '30px 92px',
          transform: open ? 'rotate(-28deg)' : 'rotate(0deg)',
          transition: 'transform 420ms cubic-bezier(0.3, 1.05, 0.5, 1)',
        }}
      >
        <path d="M28 92 C 28 58, 62 44, 100 44 C 138 44, 172 58, 172 92 Z" fill={`url(#${lid})`} />
        <path d="M28 92 C 28 58, 62 44, 100 44 C 138 44, 172 58, 172 92 Z" fill="none" stroke="#5a3214" strokeWidth="3" />
        <rect x="92" y="46" width="16" height="46" fill="#f4c452" opacity="0.9" />
      </g>

      {/* 锁扣 */}
      <rect x="88" y="96" width="24" height="26" rx="5" fill="#f7d76a" stroke="#b58a22" strokeWidth="3" />
      <circle cx="100" cy="106" r="4" fill="#7c5a14" />
      <path d="M100 108 l 0 8 m -3 -3 l 6 0" stroke="#7c5a14" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
