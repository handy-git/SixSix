import type { CSSProperties } from 'react'

interface IconProps {
  size?: number
  className?: string
  style?: CSSProperties
}

/** 金色五角星：圆润星形 + 橙色描边 + 顶部高光 */
export function StarIcon({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} style={style} aria-hidden focusable="false">
      <path
        d="M24 4.5 C 25.6 4.5, 27 5.5, 27.6 7 L 31.4 15.6 L 40.8 16.7 C 44.2 17.1, 45.4 21, 42.9 23.4 L 36 30 L 37.8 39.4 C 38.4 42.8, 35 45.2, 32 43.5 L 24 39 L 16 43.5 C 13 45.2, 9.6 42.8, 10.2 39.4 L 12 30 L 5.1 23.4 C 2.6 21, 3.8 17.1, 7.2 16.7 L 16.6 15.6 L 20.4 7 C 21 5.5, 22.4 4.5, 24 4.5 Z"
        fill="#ffd93d"
        stroke="#e58a12"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M24 8.5 L 27 15.4 L 34 16.2" stroke="#fff6c2" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.9" />
      <circle cx="18.5" cy="23" r="2.6" fill="#fff" opacity="0.65" />
    </svg>
  )
}

/** 白色描边星星（飘浮在结算页的发光星） */
export function GlowStar({ size = 40, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} style={style} aria-hidden focusable="false">
      <path
        d="M24 5.5 C 25.5 5.5, 26.8 6.4, 27.4 7.8 L 30.8 15.4 L 39.2 16.4 C 42.4 16.8, 43.5 20.4, 41.2 22.6 L 34.9 28.6 L 36.5 37 C 37.1 40.2, 34 42.4, 31.2 40.8 L 24 36.9 L 16.8 40.8 C 14 42.4, 10.9 40.2, 11.5 37 L 13.1 28.6 L 6.8 22.6 C 4.5 20.4, 5.6 16.8, 8.8 16.4 L 17.2 15.4 L 20.6 7.8 C 21.2 6.4, 22.5 5.5, 24 5.5 Z"
        fill="#ffe34f"
        stroke="#fffbe8"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M19 19.5 C 20.5 17.5, 22.5 15.5, 23.5 12.5" stroke="#fff7b8" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/** 线描喇叭：安静的重听入口用，颜色跟随 currentColor，不再用大白块抢视线 */
export function ReplaySpeakerIcon({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} style={style} aria-hidden focusable="false">
      <path d="M5 12.2 H 9.6 L 15.8 6.8 C 16.8 5.9, 18.4 6.6, 18.4 8 V 24 C 18.4 25.4, 16.8 26.1, 15.8 25.2 L 9.6 19.8 H 5 C 4.2 19.8, 3.6 19.2, 3.6 18.4 V 13.6 C 3.6 12.8, 4.2 12.2, 5 12.2 Z" fill="currentColor" />
      <path d="M21.8 11.4 C 23.6 13.2, 24.5 14.9, 24.5 16 C 24.5 17.1, 23.6 18.8, 21.8 20.6" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <path d="M25.2 8 C 28 10.6, 29.4 13.3, 29.4 16 C 29.4 18.7, 28 21.4, 25.2 24" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.9" />
    </svg>
  )
}

/** 暂停图标：两条奶油色竖条 */
export function PauseGlyph({ size = 22, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style} aria-hidden focusable="false">
      <rect x="5.5" y="4" width="4.6" height="16" rx="2.2" fill="#fff8e8" />
      <rect x="13.9" y="4" width="4.6" height="16" rx="2.2" fill="#fff8e8" />
    </svg>
  )
}

/** 返回箭头：奶油色圆润箭头 */
export function BackArrow({ size = 26, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} style={style} aria-hidden focusable="false">
      <path d="M15.2 6.6 L 6.2 15.4 C 5.4 16.2, 5.4 17.4, 6.2 18.2 L 15.2 27" stroke="#fff8e8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M7.6 16.8 H 25.4" stroke="#fff8e8" strokeWidth="5" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/** 石头上的挂锁 */
export function LockGlyph({ size = 40, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 56" className={className} style={style} aria-hidden focusable="false">
      <path d="M13 25 V 18 C 13 11, 17.9 6, 24 6 C 30.1 6, 35 11, 35 18 V 25" stroke="#eef3f8" strokeWidth="6.5" strokeLinecap="round" fill="none" />
      <rect x="8" y="23" width="32" height="27" rx="7" fill="#f4f8fc" />
      <rect x="8" y="23" width="32" height="27" rx="7" fill="none" stroke="#cfd9e3" strokeWidth="2" />
      <circle cx="24" cy="34" r="4.2" fill="#8a97a5" />
      <rect x="22" y="36" width="4" height="8" rx="2" fill="#8a97a5" />
    </svg>
  )
}

/** 章节木牌上的小树 */
export function TreeGlyph({ size = 30, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 44" className={className} style={style} aria-hidden focusable="false">
      <path d="M19 40 V 27 H 22 V 40 Z" fill="#8a5228" />
      <path d="M20 4 C 26 10, 32 16, 34 22 C 35 25, 33 27, 30 27 H 10 C 7 27, 5 25, 6 22 C 8 16, 14 10, 20 4 Z" fill="#4f9f3a" />
      <path d="M20 4 C 24 9, 28 13, 31 18 C 26 16, 22 17, 20 20 C 18 17, 14 16, 9 18 C 12 13, 16 9, 20 4 Z" fill="#74c94c" />
      <ellipse cx="20" cy="38" rx="9" ry="3.2" fill="#4f9f3a" />
    </svg>
  )
}

/** 打开的书本（Logo 右上角） */
export function BookGlyph({ size = 44, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 48" className={className} style={style} aria-hidden focusable="false">
      <path d="M6 12 C 14 9, 22 10, 28 14 V 40 C 22 36, 14 35, 6 38 Z" fill="#fffaf0" stroke="#3f8fb8" strokeWidth="3" strokeLinejoin="round" />
      <path d="M50 12 C 42 9, 34 10, 28 14 V 40 C 34 36, 42 35, 50 38 Z" fill="#eaf7ff" stroke="#3f8fb8" strokeWidth="3" strokeLinejoin="round" />
      <path d="M28 14 V 40" stroke="#3f8fb8" strokeWidth="3" strokeLinecap="round" />
      <path d="M11 18 C 15 17, 19 17, 23 19 M11 24 C 15 23, 19 23, 23 25 M33 19 C 37 17, 41 17, 45 18 M33 25 C 37 23, 41 23, 45 24" stroke="#8fc6de" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/** 柱状图（学习报告按钮） */
export function ChartGlyph({ size = 22, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style} aria-hidden focusable="false">
      <rect x="3.5" y="12" width="4.6" height="8.5" rx="1.6" fill="currentColor" />
      <rect x="9.7" y="7" width="4.6" height="13.5" rx="1.6" fill="currentColor" />
      <rect x="15.9" y="3.5" width="4.6" height="17" rx="1.6" fill="currentColor" />
    </svg>
  )
}

/** 齿轮（设置按钮） */
export function GearGlyph({ size = 22, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style} aria-hidden focusable="false">
      <path
        d="M10.3 2.6 H 13.7 L 14.3 5.1 C 15 5.3, 15.6 5.6, 16.2 6 L 18.5 5 L 20.5 7.9 L 18.8 9.8 C 18.9 10.4, 19 11, 19 11.6 C 19 12.2, 18.9 12.8, 18.8 13.4 L 20.5 15.3 L 18.5 18.2 L 16.2 17.2 C 15.6 17.6, 15 17.9, 14.3 18.1 L 13.7 20.6 H 10.3 L 9.7 18.1 C 9 17.9, 8.4 17.6, 7.8 17.2 L 5.5 18.2 L 3.5 15.3 L 5.2 13.4 C 5.1 12.8, 5 12.2, 5 11.6 C 5 11, 5.1 10.4, 5.2 9.8 L 3.5 7.9 L 5.5 5 L 7.8 6 C 8.4 5.6, 9 5.3, 9.7 5.1 Z"
        fill="currentColor"
      />
      <circle cx="12" cy="11.6" r="2.7" fill="#fff3da" />
    </svg>
  )
}

/** 小爪印 */
export function PawGlyph({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} style={style} aria-hidden focusable="false">
      <ellipse cx="16" cy="21" rx="7.2" ry="6" fill="currentColor" />
      <ellipse cx="7.6" cy="14.4" rx="3.4" ry="4.2" transform="rotate(-22 7.6 14.4)" fill="currentColor" />
      <ellipse cx="12.6" cy="8.6" rx="3.3" ry="4.4" transform="rotate(-8 12.6 8.6)" fill="currentColor" />
      <ellipse cx="19.4" cy="8.6" rx="3.3" ry="4.4" transform="rotate(8 19.4 8.6)" fill="currentColor" />
      <ellipse cx="24.4" cy="14.4" rx="3.4" ry="4.2" transform="rotate(22 24.4 14.4)" fill="currentColor" />
    </svg>
  )
}

/** 白色对勾（绿色圆底） */
export function CheckGlyph({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" className={className} style={style} aria-hidden focusable="false">
      <circle cx="14" cy="14" r="12.5" fill="#58b93a" stroke="#fff" strokeWidth="2.6" />
      <path d="M8.4 14.4 L 12.4 18.2 L 19.8 10.2" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

/** 白色叉号（红色圆底），和 CheckGlyph 对称，用在答错的选项徽标里 */
export function CrossGlyph({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" className={className} style={style} aria-hidden focusable="false">
      <circle cx="14" cy="14" r="12.5" fill="#d8503a" stroke="#fff" strokeWidth="2.6" />
      <path d="M9.4 9.4 L 18.6 18.6 M18.6 9.4 L 9.4 18.6" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/** 白色播放三角（开始冒险 / 继续学习） */
export function PlayGlyph({ size = 26, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" className={className} style={style} aria-hidden focusable="false">
      <path d="M8 4.6 C 8 3.2, 9.5 2.4, 10.7 3.1 L 23.4 12.3 C 24.5 13.1, 24.5 14.9, 23.4 15.7 L 10.7 24.9 C 9.5 25.6, 8 24.8, 8 23.4 Z" fill="currentColor" />
    </svg>
  )
}

/** 麦克风图标 */
export function MicGlyph({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" className={className} style={style} aria-hidden focusable="false">
      <rect x="9.5" y="3.5" width="9" height="13.5" rx="4.5" fill="currentColor" />
      <path d="M6 13.4 C 6 17.8, 9.6 21.2, 14 21.2 C 18.4 21.2, 22 17.8, 22 13.4" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <path d="M14 21.4 V 25" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M9.8 25 H 18.2" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  )
}

/** 写字卡片上的小手：食指指向汉字 */
export function HandPointer({ size = 90, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" className={className} style={style} aria-hidden focusable="false">
      <defs>
        <linearGradient id="ss-hand-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe2b4" />
          <stop offset="55%" stopColor="#ffc27c" />
          <stop offset="100%" stopColor="#f09a4b" />
        </linearGradient>
      </defs>
      {/* 手掌 + 食指 */}
      <path
        d="M40 12 C 43 6, 53 6, 55 13 L 58 38 C 60 36, 64 35, 67 37 C 71 39, 72 43, 72 46 C 75 45, 80 46, 82 50 C 84 53, 84 57, 83 60 C 87 60, 91 63, 91 68 C 91 78, 84 86, 72 88 C 60 90, 46 88, 36 80 C 27 73, 22 62, 24 52 C 25 47, 30 45, 34 48 L 38 51 Z"
        fill="url(#ss-hand-grad)"
        stroke="#a35a1c"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      {/* 手指分隔线 */}
      <path d="M58 38 C 58 42, 58 45, 57 49 M 72 46 C 71 50, 70 53, 68 56 M 83 60 C 80 62, 77 64, 74 65" stroke="#c4762e" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.75" />
      {/* 袖口 */}
      <path d="M 84 70 C 90 74, 93 82, 90 90 L 72 94 C 68 90, 66 86, 66 82 C 72 86, 79 80, 84 70 Z" fill="#f28a2e" stroke="#a35a1c" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}

/** 小狐狸头像徽章（家长中心按钮用） */
export function FoxHeadGlyph({ size = 30, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} style={style} aria-hidden focusable="false">
      <path d="M11 20 L 7 7 L 19 12 Z" fill="#f58a2a" />
      <path d="M7 7 L 10 7 L 13 10 L 9 12 Z" fill="#6b3a1c" />
      <path d="M37 20 L 41 7 L 29 12 Z" fill="#f58a2a" />
      <path d="M41 7 L 38 7 L 35 10 L 39 12 Z" fill="#6b3a1c" />
      <path d="M24 10 C 34 10, 42 17, 42 26 C 42 34, 34 41, 24 41 C 14 41, 6 34, 6 26 C 6 17, 14 10, 24 10 Z" fill="#f98b2b" />
      <path d="M9 27 C 13 26, 17 28, 20 31 C 22 28, 26 28, 28 31 C 31 28, 35 26, 39 27 C 38 35, 32 41, 24 41 C 16 41, 10 35, 9 27 Z" fill="#ffeacb" />
      <ellipse cx="17" cy="25" rx="3.6" ry="4.4" fill="#3a2214" />
      <ellipse cx="31" cy="25" rx="3.6" ry="4.4" fill="#3a2214" />
      <circle cx="16" cy="23.4" r="1.3" fill="#fff" />
      <circle cx="30" cy="23.4" r="1.3" fill="#fff" />
      <path d="M22 30 Q 24 28.4 26 30 Q 26 32.4 24 33 Q 22 32.4 22 30 Z" fill="#3a2214" />
    </svg>
  )
}
