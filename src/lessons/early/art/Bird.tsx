import type { LessonArtProps } from '@/lessons/types'

/** 清晨枝头小鸣鸟插画：圆润身子、小尖喙和短尾巴，暖橘色 */
export function Bird({ className, style, detailed = true }: LessonArtProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      {/* 树枝 */}
      <path d="M18 122 C 60 112, 100 116, 142 108" fill="none" stroke="#8a5a2b" strokeWidth="7" strokeLinecap="round" />
      {/* 尾巴 */}
      <path d="M46 84 L22 70 L30 92 L22 104 Z" fill="#d97a3a" />
      {/* 身子 */}
      <ellipse cx="82" cy="84" rx="38" ry="32" fill="#f6a03a" />
      {/* 翅膀 */}
      <ellipse cx="80" cy="90" rx="22" ry="17" fill="#d97a3a" />
      {/* 头冠 */}
      <path d="M104 56 Q 112 44 122 48" fill="none" stroke="#d97a3a" strokeWidth="6" strokeLinecap="round" />
      {/* 喙 */}
      <path d="M118 78 L136 84 L118 92 Z" fill="#f2b13d" />
      {/* 眼睛 */}
      <circle cx="100" cy="74" r="5" fill="#5a3616" />
      <circle cx="101.5" cy="72.5" r="1.6" fill="#fff" />
      {detailed && (
        <>
          <circle cx="92" cy="88" r="4" fill="#ff9d76" opacity="0.6" />
          {/* 两只小爪子抓住树枝 */}
          <path d="M74 114 L74 122" stroke="#8a5a2b" strokeWidth="5" strokeLinecap="round" />
          <path d="M92 114 L92 122" stroke="#8a5a2b" strokeWidth="5" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}
