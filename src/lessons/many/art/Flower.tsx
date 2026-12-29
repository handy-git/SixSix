import { useId, type CSSProperties } from 'react'

interface FlowerProps {
  className?: string
  style?: CSSProperties
  /** bud：含苞待放；bloom：完全绽开 */
  pose?: 'bud' | 'bloom'
  /** 花色：0 粉红，1 暖黄，2 淡紫 */
  tone?: 0 | 1 | 2
}

const PETALS = ['#ff9eb5', '#ffd25e', '#c9a2f0']
const PETAL_DARK = ['#f47f9d', '#f0b43a', '#a87fd8']

/** 花园小花：花苞或绽放两种姿态，暖色系圆润造型，供玩/认/练各环节复用 */
export function Flower({ className, style, pose = 'bloom', tone = 0 }: FlowerProps) {
  const uid = useId().replace(/:/g, '')
  const petal = `ss-many-petal-${uid}`
  const petalDark = `ss-many-petal-dark-${uid}`
  const petalColor = PETALS[tone]
  const darkColor = PETAL_DARK[tone]

  return (
    <svg className={className} style={style} viewBox="0 0 120 150" aria-hidden focusable="false">
      <defs>
        <radialGradient id={petal} cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="45%" stopColor={petalColor} />
          <stop offset="100%" stopColor={darkColor} />
        </radialGradient>
        <linearGradient id={petalDark} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7cc94f" />
          <stop offset="100%" stopColor="#4ea239" />
        </linearGradient>
      </defs>

      {/* 茎与叶 */}
      <path d="M60 74 C 60 96, 60 116, 60 140" stroke={`url(#${petalDark})`} strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M60 108 C 46 100, 34 102, 28 112 C 40 116, 52 114, 60 108 Z" fill="#5cb547" />
      <path d="M60 122 C 74 114, 86 116, 92 126 C 80 130, 68 128, 60 122 Z" fill="#6bc04f" />

      {pose === 'bud' ? (
        /* 花苞：三片合拢的花瓣 */
        <g>
          <path d="M60 22 C 44 30, 38 48, 44 64 C 50 74, 70 74, 76 64 C 82 48, 76 30, 60 22 Z" fill={`url(#${petal})`} />
          <path d="M60 26 C 52 34, 50 50, 54 62 C 58 66, 62 66, 66 62 C 70 50, 68 34, 60 26 Z" fill={darkColor} opacity="0.55" />
          <path d="M46 64 C 52 70, 68 70, 74 64" stroke="#3f9335" strokeWidth="5" strokeLinecap="round" fill="none" />
        </g>
      ) : (
        /* 绽放：五片圆润花瓣 + 花心 */
        <g>
          <ellipse cx="60" cy="30" rx="17" ry="22" fill={`url(#${petal})`} />
          <ellipse cx="34" cy="48" rx="17" ry="22" transform="rotate(-55 34 48)" fill={`url(#${petal})`} />
          <ellipse cx="86" cy="48" rx="17" ry="22" transform="rotate(55 86 48)" fill={`url(#${petal})`} />
          <ellipse cx="44" cy="70" rx="17" ry="20" transform="rotate(-28 44 70)" fill={`url(#${petal})`} />
          <ellipse cx="76" cy="70" rx="17" ry="20" transform="rotate(28 76 70)" fill={`url(#${petal})`} />
          <circle cx="60" cy="52" r="17" fill="#ffb52e" />
          <circle cx="60" cy="52" r="10" fill="#ffd84d" />
          <circle cx="55" cy="49" r="2" fill="#9a5b16" />
          <circle cx="65" cy="49" r="2" fill="#9a5b16" />
          <path d="M55 57 Q 60 61, 65 57" stroke="#9a5b16" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      )}
    </svg>
  )
}
