import type { CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { GlowStar, PlayGlyph, SpeakerIcon } from '@/art/icons'
import type { ResultState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'

const RESULT_STARS = [
  { left: '21%', top: '28%', size: 74, delay: 0 },
  { left: '30%', top: '44%', size: 44, delay: 0.6 },
  { left: '17%', top: '55%', size: 58, delay: 1.1 },
  { left: '27%', top: '69%', size: 62, delay: 0.3 },
  { left: '76%', top: '27%', size: 66, delay: 0.9 },
  { left: '68%', top: '42%', size: 40, delay: 0.2 },
  { left: '80%', top: '55%', size: 58, delay: 1.4 },
  { left: '71%', top: '70%', size: 64, delay: 0.7 },
] as const

function ResultSunburst() {
  return (
    <svg className="ss-result-sun" viewBox="0 0 600 600" aria-hidden focusable="false">
      <defs>
        <radialGradient id="ss-result-sun-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fffbe0" stopOpacity="1" />
          <stop offset="34%" stopColor="#fff09a" stopOpacity="0.95" />
          <stop offset="66%" stopColor="#ffe066" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffd84d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="300" r="290" fill="url(#ss-result-sun-glow)" />
      <g className="ss-result-rays">
        {Array.from({ length: 20 }, (_, i) => (
          <path
            key={i}
            d="M300 300 L 288 12 L 312 12 Z"
            fill="#fff2a6"
            opacity={i % 2 === 0 ? 0.5 : 0.28}
            transform={`rotate(${i * 18} 300 300)`}
          />
        ))}
      </g>
    </svg>
  )
}

export function ResultScene({ stage, lesson, driver }: StageSceneProps) {
  const resultStage = asStage<ResultState>(stage)
  const stars = useStageValue(resultStage, (s) => s.stars)
  const word = lesson.content.learn.words[0]?.text ?? lesson.content.char

  return (
    <>
      <ResultSunburst />
      <SparkleBurst playKey={stars} count={14} className="ss-result-burst" />

      <span className="ss-result-confetti" aria-hidden>
        {Array.from({ length: 20 }, (_, i) => (
          <i
            key={i}
            style={
              {
                '--confetti-i': i,
                '--confetti-dx': `${(i % 2 === 0 ? 1 : -1) * (22 + (i % 5) * 7)}px`,
              } as CSSProperties
            }
          />
        ))}
      </span>

      <div className="ss-result-ribbon" aria-label={`太棒了！${lesson.content.result.line}`}>
        <svg viewBox="0 0 660 226" aria-hidden focusable="false">
          <defs>
            <linearGradient id="ss-ribbon-main" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe977" />
              <stop offset="55%" stopColor="#ffd23e" />
              <stop offset="100%" stopColor="#ffb21c" />
            </linearGradient>
            <linearGradient id="ss-ribbon-sub" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffd95a" />
              <stop offset="100%" stopColor="#f2a51c" />
            </linearGradient>
          </defs>
          <path d="M 92 58 L 18 74 L 48 110 L 24 152 L 112 150 Z" fill="#e39a17" stroke="#b9770e" strokeWidth="5" strokeLinejoin="round" />
          <path d="M 568 58 L 642 74 L 612 110 L 636 152 L 548 150 Z" fill="#e39a17" stroke="#b9770e" strokeWidth="5" strokeLinejoin="round" />
          <path d="M 96 26 Q 330 2 564 26 L 584 90 Q 330 64 76 90 Z" fill="url(#ss-ribbon-main)" stroke="#fff6c8" strokeWidth="6" strokeLinejoin="round" />
          <path d="M 104 42 Q 330 20 556 42" stroke="#fff9d6" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />
          <path d="M 84 122 Q 330 98 576 122 L 588 176 Q 330 150 72 176 Z" fill="url(#ss-ribbon-sub)" stroke="#fff0b4" strokeWidth="5" strokeLinejoin="round" />
          <text x="330" y="82" textAnchor="middle" className="ss-ribbon-title">太棒了！</text>
          <text x="330" y="156" textAnchor="middle" className="ss-ribbon-subtitle">{lesson.content.result.line}</text>
        </svg>
      </div>

      <div className="ss-result-medals" data-stars={stars} role="img" aria-label={`获得 ${stars} 颗星`}>
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className="ss-result-medal"
            data-earned={n <= stars ? 'true' : 'false'}
            style={{ '--medal-index': n - 1 } as CSSProperties}
          >
            <GlowStar size={84} />
          </span>
        ))}
      </div>

      {RESULT_STARS.map((star, i) => (
        <GlowStar
          key={i}
          className="ss-result-star"
          size={star.size}
          style={
            {
              left: star.left,
              top: star.top,
              '--star-size': `${star.size}`,
              animationDelay: `${star.delay}s`,
            } as CSSProperties
          }
        />
      ))}

      <Fox pose="cheer" className="ss-result-fox" />

      <div className="ss-result-actions">
        <button
          type="button"
          className="ss-orange-btn ss-result-speaker"
          aria-label="再听一遍奖励语音"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.result.speech)
          }}
        >
          <SpeakerIcon size={46} />
        </button>
        <button type="button" className="ss-result-next" onClick={() => driver.dispatch({ type: 'next' })}>
          <span>继续学习</span>
          <PlayGlyph size={30} className="ss-result-next-play" />
        </button>
      </div>

      <span className="ss-sr-only" aria-live="polite">
        太棒了，你已经认识了{word}，获得 {stars} 颗星
      </span>
    </>
  )
}
