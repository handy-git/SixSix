import { useId } from 'react'

interface SwingFrameProps {
  className?: string
}

/** 玩环节秋千 A 字架（静态装饰），秋千绳索和座面在交互层单独绘制 */
export function SwingFrame({ className }: SwingFrameProps) {
  const uid = useId().replace(/:/g, '')
  const post = `ss-thousand-frame-post-${uid}`
  return (
    <svg className={className} viewBox="0 0 240 180" aria-hidden focusable="false">
      <defs>
        <linearGradient id={post} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c98a4f" />
          <stop offset="100%" stopColor="#9a5f2e" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="168" rx="86" ry="11" fill="#1e3a14" opacity="0.16" />
      <path d="M40 166 L86 24 L98 28 L58 168 Z" fill={`url(#${post})`} />
      <path d="M200 166 L154 24 L142 28 L182 168 Z" fill={`url(#${post})`} />
      <rect x="76" y="18" width="88" height="13" rx="6.5" fill="#b5723a" />
      <rect x="76" y="18" width="88" height="5" rx="2.5" fill="#d99a5c" opacity="0.8" />
    </svg>
  )
}
