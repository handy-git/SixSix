import { useId, type CSSProperties } from 'react'

interface BerryProps {
  className?: string
  style?: CSSProperties
}

/** 一颗圆滚滚的小红浆果：玩环节可点的目标，带一片小绿叶 */
export function Berry({ className, style }: BerryProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-few-berry-body-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="30%" r="82%">
          <stop offset="0%" stopColor="#ff9a86" />
          <stop offset="55%" stopColor="#ef5350" />
          <stop offset="100%" stopColor="#c62828" />
        </radialGradient>
      </defs>
      {/* 小叶子 */}
      <path
        d="M52 24 C 62 10, 78 10, 84 18 C 74 24, 62 28, 52 24 Z"
        fill="#66bb6a"
      />
      <path d="M52 24 C 60 20, 72 18, 80 18" stroke="#3d8b40" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* 果实 */}
      <circle cx="50" cy="58" r="30" fill={`url(#${body})`} />
      <ellipse cx="39" cy="47" rx="9" ry="6" fill="#fff" opacity="0.45" />
    </svg>
  )
}
