import { useEffect, useState } from 'react'
import { narrator, sfx } from '@/audio'
import { listenForCharacter, supportsSpeechRecognition } from '@/audio/recognizer'
import { Apple } from '@/art/Apple'
import { LessonBackdrop, PlayBackdrop, ResultBackdrop } from '@/art/backgrounds'
import { Fox } from '@/art/Fox'
import {
  CheckGlyph,
  GlowStar,
  HandPointer,
  MicGlyph,
  PauseGlyph,
  PlayGlyph,
  SpeakerIcon,
} from '@/art/icons'
import type { LoadedLesson } from '@/content/types'
import type {
  LearnState,
  PlayState,
  PracticeState,
  ResultState,
  SpeakState,
  Stage,
  WriteState,
} from '@/engine'
import { asStage, useLessonRuntime, useLessonSnapshot, useStageValue, type LessonDriver } from '@/lesson/LessonRuntime'
import { useAppStore } from '@/store/useAppStore'
import { ExitModal } from '@/ui/Hud'
import { HanziWriterCard } from './stages/HanziWriterCard'

/** 玩环节三只苹果在树冠上的位置：第一只（右侧最大、带光环）优先高亮 */
const PLAY_APPLES = [
  { left: '70%', top: '31%', big: true },
  { left: '31.5%', top: '33%', big: false },
  { left: '46.5%', top: '41.5%', big: false },
] as const

/** 结算页飘浮的星星位置 */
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

/** 五步学习与结算：按流程图 3-7 的森林卡片画风呈现 */
export function LessonScreen() {
  const { lesson, driver } = useLessonRuntime()
  const { stage } = useLessonSnapshot()
  const goHome = useAppStore((s) => s.goHome)
  const [confirmExit, setConfirmExit] = useState(false)

  return (
    <div className={`ss-screen ss-lesson ss-lesson--${stage.type}`}>
      <div className="ss-stage">
        {stage.type === 'play' ? <PlayBackdrop /> : stage.type === 'result' ? <ResultBackdrop /> : <LessonBackdrop />}
        <div className="ss-lesson-ui">
        {stage.type !== 'result' && (
          <button type="button" className="ss-round-btn ss-pause-btn" aria-label="暂停并退出" onClick={() => setConfirmExit(true)}>
            <PauseGlyph size={38} />
          </button>
        )}
        {stage.type === 'play' && <PlayStageView stage={asStage<PlayState>(stage)} lesson={lesson} driver={driver} />}
        {stage.type === 'learn' && <LearnStageView stage={asStage<LearnState>(stage)} lesson={lesson} driver={driver} />}
        {stage.type === 'practice' && (
          <PracticeStageView stage={asStage<PracticeState>(stage)} lesson={lesson} driver={driver} />
        )}
        {stage.type === 'write' && <WriteStageView stage={asStage<WriteState>(stage)} lesson={lesson} driver={driver} />}
        {stage.type === 'speak' && <SpeakStageView stage={asStage<SpeakState>(stage)} lesson={lesson} driver={driver} />}
        {stage.type === 'result' && <ResultStageView stage={asStage<ResultState>(stage)} lesson={lesson} driver={driver} />}
        </div>
      </div>
      <ExitModal open={confirmExit} onCancel={() => setConfirmExit(false)} onConfirm={goHome} />
    </div>
  )
}

// ---------------------------------------------------------------- 玩

function PlayStageView({ stage, lesson, driver }: { stage: Stage<PlayState>; lesson: LoadedLesson; driver: LessonDriver }) {
  const taps = useStageValue(stage, (s) => s.taps)
  const total = useStageValue(stage, (s) => s.total)
  const [collected, setCollected] = useState<number[]>([])

  const apples = PLAY_APPLES.slice(0, total)
  const nextIndex = apples.findIndex((_, i) => !collected.includes(i))

  const pick = (index: number): void => {
    if (collected.includes(index) || taps >= total) return
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playTap' })
  }

  return (
    <>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
      </div>
      <div className="ss-play-counter" aria-live="polite">
        <span className="ss-play-counter-apple">
          <Apple detailed={false} />
        </span>
        <strong>
          {Math.min(taps, total)}/{total}
        </strong>
      </div>

      {apples.map((apple, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-play-apple"
            data-big={apple.big ? 'true' : 'false'}
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: apple.left, top: apple.top }}
            aria-label={`苹果 ${i + 1}`}
            onClick={() => pick(i)}
          >
            {nextIndex === i && <span className="ss-play-apple-ring" aria-hidden />}
            <Apple />
          </button>
        )
      })}

      <Fox pose="look" className="ss-lesson-fox ss-play-fox" />
    </>
  )
}

// ---------------------------------------------------------------- 认

function LearnStageView({ stage, lesson, driver }: { stage: Stage<LearnState>; lesson: LoadedLesson; driver: LessonDriver }) {
  const phase = useStageValue(stage, (s) => s.phase)
  const word = lesson.content.learn.words[0]?.text ?? '苹果'
  const canAdvance = phase === 'ready'

  return (
    <>
      <div
        className="ss-card ss-learn-card"
        data-ready={canAdvance ? 'true' : 'false'}
        onClick={() => {
          if (canAdvance) driver.dispatch({ type: 'next' })
        }}
      >
        <button
          type="button"
          className="ss-orange-btn ss-card-speaker"
          aria-label="听一听"
          onClick={(e) => {
            e.stopPropagation()
            sfx.unlock()
            driver.replayVoice()
          }}
        >
          <SpeakerIcon size={40} />
        </button>
        <div className="ss-learn-char" key={phase === 'assembling' ? 'in' : 'show'}>
          {lesson.content.char}
        </div>
        <Apple className="ss-learn-apple" />
      </div>

      <Fox pose="wave" className="ss-lesson-fox ss-learn-fox" />
      <div className="ss-bubble ss-learn-bubble">
        <p>{lesson.content.learn.line}</p>
      </div>
      <span className="ss-sr-only" aria-live="polite">
        {phase === 'talking' ? `正在读：${word}` : phase === 'ready' ? `${lesson.content.learn.line}，点卡片继续` : ''}
      </span>
    </>
  )
}

// ---------------------------------------------------------------- 练

function PracticeStageView({ stage, lesson, driver }: { stage: Stage<PracticeState>; lesson: LoadedLesson; driver: LessonDriver }) {
  const options = useStageValue(stage, (s) => s.options)
  const round = useStageValue(stage, (s) => s.round)
  const phase = useStageValue(stage, (s) => s.phase)
  const wrongIndex = useStageValue(stage, (s) => s.wrongIndex)

  return (
    <>
      <div className="ss-wood-banner ss-practice-banner">
        <span>{lesson.content.practice.line}</span>
      </div>

      <div className="ss-card ss-practice-card">
        <button
          type="button"
          className="ss-practice-pic"
          aria-label="听一听苹果"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.learn.words[0]?.text ?? '苹果')
          }}
        >
          <Apple />
        </button>
        <div className="ss-practice-options" role="group" aria-label={`第 ${round + 1} 题，选择汉字`}>
          {options.map((charName, i) => {
            const isTarget = charName === lesson.content.char
            const state = phase === 'correct' && isTarget ? 'correct' : wrongIndex === i ? 'wrong' : 'idle'
            return (
              <button
                key={`${round}-${i}-${charName}`}
                type="button"
                className="ss-option-btn"
                data-state={state}
                disabled={phase !== 'asking'}
                onClick={() => driver.dispatch({ type: 'choose', index: i })}
              >
                <span className="ss-option-char">{charName}</span>
                {state === 'correct' && <CheckGlyph size={44} className="ss-option-check" />}
              </button>
            )
          })}
        </div>
      </div>

      <Fox pose="happy" className="ss-lesson-fox ss-practice-fox" />
    </>
  )
}

// ---------------------------------------------------------------- 写

function WriteStageView({ stage, lesson, driver }: { stage: Stage<WriteState>; lesson: LoadedLesson; driver: LessonDriver }) {
  const done = useStageValue(stage, (s) => s.done)
  const strokeIndex = useStageValue(stage, (s) => s.strokeIndex)
  return (
    <>
      <div className="ss-write-wrap">
        <div className="ss-write-tab">
          <button
            type="button"
            className="ss-orange-btn ss-write-speaker"
            aria-label="听汉字读音"
            onClick={() => {
              sfx.unlock()
              narrator.say(lesson.content.char)
            }}
          >
            <SpeakerIcon size={34} />
          </button>
          <span className="ss-write-tab-char">{lesson.content.char}</span>
        </div>
        <div className="ss-write-card">
          <HanziWriterCard lesson={lesson} stage={stage} driver={driver} />
          <HandPointer className="ss-write-hand" size={110} />
        </div>
      </div>
      <span className="ss-sr-only" aria-live="polite">
        {done ? `${lesson.content.char}写出来了` : `正在写第 ${strokeIndex + 1} 笔`}
      </span>
    </>
  )
}

// ---------------------------------------------------------------- 说

function SpeakStageView({ stage, lesson, driver }: { stage: Stage<SpeakState>; lesson: LoadedLesson; driver: LessonDriver }) {
  const phase = useStageValue(stage, (s) => s.phase)
  const matched = useStageValue(stage, (s) => s.matched)
  const [supported] = useState(() => supportsSpeechRecognition())
  const [feedback, setFeedback] = useState<{ kind: 'heard' | 'error'; text: string } | null>(null)
  const target = lesson.content.speak.speech

  useEffect(() => {
    if (phase !== 'listening') return
    setFeedback(null)
    return listenForCharacter(target, (outcome) => {
      if (outcome.matched) {
        setFeedback({ kind: 'heard', text: outcome.transcript ? `听到“${outcome.transcript}”` : '听清楚了' })
      } else {
        const text =
          outcome.error === 'not-allowed'
            ? '麦克风没有开启，可以重试或点“我读好了”'
            : outcome.error === 'unsupported'
              ? '这个浏览器不能语音识别，点“我读好了”也可以继续'
              : outcome.error === 'no-speech'
                ? '没有听到声音，再读一次或点“我读好了”'
                : outcome.transcript
                  ? `听到“${outcome.transcript}”，再读一次「${target}」`
                  : '没有听清，再读一次或点“我读好了”'
        setFeedback({ kind: 'error', text })
      }
      driver.dispatch({ type: 'speakResult', matched: outcome.matched, transcript: outcome.transcript || undefined })
    })
  }, [driver, phase, target])

  const start = (): void => {
    setFeedback(null)
    sfx.unlock()
    driver.dispatch({ type: 'speakStart' })
  }
  const fallback = (): void => {
    setFeedback(null)
    driver.dispatch({ type: 'speakFallback' })
  }

  const line =
    phase === 'done'
      ? matched
        ? (lesson.content.speak.successLine ?? '读得真好！')
        : `今天先把「${target}」记在心里`
      : phase === 'listening'
        ? `正在听你读「${target}」`
        : lesson.content.speak.line

  return (
    <>
      <div className="ss-card ss-speak-card">
        <button
          type="button"
          className="ss-orange-btn ss-card-speaker"
          aria-label="再听一遍"
          onClick={() => {
            sfx.unlock()
            narrator.say(target)
          }}
        >
          <SpeakerIcon size={40} />
        </button>
        <div className="ss-speak-word">{target}</div>
        <Apple className="ss-speak-apple" />
        <div className="ss-speak-controls">
          {phase === 'prompt' && (
            <>
              {supported && (
                <button type="button" className="ss-orange-btn ss-speak-mic" aria-label="开始读" onClick={start}>
                  <MicGlyph size={40} />
                </button>
              )}
              <button type="button" className="ss-pill-btn ss-speak-fallback" onClick={fallback}>
                我读好了
              </button>
            </>
          )}
          {phase === 'listening' && (
            <button type="button" className="ss-pill-btn ss-speak-fallback" onClick={fallback}>
              我读好了
            </button>
          )}
          {phase === 'done' && <span className="ss-speak-done">{matched ? '语音识别通过' : '已用“我读好了”完成'}</span>}
        </div>
        {!feedback && phase === 'prompt' && (
          <span className="ss-speak-tip">
            {supported ? '点橙色话筒开始，读完会自动判断' : '当前浏览器不能语音识别，可以点“我读好了”'}
          </span>
        )}
      </div>

      <Fox pose="happy" className="ss-lesson-fox ss-speak-fox" />
      <div className="ss-bubble ss-learn-bubble ss-speak-bubble">
        <p>{line}</p>
      </div>
      {feedback && (
        <span className="ss-speak-feedback" data-kind={feedback.kind} role="status">
          {feedback.text}
        </span>
      )}
    </>
  )
}

// ---------------------------------------------------------------- 结算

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

function ResultStageView({ stage, lesson, driver }: { stage: Stage<ResultState>; lesson: LoadedLesson; driver: LessonDriver }) {
  const stars = useStageValue(stage, (s) => s.stars)
  return (
    <>
      <ResultSunburst />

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
          {/* 两侧燕尾 */}
          <path d="M 92 58 L 18 74 L 48 110 L 24 152 L 112 150 Z" fill="#e39a17" stroke="#b9770e" strokeWidth="5" strokeLinejoin="round" />
          <path d="M 568 58 L 642 74 L 612 110 L 636 152 L 548 150 Z" fill="#e39a17" stroke="#b9770e" strokeWidth="5" strokeLinejoin="round" />
          {/* 上层大绶带 */}
          <path d="M 96 26 Q 330 2 564 26 L 584 90 Q 330 64 76 90 Z" fill="url(#ss-ribbon-main)" stroke="#fff6c8" strokeWidth="6" strokeLinejoin="round" />
          <path d="M 104 42 Q 330 20 556 42" stroke="#fff9d6" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />
          {/* 下层小绶带 */}
          <path d="M 84 122 Q 330 98 576 122 L 588 176 Q 330 150 72 176 Z" fill="url(#ss-ribbon-sub)" stroke="#fff0b4" strokeWidth="5" strokeLinejoin="round" />
          <text x="330" y="82" textAnchor="middle" className="ss-ribbon-title">太棒了！</text>
          <text x="330" y="156" textAnchor="middle" className="ss-ribbon-subtitle">{lesson.content.result.line}</text>
        </svg>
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
            } as React.CSSProperties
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
        太棒了，你已经认识了{lesson.content.learn.words[0]?.text ?? '苹果'}，获得 {stars} 颗星
      </span>
    </>
  )
}
