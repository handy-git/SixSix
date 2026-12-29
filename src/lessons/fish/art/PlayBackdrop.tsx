import { useId } from 'react'

/** 玩环节背景：池塘水底——柔蓝光柱、水草、卵石和慢悠悠的小气泡 */
export function PlayBackdrop() {
  const uid = useId().replace(/:/g, '')
  const water = `ss-fish-bd-water-${uid}`
  const ray = `ss-fish-bd-ray-${uid}`
  const sand = `ss-fish-bd-sand-${uid}`
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <defs>
        <linearGradient id={water} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fe3f7" />
          <stop offset="45%" stopColor="#4db9e8" />
          <stop offset="100%" stopColor="#2b86c6" />
        </linearGradient>
        <linearGradient id={ray} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={sand} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9ad9c9" />
          <stop offset="100%" stopColor="#5fb8a6" />
        </linearGradient>
      </defs>

      <rect width="1280" height="720" fill={`url(#${water})`} />

      {/* 水面光柱 */}
      <g fill={`url(#${ray})`}>
        <path d="M180 0 L 260 0 L 180 360 L 110 360 Z" />
        <path d="M560 0 L 640 0 L 580 300 L 520 300 Z" opacity="0.7" />
        <path d="M940 0 L 1030 0 L 980 340 L 900 340 Z" opacity="0.85" />
      </g>

      {/* 远处小鱼剪影 */}
      <g fill="#1f6fa8" opacity="0.28">
        <path d="M230 190 C 250 176, 280 176, 298 190 C 280 204, 250 204, 230 190 Z" />
        <path d="M228 190 L 212 178 L 212 202 Z" />
        <path d="M1010 150 C 1030 136, 1060 136, 1078 150 C 1060 164, 1030 164, 1010 150 Z" />
        <path d="M1008 150 L 992 138 L 992 162 Z" />
      </g>

      {/* 气泡 */}
      <g fill="none" stroke="#e8fbff" strokeOpacity="0.65" strokeWidth="3">
        <circle cx="120" cy="300" r="10" />
        <circle cx="132" cy="252" r="7" />
        <circle cx="1090" cy="280" r="9" />
        <circle cx="1078" cy="236" r="6" />
        <circle cx="700" cy="180" r="8" />
      </g>

      {/* 水底沙地 */}
      <path d="M0 560 C 220 536, 480 548, 700 564 C 920 544, 1120 552, 1280 560 L 1280 720 L 0 720 Z" fill={`url(#${sand})`} />

      {/* 水草 */}
      <g stroke="#3f9c63" strokeWidth="9" strokeLinecap="round" fill="none">
        <path d="M86 700 C 80 650, 92 610, 80 570" />
        <path d="M116 700 C 124 656, 110 620, 126 584" />
        <path d="M1196 700 C 1190 650, 1202 614, 1192 576" />
        <path d="M1166 700 C 1174 660, 1162 628, 1176 596" />
      </g>
      <g stroke="#57b977" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M150 700 C 156 664, 148 636, 158 610" />
        <path d="M1140 700 C 1146 668, 1138 640, 1148 616" />
      </g>

      {/* 卵石 */}
      <g fill="#d7c8a8" opacity="0.9">
        <ellipse cx="250" cy="688" rx="26" ry="12" />
        <ellipse cx="330" cy="700" rx="18" ry="9" />
        <ellipse cx="960" cy="696" rx="24" ry="11" />
        <ellipse cx="1040" cy="686" rx="16" ry="8" />
      </g>
    </svg>
  )
}
