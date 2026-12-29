interface FuelStarProps {
  className?: string
}

/** 燃料小星星：点亮前是浅色轮廓，点亮后变暖黄色发光 */
export function FuelStar({ className }: FuelStarProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden focusable="false">
      <path
        d="M32 6 L 39.2 23.2 L 57 25.6 L 43.6 37.6 L 47.4 55 L 32 46.2 L 16.6 55 L 20.4 37.6 L 7 25.6 L 24.8 23.2 Z"
        fill="currentColor"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="5" fill="#ffffff" opacity="0.55" />
    </svg>
  )
}
