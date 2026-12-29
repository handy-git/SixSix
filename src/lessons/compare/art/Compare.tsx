import type { CSSProperties } from 'react'
import { Rabbit } from './Rabbit'

interface CompareProps {
  className?: string
  style?: CSSProperties
  detailed?: boolean
}

/** 地图/选字页预览：一高一矮两只小兔子站在身高尺旁比一比 */
export function Compare({ className, style, detailed = true }: CompareProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 220 180" aria-hidden focusable="false">
      {/* 身高尺 */}
      <g>
        <rect x="106" y="18" width="8" height="146" rx="4" fill="#e8b86a" />
        <g stroke="#a96a21" strokeWidth="2" strokeLinecap="round">
          <path d="M106 34 L 96 34" />
          <path d="M114 50 L 100 50" />
          <path d="M106 66 L 96 66" />
          <path d="M114 82 L 100 82" />
          <path d="M106 98 L 96 98" />
          <path d="M114 114 L 100 114" />
          <path d="M106 130 L 96 130" />
        </g>
      </g>
      {/* 高兔子（左） */}
      <g transform="translate(14 18)">
        <Rabbit variant="cream" detailed={detailed} style={{ width: 96, height: 136 }} />
      </g>
      {/* 矮兔子（右） */}
      <g transform="translate(132 48)">
        <Rabbit variant="gray" detailed={detailed} style={{ width: 78, height: 110 }} />
      </g>
    </svg>
  )
}
