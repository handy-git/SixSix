interface FlagProps {
  className?: string
}

/** 山顶小旗 */
export function Flag({ className }: FlagProps) {
  return (
    <svg className={className} viewBox="0 0 72 92" aria-hidden focusable="false">
      <path d="M17 86 L18 10" stroke="#7b4a27" strokeWidth="7" strokeLinecap="round" />
      <path d="M20 14 C 34 8, 46 20, 62 14 L 58 42 C 44 48, 33 36, 20 42 Z" fill="#f0644f" stroke="#c94330" strokeWidth="3" strokeLinejoin="round" />
      <path d="M24 20 C 34 16, 43 24, 55 20" fill="none" stroke="#ffb09e" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <ellipse cx="18" cy="86" rx="14" ry="4" fill="#4c7d3c" opacity="0.28" />
    </svg>
  )
}
