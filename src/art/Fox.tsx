import { useId, type CSSProperties } from 'react'

export type FoxPose = 'wave' | 'happy' | 'point' | 'cheer' | 'look'

interface FoxProps {
  pose?: FoxPose
  className?: string
  style?: CSSProperties
}

/** 绿围巾小狐狸向导：四种正面姿势（挥手 / 开心 / 指路 / 欢呼）和一种侧身看苹果树的姿势 */
export function Fox({ pose = 'wave', className, style }: FoxProps) {
  if (pose === 'look') return <FoxLook className={className} style={style} />
  return <FoxFront pose={pose} className={className} style={style} />
}

function useFoxDefs() {
  const uid = useId().replace(/:/g, '')
  const id = (name: string): string => `ss-fox-${name}-${uid}`
  return { id }
}

function FoxDefs({ id }: { id: (name: string) => string }) {
  return (
    <defs>
      <linearGradient id={id('fur')} x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor="#ffab52" />
        <stop offset="45%" stopColor="#f98c2c" />
        <stop offset="100%" stopColor="#e06f16" />
      </linearGradient>
      <linearGradient id={id('cream')} x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stopColor="#fff5e2" />
        <stop offset="70%" stopColor="#ffe9c9" />
        <stop offset="100%" stopColor="#f6d2a4" />
      </linearGradient>
      <linearGradient id={id('scarf')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7cc94f" />
        <stop offset="55%" stopColor="#57a538" />
        <stop offset="100%" stopColor="#3d852b" />
      </linearGradient>
      <radialGradient id={id('gold')} cx="36%" cy="30%" r="75%">
        <stop offset="0%" stopColor="#fff0a6" />
        <stop offset="45%" stopColor="#f9c62f" />
        <stop offset="100%" stopColor="#d38c12" />
      </radialGradient>
      <linearGradient id={id('bag')} x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stopColor="#b97038" />
        <stop offset="100%" stopColor="#8a4c25" />
      </linearGradient>
      <radialGradient id={id('eye')} cx="42%" cy="34%" r="75%">
        <stop offset="0%" stopColor="#5a3620" />
        <stop offset="60%" stopColor="#3a2214" />
        <stop offset="100%" stopColor="#24130b" />
      </radialGradient>
    </defs>
  )
}

function Tail({ id }: { id: (name: string) => string }) {
  return (
    <g>
      <path
        d="M160 318 C 132 356, 80 370, 44 344 C 10 318, 2 266, 26 230 C 42 206, 70 196, 94 204 C 74 224, 66 256, 84 284 C 100 308, 130 318, 160 320 Z"
        fill={`url(#${id('fur')})`}
      />
      <path
        d="M26 230 C 42 206, 70 196, 94 204 C 83 216, 75 232, 72 250 C 54 244, 34 248, 22 266 C 18 252, 20 240, 26 230 Z"
        fill={`url(#${id('cream')})`}
      />
    </g>
  )
}

function Legs({ id }: { id: (name: string) => string }) {
  return (
    <g>
      <path d="M150 390 C 140 416, 142 442, 156 454 C 172 464, 194 458, 198 442 L 202 390 Z" fill={`url(#${id('fur')})`} />
      <path d="M212 390 L 216 442 C 220 458, 242 464, 258 454 C 272 442, 274 416, 264 390 Z" fill={`url(#${id('fur')})`} />
      <ellipse cx="172" cy="454" rx="29" ry="13" fill="#6b3a1c" />
      <ellipse cx="246" cy="454" rx="29" ry="13" fill="#6b3a1c" />
    </g>
  )
}

function CheerLegs({ id }: { id: (name: string) => string }) {
  return (
    <g>
      <path d="M172 408 C 150 420, 138 444, 148 458 C 160 472, 184 462, 200 440 Z" fill={`url(#${id('fur')})`} />
      <path d="M250 408 C 272 420, 284 444, 274 458 C 262 472, 238 462, 222 440 Z" fill={`url(#${id('fur')})`} />
      <ellipse cx="150" cy="462" rx="25" ry="11" transform="rotate(-32 150 462)" fill="#6b3a1c" />
      <ellipse cx="272" cy="462" rx="25" ry="11" transform="rotate(32 272 462)" fill="#6b3a1c" />
    </g>
  )
}

function Body({ id }: { id: (name: string) => string }) {
  return (
    <g>
      <path
        d="M150 250 C 118 278, 112 344, 130 398 C 144 438, 180 448, 210 448 C 242 448, 278 436, 292 396 C 306 348, 296 280, 266 252 C 238 232, 180 232, 150 250 Z"
        fill={`url(#${id('fur')})`}
      />
      <ellipse cx="212" cy="368" rx="54" ry="68" fill={`url(#${id('cream')})`} />
    </g>
  )
}

function ScarfAndBag({ id }: { id: (name: string) => string }) {
  return (
    <g>
      {/* 围巾垂下的尾端 */}
      <path d="M264 284 C 280 302, 292 334, 288 362 C 280 364, 270 356, 262 344 C 264 324, 258 302, 248 290 Z" fill="#3f8a2c" />
      <path d="M272 312 C 278 322, 282 334, 282 346" stroke="#2f6d22" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5" />
      {/* 围巾 */}
      <path
        d="M136 250 C 164 274, 250 278, 288 248 C 294 258, 296 272, 292 282 C 254 306, 164 304, 130 276 C 130 266, 132 256, 136 250 Z"
        fill={`url(#${id('scarf')})`}
      />
      <path d="M158 270 C 186 286, 236 288, 270 268" stroke="#2f6d22" strokeWidth="4" fill="none" opacity="0.4" strokeLinecap="round" />
      {/* 挎包背带 */}
      <path d="M150 264 C 180 308, 226 346, 268 368" stroke="#8a4f27" strokeWidth="12" fill="none" strokeLinecap="round" />
      {/* 挎包 */}
      <rect x="232" y="344" width="72" height="60" rx="16" fill={`url(#${id('bag')})`} stroke="#6b3a1c" strokeWidth="3.5" />
      <path d="M232 364 C 242 344, 294 344, 304 364 L 304 380 C 286 392, 250 392, 232 380 Z" fill="#b06a35" stroke="#6b3a1c" strokeWidth="3" />
      <circle cx="268" cy="380" r="8" fill={`url(#${id('gold')})`} stroke="#b77a10" strokeWidth="2" />
      {/* 围巾金扣 */}
      <circle cx="212" cy="288" r="18" fill={`url(#${id('gold')})`} stroke="#c98a10" strokeWidth="3" />
      <circle cx="212" cy="288" r="10.5" fill="none" stroke="#d99a1c" strokeWidth="2.4" />
      <ellipse cx="206" cy="281" rx="5" ry="3" fill="#fff" opacity="0.6" />
    </g>
  )
}

function Paw({ x, y, rotate }: { x: number; y: number; rotate: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <ellipse cx="0" cy="0" rx="25" ry="23" fill="#f98b2b" />
      <ellipse cx="-18" cy="-12" rx="9" ry="13" transform="rotate(-28 -18 -12)" fill="#f98b2b" />
      <ellipse cx="-4" cy="-21" rx="9" ry="14" fill="#f98b2b" />
      <ellipse cx="11" cy="-18" rx="9" ry="13" transform="rotate(20 11 -18)" fill="#f98b2b" />
      <ellipse cx="2" cy="3" rx="12" ry="11" fill="#ffd9a8" opacity="0.9" />
    </g>
  )
}

function Arms({ pose, id }: { pose: Exclude<FoxPose, 'look'>; id: (name: string) => string }) {
  if (pose === 'cheer') {
    return (
      <g>
        <path d="M142 276 C 112 260, 86 232, 74 202" stroke={`url(#${id('fur')})`} strokeWidth="34" strokeLinecap="round" fill="none" />
        <Paw x={66} y={190} rotate={-34} />
        <path d="M278 276 C 308 260, 334 232, 346 202" stroke={`url(#${id('fur')})`} strokeWidth="34" strokeLinecap="round" fill="none" />
        <Paw x={354} y={190} rotate={34} />
      </g>
    )
  }
  if (pose === 'point') {
    return (
      <g>
        <path d="M142 276 C 114 296, 102 330, 108 362" stroke={`url(#${id('fur')})`} strokeWidth="34" strokeLinecap="round" fill="none" />
        <circle cx="110" cy="370" r="21" fill="#f98b2b" />
        <path d="M274 282 C 304 278, 328 264, 346 248" stroke={`url(#${id('fur')})`} strokeWidth="32" strokeLinecap="round" fill="none" />
        <g transform="translate(352 242) rotate(-24)">
          <ellipse cx="0" cy="0" rx="22" ry="20" fill="#f98b2b" />
          <ellipse cx="24" cy="-7" rx="18" ry="8.5" fill="#f98b2b" />
          <ellipse cx="-2" cy="4" rx="11" ry="9" fill="#ffd9a8" opacity="0.9" />
        </g>
      </g>
    )
  }
  // wave / happy：右手举起挥手，左手自然下垂
  return (
    <g>
      <path d="M142 276 C 114 296, 102 330, 108 362" stroke={`url(#${id('fur')})`} strokeWidth="34" strokeLinecap="round" fill="none" />
      <circle cx="110" cy="370" r="21" fill="#f98b2b" />
      <path d="M272 280 C 302 268, 328 242, 340 212" stroke={`url(#${id('fur')})`} strokeWidth="34" strokeLinecap="round" fill="none" />
      <Paw x={344} y={200} rotate={18} />
    </g>
  )
}

function Head({ id, happy, bigMouth = false }: { id: (name: string) => string; happy: boolean; bigMouth?: boolean }) {
  const eye = `url(#${id('eye')})`
  const cream = `url(#${id('cream')})`
  return (
    <g>
      {/* 耳朵 */}
      <path d="M98 116 C 76 70, 72 28, 90 10 C 122 16, 156 44, 174 84 Z" fill={`url(#${id('fur')})`} />
      <path d="M112 104 C 98 74, 94 46, 102 30 C 124 40, 146 60, 158 86 Z" fill="#ffd3a6" />
      <path d="M90 10 C 98 8, 108 10, 118 15 C 106 24, 99 36, 96 52 C 84 44, 76 30, 78 16 Z" fill="#6b3a1c" />
      <path d="M322 116 C 344 70, 348 28, 330 10 C 298 16, 264 44, 246 84 Z" fill={`url(#${id('fur')})`} />
      <path d="M308 104 C 322 74, 326 46, 318 30 C 296 40, 274 60, 262 86 Z" fill="#ffd3a6" />
      <path d="M330 10 C 322 8, 312 10, 302 15 C 314 24, 321 36, 324 52 C 336 44, 344 30, 342 16 Z" fill="#6b3a1c" />
      {/* 头 */}
      <path
        d="M210 58 C 280 58, 334 102, 336 164 C 338 214, 302 250, 256 258 C 232 262, 188 262, 164 258 C 118 250, 82 214, 84 164 C 86 102, 140 58, 210 58 Z"
        fill={`url(#${id('fur')})`}
      />
      <ellipse cx="184" cy="86" rx="46" ry="15" transform="rotate(-14 184 86)" fill="#ffc37a" opacity="0.45" />
      {/* 脸颊蓬毛 */}
      <path d="M116 196 L 88 204 L 118 212 L 100 224 L 128 228 Z" fill={cream} />
      <path d="M304 196 L 332 204 L 302 212 L 320 224 L 292 228 Z" fill={cream} />
      {/* 奶油色下半脸 */}
      <path
        d="M110 190 C 126 180, 150 188, 166 204 C 182 190, 238 190, 254 204 C 270 188, 294 180, 310 190 C 308 224, 284 250, 248 258 C 228 262, 192 262, 172 258 C 136 250, 112 224, 110 190 Z"
        fill={cream}
      />
      {/* 腮红 */}
      <ellipse cx="140" cy="196" rx="13" ry="7" fill="#ff9a7a" opacity="0.3" />
      <ellipse cx="280" cy="196" rx="13" ry="7" fill="#ff9a7a" opacity="0.3" />
      {/* 眉毛 */}
      <path d="M140 112 C 150 102, 170 100, 184 108" stroke="#c2641a" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M280 112 C 270 102, 250 100, 236 108" stroke="#c2641a" strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* 眼睛 */}
      {happy ? (
        <>
          <path d="M138 162 C 146 138, 178 138, 186 162" stroke="#3a2214" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M234 162 C 242 138, 274 138, 282 162" stroke="#3a2214" strokeWidth="9" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <ellipse cx="162" cy="154" rx="22" ry="27" fill={eye} />
          <ellipse cx="160" cy="163" rx="14" ry="15" fill="#6a3d1e" opacity="0.85" />
          <circle cx="154" cy="143" r="8" fill="#fff" />
          <circle cx="171" cy="166" r="3.4" fill="#fff" opacity="0.85" />
          <ellipse cx="258" cy="154" rx="22" ry="27" fill={eye} />
          <ellipse cx="256" cy="163" rx="14" ry="15" fill="#6a3d1e" opacity="0.85" />
          <circle cx="250" cy="143" r="8" fill="#fff" />
          <circle cx="267" cy="166" r="3.4" fill="#fff" opacity="0.85" />
        </>
      )}
      {/* 鼻子 */}
      <path d="M196 184 C 200 178, 220 178, 224 184 C 226 191, 217 198, 210 198 C 203 198, 194 191, 196 184 Z" fill="#3a2214" />
      <ellipse cx="204" cy="184" rx="4" ry="2" fill="#fff" opacity="0.5" />
      {/* 嘴 */}
      <path d="M210 198 L 210 208" stroke="#3a2214" strokeWidth="4" strokeLinecap="round" />
      <path
        d={bigMouth ? 'M166 208 C 188 218, 232 218, 254 208 C 248 244, 230 256, 210 256 C 190 256, 172 244, 166 208 Z' : 'M172 210 C 190 218, 230 218, 248 210 C 242 240, 227 250, 210 250 C 193 250, 178 240, 172 210 Z'}
        fill="#7a2b1c"
      />
      <path
        d={bigMouth ? 'M188 240 C 198 222, 222 222, 232 240 C 224 253, 196 253, 188 240 Z' : 'M190 238 C 200 222, 220 222, 230 238 C 222 249, 198 249, 190 238 Z'}
        fill="#ff8f7c"
      />
    </g>
  )
}

function FoxFront({ pose, className, style }: { pose: Exclude<FoxPose, 'look'>; className?: string; style?: CSSProperties }) {
  const { id } = useFoxDefs()
  const happy = pose === 'happy' || pose === 'cheer'
  return (
    <svg className={className} style={style} viewBox="0 0 420 490" aria-hidden focusable="false">
      <FoxDefs id={id} />
      <g transform={pose === 'cheer' ? 'translate(0 -14)' : undefined}>
        <Tail id={id} />
        {pose === 'cheer' ? <CheerLegs id={id} /> : <Legs id={id} />}
        <Body id={id} />
        <Arms pose={pose} id={id} />
        <ScarfAndBag id={id} />
        <Head id={id} happy={happy} bigMouth={pose === 'cheer'} />
      </g>
    </svg>
  )
}

/** 侧身望着苹果树的姿势（玩环节） */
function FoxLook({ className, style }: { className?: string; style?: CSSProperties }) {
  const { id } = useFoxDefs()
  const cream = `url(#${id('cream')})`
  return (
    <svg className={className} style={style} viewBox="0 0 440 490" aria-hidden focusable="false">
      <FoxDefs id={id} />
      {/* 大尾巴 */}
      <path
        d="M152 330 C 120 368, 62 374, 30 342 C 0 312, 6 258, 42 230 C 58 218, 80 216, 96 224 C 76 242, 70 272, 88 296 C 104 316, 130 324, 158 322 Z"
        fill={`url(#${id('fur')})`}
      />
      <path
        d="M42 230 C 58 218, 80 216, 96 224 C 84 236, 76 252, 74 270 C 58 264, 40 270, 28 286 C 20 266, 26 244, 42 230 Z"
        fill={cream}
      />
      {/* 腿和脚 */}
      <path d="M166 398 C 158 424, 160 446, 174 456 C 190 464, 210 454, 214 436 L 220 398 Z" fill={`url(#${id('fur')})`} />
      <path d="M236 398 L 240 440 C 244 456, 266 462, 282 452 C 294 442, 296 418, 288 398 Z" fill={`url(#${id('fur')})`} />
      <ellipse cx="190" cy="456" rx="28" ry="12" fill="#6b3a1c" />
      <ellipse cx="268" cy="454" rx="28" ry="12" fill="#6b3a1c" />
      {/* 身体 */}
      <path
        d="M164 254 C 130 284, 126 346, 144 398 C 158 436, 194 448, 226 446 C 260 444, 292 426, 300 388 C 310 340, 296 280, 264 252 C 236 232, 190 234, 164 254 Z"
        fill={`url(#${id('fur')})`}
      />
      <path
        d="M286 304 C 304 336, 306 374, 292 402 C 280 424, 260 436, 244 440 C 266 420, 280 388, 282 356 C 283 338, 284 320, 286 304 Z"
        fill={cream}
      />
      {/* 挎包 */}
      <path d="M276 272 C 242 304, 198 330, 168 350" stroke="#8a4f27" strokeWidth="12" fill="none" strokeLinecap="round" />
      <rect x="134" y="340" width="78" height="62" rx="16" fill={`url(#${id('bag')})`} stroke="#6b3a1c" strokeWidth="3.5" />
      <path d="M134 360 C 146 340, 200 340, 212 360 L 212 376 C 192 390, 154 390, 134 376 Z" fill="#b06a35" stroke="#6b3a1c" strokeWidth="3" />
      <circle cx="173" cy="378" r="8" fill={`url(#${id('gold')})`} stroke="#b77a10" strokeWidth="2" />
      {/* 围巾 */}
      <path d="M168 280 C 156 300, 148 328, 152 352 L 180 342 C 176 320, 182 300, 190 288 Z" fill="#3f8a2c" />
      <path
        d="M156 250 C 190 276, 262 274, 296 244 C 302 254, 304 268, 298 280 C 264 302, 190 302, 152 278 C 150 268, 152 258, 156 250 Z"
        fill={`url(#${id('scarf')})`}
      />
      <circle cx="236" cy="288" r="17" fill={`url(#${id('gold')})`} stroke="#c98a10" strokeWidth="3" />
      <ellipse cx="230" cy="282" rx="4.5" ry="2.6" fill="#fff" opacity="0.6" />
      {/* 手臂 */}
      <path d="M284 292 C 308 302, 324 322, 326 346" stroke={`url(#${id('fur')})`} strokeWidth="32" strokeLinecap="round" fill="none" />
      <circle cx="327" cy="354" r="19" fill="#f98b2b" />
      {/* 耳朵 */}
      <path d="M194 96 C 176 68, 168 38, 178 24 C 204 28, 230 48, 244 76 Z" fill={`url(#${id('fur')})`} />
      <path d="M186 86 C 176 66, 174 48, 180 36 C 196 42, 212 54, 222 72 Z" fill="#ffd3a6" />
      <path d="M246 70 C 232 40, 226 14, 236 4 C 262 8, 290 28, 304 58 Z" fill={`url(#${id('fur')})`} />
      <path d="M248 62 C 240 40, 238 24, 242 14 C 258 20, 276 34, 286 52 Z" fill="#ffd3a6" />
      <path d="M236 4 C 244 4, 250 7, 256 11 C 248 18, 243 28, 240 38 C 232 30, 228 18, 230 10 Z" fill="#6b3a1c" />
      {/* 头 */}
      <path
        d="M276 64 C 336 64, 378 106, 378 160 C 378 198, 360 226, 336 238 C 320 246, 300 252, 278 254 C 226 260, 178 234, 170 186 C 162 136, 202 76, 276 64 Z"
        fill={`url(#${id('fur')})`}
      />
      {/* 脸颊和口鼻 */}
      <path
        d="M256 178 C 280 188, 304 196, 324 202 C 338 180, 362 168, 386 178 C 404 188, 404 212, 382 224 C 358 236, 326 236, 302 226 C 280 230, 260 216, 252 198 C 249 189, 251 181, 256 178 Z"
        fill={cream}
      />
      {/* 鼻子与嘴 */}
      <ellipse cx="390" cy="186" rx="9.5" ry="7.5" fill="#3a2214" />
      <ellipse cx="387" cy="183" rx="3" ry="1.8" fill="#fff" opacity="0.5" />
      <path d="M350 208 C 362 220, 380 218, 388 204 C 386 224, 366 230, 346 216 Z" fill="#7a2b1c" />
      {/* 眼睛 */}
      <ellipse cx="318" cy="140" rx="20" ry="25" fill={`url(#${id('eye')})`} />
      <ellipse cx="320" cy="148" rx="12" ry="13" fill="#6a3d1e" opacity="0.85" />
      <circle cx="325" cy="130" r="7.5" fill="#fff" />
      <circle cx="310" cy="150" r="3" fill="#fff" opacity="0.85" />
      <path d="M296 104 C 306 96, 324 96, 336 106" stroke="#c2641a" strokeWidth="7" strokeLinecap="round" fill="none" />
      <ellipse cx="270" cy="186" rx="14" ry="7" fill="#ff9a7a" opacity="0.28" />
    </svg>
  )
}
