import type { LessonArtProps } from '@/lessons/types'

/** 趴在树叶上的小绿虫：圆滚滚三节身体、小触角和小脚，面朝右 */
export function Worm({ className, style, detailed = true }: LessonArtProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 72" aria-hidden focusable="false">
      {/* 树叶 */}
      <path d="M6 52 C 34 22, 84 16, 114 34 C 88 58, 36 62, 6 52 Z" fill="#6fc24f" />
      <path d="M14 50 C 44 38, 78 32, 106 34" stroke="#4e9c38" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* 身体三节 */}
      <ellipse cx="42" cy="34" rx="15" ry="13" fill="#8ccf4e" />
      <ellipse cx="64" cy="30" rx="16" ry="14" fill="#a3dd5c" />
      <ellipse cx="86" cy="30" rx="15" ry="13" fill="#8ccf4e" />
      {/* 头 */}
      <circle cx="100" cy="28" r="13" fill="#a3dd5c" />
      {/* 眼睛 */}
      {detailed ? (
        <>
          <circle cx="103" cy="25" r="3.6" fill="#173a52" />
          <circle cx="104" cy="24" r="1.2" fill="#fff" />
        </>
      ) : (
        <circle cx="103" cy="25" r="3" fill="#173a52" />
      )}
      {/* 触角 */}
      <path d="M98 16 C 96 10, 92 8, 88 8" stroke="#6fae3c" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M104 16 C 105 10, 109 8, 113 8" stroke="#6fae3c" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* 小脚 */}
      <g stroke="#6fae3c" strokeWidth="3" strokeLinecap="round">
        <path d="M40 46 L 38 54" />
        <path d="M62 44 L 62 52" />
        <path d="M84 44 L 86 52" />
      </g>
    </svg>
  )
}
