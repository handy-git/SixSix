import { useId } from 'react'
import type { CSSProperties } from 'react'

export type PalFriendKind = 'rabbit' | 'bear' | 'chick'

interface PalFriendProps {
  kind: PalFriendKind
  className?: string
  style?: CSSProperties
  /** 是否带落地阴影等细节 */
  detailed?: boolean
}

/** 排队站好的三个小伙伴：小兔、小熊、小鸡；玩环节与练环节题面共用 */
export function PalFriend({ kind, className, style, detailed = true }: PalFriendProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-middle-pal-body-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          {kind === 'rabbit' && (
            <>
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#eadff3" />
            </>
          )}
          {kind === 'bear' && (
            <>
              <stop offset="0%" stopColor="#c8935f" />
              <stop offset="100%" stopColor="#9c6230" />
            </>
          )}
          {kind === 'chick' && (
            <>
              <stop offset="0%" stopColor="#ffe87a" />
              <stop offset="100%" stopColor="#f7c93a" />
            </>
          )}
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="108" rx="30" ry="6" fill="#5d3a16" opacity="0.16" />}

      {kind === 'rabbit' && (
        <g>
          <ellipse cx="44" cy="30" rx="9" ry="22" fill="#eadff3" transform="rotate(-14 44 30)" />
          <ellipse cx="76" cy="30" rx="9" ry="22" fill="#eadff3" transform="rotate(14 76 30)" />
          <ellipse cx="44" cy="32" rx="4" ry="14" fill="#f6b8c8" transform="rotate(-14 44 32)" />
          <ellipse cx="76" cy="32" rx="4" ry="14" fill="#f6b8c8" transform="rotate(14 76 32)" />
          <circle cx="60" cy="72" r="30" fill={`url(#${body})`} />
          <circle cx="50" cy="68" r="4" fill="#43301d" />
          <circle cx="70" cy="68" r="4" fill="#43301d" />
          <ellipse cx="60" cy="78" rx="6" ry="4.5" fill="#f6b8c8" />
          <path d="M56 84 Q60 88 64 84" fill="none" stroke="#43301d" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {kind === 'bear' && (
        <g>
          <circle cx="38" cy="44" r="13" fill="#9c6230" />
          <circle cx="82" cy="44" r="13" fill="#9c6230" />
          <circle cx="38" cy="44" r="6" fill="#e8c39a" />
          <circle cx="82" cy="44" r="6" fill="#e8c39a" />
          <circle cx="60" cy="72" r="31" fill={`url(#${body})`} />
          <ellipse cx="60" cy="82" rx="13" ry="10" fill="#e8c39a" />
          <circle cx="50" cy="68" r="4" fill="#3c2812" />
          <circle cx="70" cy="68" r="4" fill="#3c2812" />
          <ellipse cx="60" cy="78" rx="4.5" ry="3.5" fill="#3c2812" />
          <path d="M56 88 Q60 91 64 88" fill="none" stroke="#3c2812" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {kind === 'chick' && (
        <g>
          <circle cx="60" cy="70" r="30" fill={`url(#${body})`} />
          <circle cx="50" cy="66" r="4" fill="#3c2812" />
          <circle cx="70" cy="66" r="4" fill="#3c2812" />
          <path d="M60 72 L50 78 L60 84 L70 78 Z" fill="#f59a2e" />
          <path d="M44 92 Q60 100 76 92" fill="none" stroke="#d99a1f" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
    </svg>
  )
}
