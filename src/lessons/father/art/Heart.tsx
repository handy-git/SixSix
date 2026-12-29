interface HeartProps {
  className?: string
}

/** 小爱心：送给爸爸的互动目标，点亮前是浅色轮廓，点亮后变暖红色 */
export function Heart({ className }: HeartProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden focusable="false">
      <path
        d="M32 56 C 20 44, 8 34, 8 22 C 8 12, 15 7, 23 7 C 28 7, 31 10, 32 13 C 33 10, 36 7, 41 7 C 49 7, 56 12, 56 22 C 56 34, 44 44, 32 56 Z"
        fill="currentColor"
      />
      <circle cx="22" cy="20" r="4" fill="#ffffff" opacity="0.35" />
    </svg>
  )
}
