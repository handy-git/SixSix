import { useId, type CSSProperties } from 'react'

interface RainCloudProps {
  className?: string
  style?: CSSProperties
  /** 云朵下是否挂着一颗小雨滴 */
  drop?: boolean
}

/** 蓬松的小云朵：玩环节点按云朵放雨滴，认/练环节也可单独用 */
export function RainCloud({ className, style, drop = false }: RainCloudProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-down-cloud-body-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 200 130" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e3f3fb" />
        </linearGradient>
      </defs>
      <g>
        <ellipse cx="100" cy="72" rx="66" ry="30" fill={`url(#${body})`} />
        <ellipse cx="56" cy="82" rx="38" ry="22" fill={`url(#${body})`} />
        <ellipse cx="146" cy="84" rx="40" ry="23" fill={`url(#${body})`} />
        <ellipse cx="78" cy="52" rx="34" ry="24" fill={`url(#${body})`} />
        <ellipse cx="124" cy="50" rx="32" ry="23" fill={`url(#${body})`} />
        <path
          d="M40 86 C 60 102, 140 102, 162 84"
          fill="none"
          stroke="#c8e2ef"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>
      {drop && (
        <g transform="translate(100 104)">
          <path
            d="M0 0 C 0 0, 20 26, 20 38 C 20 50, 10 58, 0 58 C -10 58, -20 50, -20 38 C -20 26, 0 0, 0 0 Z"
            fill="#4fc1f3"
          />
          <ellipse cx="-6" cy="34" rx="4" ry="8" transform="rotate(20 -6 34)" fill="#bfefff" opacity="0.7" />
        </g>
      )}
    </svg>
  )
}
