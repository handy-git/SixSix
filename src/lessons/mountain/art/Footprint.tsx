interface FootprintProps {
  className?: string
}

/** 爬山小脚印：点亮前是浅色轮廓，点亮后变暖黄色 */
export function Footprint({ className }: FootprintProps) {
  return (
    <svg className={className} viewBox="0 0 64 72" aria-hidden focusable="false">
      <ellipse cx="32" cy="42" rx="18" ry="22" fill="currentColor" />
      <ellipse cx="18" cy="18" rx="6" ry="8" transform="rotate(-18 18 18)" fill="currentColor" />
      <ellipse cx="29" cy="12" rx="6" ry="9" fill="currentColor" />
      <ellipse cx="41" cy="14" rx="6" ry="8" transform="rotate(14 41 14)" fill="currentColor" />
      <ellipse cx="50" cy="22" rx="5" ry="7" transform="rotate(24 50 22)" fill="currentColor" />
    </svg>
  )
}
