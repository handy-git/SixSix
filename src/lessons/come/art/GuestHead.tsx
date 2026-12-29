import type { CSSProperties } from 'react'

export type GuestVariant = 'bunny' | 'bird' | 'bear'

interface GuestHeadProps {
  className?: string
  style?: CSSProperties
  variant: GuestVariant
}

/** 院墙后探出头的小客人：小兔、小鸟、小熊，下半身被院墙挡住 */
export function GuestHead({ className, style, variant }: GuestHeadProps) {
  if (variant === 'bunny') {
    return (
      <svg className={className} style={style} viewBox="0 0 100 84" aria-hidden focusable="false">
        <ellipse cx="36" cy="18" rx="9" ry="20" fill="#fff3e6" transform="rotate(-10 36 18)" />
        <ellipse cx="64" cy="18" rx="9" ry="20" fill="#fff3e6" transform="rotate(10 64 18)" />
        <ellipse cx="36" cy="20" rx="4" ry="12" fill="#ffc9d6" transform="rotate(-10 36 20)" />
        <ellipse cx="64" cy="20" rx="4" ry="12" fill="#ffc9d6" transform="rotate(10 64 20)" />
        <circle cx="50" cy="56" r="27" fill="#fff3e6" />
        <circle cx="40" cy="52" r="3.5" fill="#4a2f1d" />
        <circle cx="60" cy="52" r="3.5" fill="#4a2f1d" />
        <ellipse cx="50" cy="60" rx="4" ry="3" fill="#ff9db4" />
        <path d="M50 63 C47 67 43 67 41 65 M50 63 C53 67 57 67 59 65" stroke="#4a2f1d" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <ellipse cx="32" cy="60" rx="5" ry="3.5" fill="#ffd3dc" opacity="0.8" />
        <ellipse cx="68" cy="60" rx="5" ry="3.5" fill="#ffd3dc" opacity="0.8" />
      </svg>
    )
  }

  if (variant === 'bird') {
    return (
      <svg className={className} style={style} viewBox="0 0 100 84" aria-hidden focusable="false">
        <path d="M42 30 Q50 14 58 30" fill="none" stroke="#7cc94f" strokeWidth="5" strokeLinecap="round" />
        <circle cx="50" cy="54" r="27" fill="#7cc94f" />
        <path d="M26 58 Q18 66 26 74 Q38 72 40 62 Z" fill="#57a538" />
        <circle cx="41" cy="50" r="3.5" fill="#274d1c" />
        <circle cx="60" cy="50" r="3.5" fill="#274d1c" />
        <path d="M50 56 L62 60 L50 64 Z" fill="#ffb52e" />
        <ellipse cx="50" cy="63" rx="8" ry="5" fill="#e9f7d8" />
      </svg>
    )
  }

  return (
    <svg className={className} style={style} viewBox="0 0 100 84" aria-hidden focusable="false">
      <circle cx="28" cy="30" r="11" fill="#b9824f" />
      <circle cx="72" cy="30" r="11" fill="#b9824f" />
      <circle cx="28" cy="30" r="5" fill="#e9c29a" />
      <circle cx="72" cy="30" r="5" fill="#e9c29a" />
      <circle cx="50" cy="55" r="27" fill="#b9824f" />
      <ellipse cx="50" cy="62" rx="13" ry="10" fill="#e9c29a" />
      <circle cx="41" cy="50" r="3.5" fill="#3a2410" />
      <circle cx="59" cy="50" r="3.5" fill="#3a2410" />
      <ellipse cx="50" cy="58" rx="4.5" ry="3.5" fill="#3a2410" />
      <path d="M50 62 C47 66 43 66 41 64 M50 62 C53 66 57 66 59 64" stroke="#3a2410" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </svg>
  )
}
