import { useId, type CSSProperties } from 'react'

interface HippoProps {
  className?: string
  style?: CSSProperties
  /** waiting：张着大嘴等果子；happy：吃饱后眯眼笑 */
  pose?: 'waiting' | 'happy'
}

/** 小河马：灰蓝肚皮、大嘴巴，玩环节的主角，等着喂果子 */
export function Hippo({ className, style, pose = 'waiting' }: HippoProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-mouth-hippo-body-${uid}`
  const snout = `ss-mouth-hippo-snout-${uid}`
  const happy = pose === 'happy'
  return (
    <svg className={className} style={style} viewBox="0 0 260 240" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="26%" r="86%">
          <stop offset="0%" stopColor="#b9c6d8" />
          <stop offset="55%" stopColor="#8fa3bd" />
          <stop offset="100%" stopColor="#6f85a3" />
        </radialGradient>
        <linearGradient id={snout} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e6ecf4" />
          <stop offset="100%" stopColor="#c3cfdd" />
        </linearGradient>
      </defs>
      {/* 耳朵 */}
      <circle cx="58" cy="52" r="22" fill={`url(#${body})`} />
      <circle cx="202" cy="52" r="22" fill={`url(#${body})`} />
      <circle cx="58" cy="52" r="11" fill="#d7dee9" />
      <circle cx="202" cy="52" r="11" fill="#d7dee9" />
      {/* 身体 */}
      <ellipse cx="130" cy="196" rx="86" ry="38" fill={`url(#${body})`} />
      {/* 头 */}
      <ellipse cx="130" cy="118" rx="84" ry="76" fill={`url(#${body})`} />
      {/* 眼睛 */}
      {happy ? (
        <>
          <path d="M82 104 Q 96 90 110 104" stroke="#33425a" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M150 104 Q 164 90 178 104" stroke="#33425a" strokeWidth="7" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <ellipse cx="96" cy="104" rx="13" ry="16" fill="#33425a" />
          <circle cx="93" cy="99" r="4.5" fill="#fff" />
          <ellipse cx="164" cy="104" rx="13" ry="16" fill="#33425a" />
          <circle cx="161" cy="99" r="4.5" fill="#fff" />
        </>
      )}
      {/* 大鼻子 */}
      <ellipse cx="130" cy="146" rx="58" ry="36" fill={`url(#${snout})`} />
      <ellipse cx="108" cy="140" rx="8" ry="11" fill="#5a6c86" />
      <ellipse cx="152" cy="140" rx="8" ry="11" fill="#5a6c86" />
      {/* 嘴巴 */}
      {happy ? (
        <>
          <path d="M92 176 Q 130 198 168 176" stroke="#5c1620" strokeWidth="8" strokeLinecap="round" fill="none" />
          <ellipse cx="130" cy="186" rx="18" ry="7" fill="#ff8f9a" opacity="0.85" />
        </>
      ) : (
        <>
          <ellipse cx="130" cy="178" rx="40" ry="24" fill="#5c1620" />
          <path d="M112 184 C 112 174, 121 170, 130 170 C 139 170, 148 174, 148 184 C 148 192, 140 195, 130 195 C 120 195, 112 192, 112 184 Z" fill="#ff8f9a" />
          {/* 小牙齿 */}
          <rect x="104" y="158" width="10" height="10" rx="3" fill="#fff" />
          <rect x="146" y="158" width="10" height="10" rx="3" fill="#fff" />
        </>
      )}
      {/* 腮红 */}
      <ellipse cx="72" cy="132" rx="12" ry="7" fill="#ff9a9a" opacity="0.32" />
      <ellipse cx="188" cy="132" rx="12" ry="7" fill="#ff9a9a" opacity="0.32" />
    </svg>
  )
}
