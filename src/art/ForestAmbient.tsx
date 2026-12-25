import type { CSSProperties } from 'react'

export type AmbientVariant = 'home' | 'map' | 'lesson' | 'result'

interface ForestAmbientProps {
  variant?: AmbientVariant
}

const SPECKS = [
  { left: '8%', top: '28%', size: 5, delay: 0, duration: 7.2 },
  { left: '16%', top: '66%', size: 4, delay: 1.1, duration: 8.4 },
  { left: '29%', top: '18%', size: 6, delay: 2.3, duration: 9.1 },
  { left: '38%', top: '74%', size: 4, delay: 0.7, duration: 7.8 },
  { left: '48%', top: '40%', size: 5, delay: 3.2, duration: 8.8 },
  { left: '58%', top: '80%', size: 4, delay: 1.8, duration: 9.6 },
  { left: '67%', top: '24%', size: 6, delay: 2.7, duration: 7.4 },
  { left: '76%', top: '58%', size: 5, delay: 0.3, duration: 8.2 },
  { left: '86%', top: '34%', size: 4, delay: 3.8, duration: 9.3 },
  { left: '93%', top: '72%', size: 5, delay: 2.1, duration: 7.9 },
] as const

const LEAVES = [
  { left: '5%', top: '18%', rotate: -24, delay: 0 },
  { left: '22%', top: '8%', rotate: 18, delay: 2.4 },
  { left: '43%', top: '14%', rotate: -12, delay: 5.1 },
  { left: '64%', top: '6%', rotate: 26, delay: 1.3 },
  { left: '82%', top: '16%', rotate: -30, delay: 4.2 },
] as const

/** 每个森林场景共用的一层轻氛围：暖光、斜束、光点和飘叶 */
export function ForestAmbient({ variant = 'lesson' }: ForestAmbientProps) {
  return (
    <div className={`ss-ambient ss-ambient--${variant}`} aria-hidden>
      <span className="ss-ambient-sun" />
      <span className="ss-ambient-beam ss-ambient-beam--left" />
      <span className="ss-ambient-beam ss-ambient-beam--right" />
      {SPECKS.map((speck, i) => (
        <span
          key={`speck-${i}`}
          className="ss-ambient-speck"
          style={
            {
              left: speck.left,
              top: speck.top,
              '--speck-size': speck.size,
              '--speck-delay': `${speck.delay}s`,
              '--speck-duration': `${speck.duration}s`,
            } as CSSProperties
          }
        />
      ))}
      {LEAVES.map((leaf, i) => (
        <span
          key={`leaf-${i}`}
          className="ss-ambient-leaf"
          style={
            {
              left: leaf.left,
              top: leaf.top,
              '--leaf-rotate': `${leaf.rotate}deg`,
              '--leaf-delay': `${leaf.delay}s`,
            } as CSSProperties
          }
        />
      ))}
      <svg className="ss-ambient-foreground" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMax slice" focusable="false">
        <g opacity="0.58" style={{ filter: 'blur(1.5px)' }}>
          <path d="M0 690 C 52 610, 152 592, 252 642 C 206 665, 152 704, 118 744 L 0 744 Z" fill="#3f9438" />
          <path d="M34 706 C 88 640, 174 636, 240 674 C 176 690, 120 724, 86 756 L 0 756 Z" fill="#5fb447" />
          <path d="M1280 682 C 1216 602, 1116 592, 1022 640 C 1074 666, 1136 704, 1168 744 L 1280 744 Z" fill="#3f9438" />
          <path d="M1242 704 C 1190 642, 1104 638, 1040 674 C 1104 692, 1158 724, 1194 756 L 1280 756 Z" fill="#5fb447" />
          <path d="M0 724 C 84 692, 172 690, 248 714 C 170 726, 92 748, 32 772 L 0 772 Z" fill="#2f7d31" />
          <path d="M1280 718 C 1198 688, 1110 688, 1030 714 C 1108 728, 1182 748, 1240 772 L 1280 772 Z" fill="#2f7d31" />
        </g>
      </svg>
    </div>
  )
}
