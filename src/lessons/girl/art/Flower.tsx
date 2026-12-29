import type { CSSProperties } from 'react'

interface FlowerProps {
  className?: string
  style?: CSSProperties
  /** 花瓣颜色 */
  color?: string
  detailed?: boolean
}

/** 一朵圆乎乎的小野花：玩环节道具、计数器图标与装饰用 */
export function Flower({ className, style, color = '#ff9ec4', detailed = true }: FlowerProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 80 96" aria-hidden focusable="false">
      {detailed && <ellipse cx="40" cy="90" rx="20" ry="5" fill="#2c2a26" opacity="0.18" />}
      <g transform="translate(40 38)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-18" rx="12" ry="17" fill={color} transform={`rotate(${deg})`} />
        ))}
        <circle r="13" fill="#ffb52e" />
        <circle cx="-4" cy="-4" r="3" fill="#fff3a8" opacity="0.8" />
      </g>
      <path d="M40 55 L 40 88" stroke="#5aa747" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M40 76 C 32 72, 28 66, 27 60" stroke="#5aa747" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  )
}
