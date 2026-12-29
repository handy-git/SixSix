import { useId, type CSSProperties } from 'react'

interface WorkbenchProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整架子 */
  detailed?: boolean
}

/** 空的小工作台架子：玩环节里木板一块块搭上去，架出一张工人的工作台 */
export function Workbench({ className, style, detailed = true }: WorkbenchProps) {
  const uid = useId().replace(/:/g, '')
  const wood = `ss-work-bench-${uid}`
  const woodDark = `ss-work-bench-dark-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 220 168" aria-hidden focusable="false">
      <defs>
        <linearGradient id={wood} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d99a55" />
          <stop offset="100%" stopColor="#b57736" />
        </linearGradient>
        <linearGradient id={woodDark} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a86a2c" />
          <stop offset="100%" stopColor="#8a531f" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="110" cy="158" rx="72" ry="9" fill="#3a2410" opacity="0.2" />}
      {/* 两条腿 */}
      <rect x="34" y="56" width="22" height="96" rx="6" fill={`url(#${woodDark})`} stroke="#7a4a1a" strokeWidth="3" />
      <rect x="164" y="56" width="22" height="96" rx="6" fill={`url(#${woodDark})`} stroke="#7a4a1a" strokeWidth="3" />
      {/* 横撑 */}
      <rect x="40" y="108" width="140" height="16" rx="6" fill={`url(#${wood})`} stroke="#7a4a1a" strokeWidth="3" />
      {/* 台面横梁 */}
      <rect x="18" y="26" width="184" height="30" rx="8" fill={`url(#${wood})`} stroke="#7a4a1a" strokeWidth="3" />
      <path d="M30 36 L190 36" stroke="#f2c088" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
    </svg>
  )
}
