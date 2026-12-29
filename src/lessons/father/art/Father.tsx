import type { LessonArtProps } from '@/lessons/types'

/** 张开手臂的爸爸和身边的小宝贝：地图预览、认字卡和练环节题面共用 */
export function Father({ className, style, detailed = true }: LessonArtProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 180 160" aria-hidden focusable="false">
      {detailed && <ellipse cx="90" cy="149" rx="66" ry="7" fill="#3d7a2e" opacity="0.18" />}
      {/* 爸爸 */}
      <g>
        <g stroke="#5b4636" strokeWidth="10" strokeLinecap="round" fill="none">
          <path d="M62 116 L 58 144" />
          <path d="M80 116 L 84 144" />
        </g>
        <path
          d="M50 76 C 50 66, 60 60, 71 60 C 82 60, 92 66, 92 76 L 94 118 C 94 126, 86 130, 71 130 C 56 130, 48 126, 48 118 Z"
          fill="#5c9fd6"
        />
        <path d="M52 76 C 62 66, 80 66, 90 76 L 90 84 C 78 76, 62 76, 52 84 Z" fill="#ffffff" opacity="0.22" />
        <g stroke="#5c9fd6" strokeWidth="10" strokeLinecap="round" fill="none">
          <path d="M52 80 L 32 98" />
          <path d="M90 80 L 108 92" />
        </g>
        <circle cx="32" cy="98" r="6" fill="#ffd9b3" />
        <circle cx="108" cy="92" r="6" fill="#ffd9b3" />
        <circle cx="71" cy="36" r="23" fill="#ffd9b3" />
        <path
          d="M48 34 C 48 15, 60 7, 71 7 C 84 7, 94 15, 94 34 C 88 23, 80 21, 71 21 C 62 21, 54 23, 48 34 Z"
          fill="#4a3428"
        />
        <g stroke="#4a3428" strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d="M61 30 Q 64 28 67 30" />
          <path d="M75 30 Q 78 28 81 30" />
        </g>
        <circle cx="64" cy="37" r="3" fill="#3b2a1e" />
        <circle cx="78" cy="37" r="3" fill="#3b2a1e" />
        <ellipse cx="57" cy="44" rx="4.5" ry="3" fill="#ff9d8a" opacity="0.6" />
        <ellipse cx="85" cy="44" rx="4.5" ry="3" fill="#ff9d8a" opacity="0.6" />
        <path d="M63 46 Q 71 53, 79 46" stroke="#b4513f" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      {/* 小宝贝 */}
      <g>
        <g stroke="#5b4636" strokeWidth="8" strokeLinecap="round" fill="none">
          <path d="M126 120 L 124 140" />
          <path d="M138 120 L 140 140" />
        </g>
        <path
          d="M118 92 C 118 86, 124 82, 132 82 C 140 82, 146 86, 146 92 L 147 118 C 147 123, 141 126, 132 126 C 123 126, 117 123, 117 118 Z"
          fill="#8fc95c"
        />
        <g stroke="#8fc95c" strokeWidth="8" strokeLinecap="round" fill="none">
          <path d="M119 95 L 108 104" />
          <path d="M145 95 L 156 88" />
        </g>
        <circle cx="108" cy="104" r="5" fill="#ffd9b3" />
        <circle cx="156" cy="88" r="5" fill="#ffd9b3" />
        <circle cx="132" cy="64" r="16" fill="#ffd9b3" />
        <path
          d="M117 62 C 117 50, 125 44, 132 44 C 140 44, 147 50, 147 62 C 143 55, 138 53, 132 53 C 126 53, 121 55, 117 62 Z"
          fill="#6b4630"
        />
        <circle cx="127" cy="65" r="2.6" fill="#3b2a1e" />
        <circle cx="137" cy="65" r="2.6" fill="#3b2a1e" />
        <ellipse cx="123" cy="71" rx="3.6" ry="2.4" fill="#ff9d8a" opacity="0.6" />
        <ellipse cx="141" cy="71" rx="3.6" ry="2.4" fill="#ff9d8a" opacity="0.6" />
        <path d="M127 72 Q 132 77, 137 72" stroke="#b4513f" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  )
}
