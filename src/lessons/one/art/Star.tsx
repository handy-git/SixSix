import type { CSSProperties } from 'react'

interface StarProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整亮星 */
  detailed?: boolean
}

/** 五角星：地图预览、玩环节点亮的小星星与练环节题面共用 */
export function Star({ className, style, detailed = true }: StarProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      {detailed && <ellipse cx="60" cy="112" rx="30" ry="6" fill="#0d1f3d" opacity="0.16" />}
      <path
        className="ss-one-star-body"
        d="M60 12 L77.1 26.6 L105.6 44.3 L83.3 63.5 L92.4 104.1 L60 82 L27.6 104.1 L36.7 63.5 L14.4 44.3 L42.9 26.6 Z"
      />
      {detailed && (
        <>
          <path
            className="ss-one-star-shine"
            d="M52 30 L57 44 L71 46 L60 55 L62 69 L52 61 L42 69 L44 55 L33 46 L47 44 Z"
          />
          <circle cx="84" cy="72" r="5" className="ss-one-star-dot" />
        </>
      )}
    </svg>
  )
}
