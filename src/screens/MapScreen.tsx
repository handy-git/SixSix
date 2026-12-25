import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { MapBackdrop } from '@/art/backgrounds'
import { Fox } from '@/art/Fox'
import { ForestAmbient } from '@/art/ForestAmbient'
import { BackArrow, LockGlyph, SpeakerIcon, StarIcon, TreeGlyph } from '@/art/icons'
import { useAppStore } from '@/store/useAppStore'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { StageShell } from '@/ui/StageShell'

/** 未开放关卡的带锁石台占位数量（不伪造其他开放汉字） */
const LOCKED_PLACEHOLDERS = 3

/** 石台位置（左上角百分比）：按原型沿小路从左下向右上排开 */
const NODE_POSITIONS = [
  { left: '23.8%', top: '48.5%', scale: 1.08 },
  { left: '41.2%', top: '49.4%', scale: 0.92 },
  { left: '55.2%', top: '43.2%', scale: 0.82 },
  { left: '67.6%', top: '37.4%', scale: 0.72 },
] as const

/** 小路脚印：从近处石台一路走向远处城堡 */
const TRAIL_STEPS = [
  { left: '33.2%', top: '76%', rotate: -16, scale: 1 },
  { left: '36.2%', top: '72.6%', rotate: -20, scale: 0.96 },
  { left: '39.2%', top: '69.4%', rotate: -23, scale: 0.92 },
  { left: '49.6%', top: '63.2%', rotate: -19, scale: 0.86 },
  { left: '52.7%', top: '60.4%', rotate: -22, scale: 0.82 },
  { left: '55.8%', top: '57.8%', rotate: -24, scale: 0.78 },
  { left: '63.6%', top: '50.6%', rotate: -20, scale: 0.72 },
  { left: '66.2%', top: '48.4%', rotate: -23, scale: 0.68 },
] as const

function PawPrint({ size }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 44" aria-hidden focusable="false">
      <path d="M20 18 C 27 18, 33 23, 33 30 C 33 37, 27 41, 20 41 C 13 41, 7 37, 7 30 C 7 23, 13 18, 20 18 Z" fill="#fff4cf" />
      <ellipse cx="9.5" cy="14" rx="5.2" ry="6.4" fill="#fff4cf" transform="rotate(-24 9.5 14)" />
      <ellipse cx="20" cy="9.5" rx="5.4" ry="6.6" fill="#fff4cf" />
      <ellipse cx="30.5" cy="14" rx="5.2" ry="6.4" fill="#fff4cf" transform="rotate(24 30.5 14)" />
    </svg>
  )
}

function StonePedestal({ warm }: { warm: boolean }) {
  const body = warm ? '#d9d2c2' : '#b4bfca'
  const bodyDark = warm ? '#b9ae98' : '#8d99a7'
  const top = warm ? '#f6f0e2' : '#dfe6ee'
  return (
    <svg className="ss-pedestal-svg" viewBox="0 0 160 176" aria-hidden focusable="false">
      <ellipse cx="80" cy="164" rx="62" ry="15" fill="#23421c" opacity="0.28" />
      {/* 底座 */}
      <path d="M 22 142 C 22 154, 46 164, 80 164 C 114 164, 138 154, 138 142 L 138 152 C 138 164, 114 174, 80 174 C 46 174, 22 164, 22 152 Z" fill={bodyDark} />
      <ellipse cx="80" cy="142" rx="58" ry="18" fill={top} />
      {/* 柱身 */}
      <path d="M 38 84 L 122 84 L 118 138 C 118 150, 42 150, 42 138 Z" fill={body} />
      <path d="M 42 92 C 42 104, 118 104, 118 92 L 118 102 C 118 114, 42 114, 42 102 Z" fill={bodyDark} opacity="0.35" />
      <path d="M 70 108 C 78 112, 82 120, 80 130 M 104 100 C 98 106, 96 112, 98 118" stroke={bodyDark} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
      {/* 顶面 */}
      <ellipse cx="80" cy="84" rx="52" ry="17" fill={bodyDark} />
      <ellipse cx="80" cy="80" rx="52" ry="17" fill={top} />
      <ellipse cx="72" cy="76" rx="30" ry="8" fill="#fff" opacity="0.45" />
    </svg>
  )
}

function MapHalo() {
  return (
    <svg className="ss-map-halo" viewBox="0 0 220 220" aria-hidden focusable="false">
      <defs>
        <radialGradient id="ss-map-halo-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6a8" stopOpacity="0.95" />
          <stop offset="52%" stopColor="#ffe14d" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffd23e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="108" fill="url(#ss-map-halo-glow)" />
      <circle cx="110" cy="110" r="78" fill="none" stroke="#ffe45c" strokeWidth="6" opacity="0.95" />
      <circle cx="110" cy="110" r="70" fill="none" stroke="#fff8c2" strokeWidth="3" opacity="0.9" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 110 110)`}>
          <path d="M110 22 L 106 8 L 110 12 L 114 8 Z" fill="#ffe867" />
          <circle cx="110" cy="26" r="3.6" fill="#fff3a0" />
        </g>
      ))}
    </svg>
  )
}

/** 关卡详情：城堡远景、小路石台、开放关卡、带锁占位与底部详情卡 */
export function MapScreen() {
  const lessons = useAppStore((s) => s.lessons)
  const progress = useAppStore((s) => s.progress)
  const goHome = useAppStore((s) => s.goHome)
  const openLesson = useAppStore((s) => s.openLesson)
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const [hint, setHint] = useState(false)
  const hintTimer = useRef<number | null>(null)

  const lesson = lessons[0]
  const stars = lesson ? (progress[lesson.content.id]?.stars ?? 0) : 0
  const Preview = lesson?.art.preview
  const firstWord = lesson?.content.learn.words[0]?.text ?? lesson?.content.char ?? ''
  const mapLine = lesson?.content.map.line ?? ''
  const lockedLine = lesson?.content.map.lockedLine ?? '这一关还没开放'
  const mapAria = lesson?.content.map.ariaLabel ?? ''

  useEffect(
    () => () => {
      if (hintTimer.current) window.clearTimeout(hintTimer.current)
    },
    [],
  )

  const showLockedHint = (): void => {
    sfx.play('tap')
    setHint(true)
    if (hintTimer.current) window.clearTimeout(hintTimer.current)
    hintTimer.current = window.setTimeout(() => setHint(false), 2200)
  }

  const startLesson = (): void => {
    if (!lesson) return
    sfx.unlock()
    sfx.play('pop')
    void openLesson(lesson.content.id)
  }

  return (
    <StageShell scene="map" className="ss-map" backdrop={<MapBackdrop />} ambient={<ForestAmbient variant="map" />}>
      <div className="ss-map-ui">
        <button type="button" className="ss-round-btn ss-map-back" aria-label="返回首页" onClick={goHome}>
          <BackArrow size={40} />
        </button>

        <div className="ss-wood-banner ss-map-plaque">
          <TreeGlyph size={44} />
          <span>第一章：森林探险</span>
        </div>

        <Fox pose="point" className="ss-map-fox" />

        <div className="ss-bubble ss-map-bubble" role="status">
          {hint ? (
            <p>{lockedLine}</p>
          ) : (
            <p>{mapLine}</p>
          )}
        </div>

        <div className="ss-map-trail" aria-hidden>
          {TRAIL_STEPS.map((step, i) => (
            <span
              key={i}
              className="ss-map-trail-step"
              style={
                {
                  left: step.left,
                  top: step.top,
                  rotate: `${step.rotate}deg`,
                  '--trail-scale': step.scale,
                } as CSSProperties
              }
            >
              <PawPrint />
            </span>
          ))}
        </div>

        {lesson && Preview && (
          <button
            type="button"
            className="ss-map-node ss-map-node--open"
            style={
              {
                left: NODE_POSITIONS[0].left,
                top: NODE_POSITIONS[0].top,
                '--node-scale': NODE_POSITIONS[0].scale,
              } as CSSProperties
            }
            aria-label={`第 1 关：${mapAria}`}
            onClick={startLesson}
          >
            <span className="ss-map-node-art">
              <MapHalo />
              <Preview className="ss-map-node-preview" />
              <span className="ss-map-node-shine" aria-hidden>
                <span />
                <span />
                <span />
              </span>
            </span>
            <StonePedestal warm />
            <span className="ss-map-node-stars">
              {[1, 2, 3].map((n) => (
                <span
                  key={n}
                  className="ss-map-star"
                  data-earned={n <= stars ? 'true' : 'false'}
                  style={{ '--star-index': n - 1 } as CSSProperties}
                >
                  <StarIcon size={44} />
                </span>
              ))}
              {stars > 0 && <SparkleBurst playKey={`${lesson.content.id}-${stars}`} count={10} className="ss-map-star-burst" />}
            </span>
          </button>
        )}

        {Array.from({ length: LOCKED_PLACEHOLDERS }, (_, k) => {
          const index = (lesson ? 1 : 0) + k
          const pos = NODE_POSITIONS[Math.min(index, NODE_POSITIONS.length - 1)]!
          return (
            <button
              key={`locked-${index}`}
              type="button"
              className="ss-map-node ss-map-node--locked"
              data-hint={hint ? 'true' : 'false'}
              style={
                {
                  left: pos.left,
                  top: pos.top,
                  '--node-scale': pos.scale,
                } as CSSProperties
              }
              aria-label="未开放的关卡"
              onClick={showLockedHint}
            >
              <StonePedestal warm={false} />
              <span className="ss-map-node-lock">
                <LockGlyph size={62} />
              </span>
            </button>
          )
        })}

        {lesson && Preview && (
          <div
            className="ss-map-card"
            role="button"
            tabIndex={0}
            aria-label={`开始学习${firstWord}`}
            onClick={startLesson}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') startLesson()
            }}
          >
            <span className="ss-map-card-char">{lesson.content.char}</span>
            <Preview className="ss-map-card-preview" />
            <span className="ss-map-card-text">
              <span className="ss-map-card-word">{firstWord}</span>
              <span className="ss-map-card-pinyin">{lesson.content.pinyin}</span>
            </span>
            <button
              type="button"
              className="ss-orange-btn ss-map-card-speaker"
              aria-label="朗读汉字"
              onClick={(e) => {
                e.stopPropagation()
                if (!soundEnabled) return
                sfx.unlock()
                narrator.say(lesson.content.learn.speech)
              }}
            >
              <SpeakerIcon size={36} />
            </button>
          </div>
        )}
      </div>
    </StageShell>
  )
}
