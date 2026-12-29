import { useId } from 'react'

interface SwingSeatProps {
  className?: string
}

/** 玩环节秋千绳索与木板座面（随秋千一起摆动的交互层插画） */
export function SwingSeat({ className }: SwingSeatProps) {
  const uid = useId().replace(/:/g, '')
  const seat = `ss-thousand-seat-board-${uid}`
  return (
    <svg className={className} viewBox="0 0 120 112" aria-hidden focusable="false">
      <defs>
        <linearGradient id={seat} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8a863" />
          <stop offset="100%" stopColor="#c97e3d" />
        </linearGradient>
      </defs>
      <path d="M50 6 L45 88" stroke="#8a5a30" strokeWidth="5" strokeLinecap="round" />
      <path d="M70 6 L75 88" stroke="#8a5a30" strokeWidth="5" strokeLinecap="round" />
      <rect x="22" y="86" width="76" height="15" rx="7" fill={`url(#${seat})`} />
      <rect x="22" y="86" width="76" height="5" rx="2.5" fill="#f2bd80" opacity="0.7" />
    </svg>
  )
}
