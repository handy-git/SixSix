import { useId } from 'react'

interface HillProps {
  className?: string
}

/** 前景小土坡：挡住身后的太阳和小动物，等它们一个个“出来” */
export function Hill({ className }: HillProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-out-hill-body-${uid}`
  return (
    <svg className={className} viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fd36a" />
          <stop offset="55%" stopColor="#63b844" />
          <stop offset="100%" stopColor="#3f9230" />
        </linearGradient>
      </defs>
      <path d="M-40 720 C 120 560, 300 470, 500 452 C 600 444, 680 444, 780 452 C 980 470, 1160 560, 1320 720 Z" fill={`url(#${body})`} />
      <path d="M120 610 C 300 520, 480 486, 640 486 C 800 486, 980 520, 1160 610" fill="none" stroke="#b7e89a" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
      <g fill="#2f7d2a">
        <path d="M240 540 q6 -18 12 0 q6 -18 12 0" stroke="#2f7d2a" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M1000 548 q6 -18 12 0 q6 -18 12 0" stroke="#2f7d2a" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  )
}
