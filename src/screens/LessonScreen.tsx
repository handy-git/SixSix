import { useEffect, useRef, useState } from 'react'
import { Button } from 'animal-island-ui'
import { BulbIcon, MicIcon } from 'naive-icons'
import { listenForCharacter, supportsSpeechRecognition } from '@/audio/recognizer'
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
import { asStage, useLessonRuntime, useLessonSnapshot, useStageValue } from '@/lesson/LessonRuntime'
import { useAppStore } from '@/store/useAppStore'
import { Dialog, ExitModal, TopBar, WordChips, highlight, useInset } from '@/ui/Hud'
import { ChooseScene } from './stages/ChooseScene'
import { IntroScene } from './stages/IntroScene'
import { PlayScene } from './stages/PlayScene'
import { ResultScene } from './stages/ResultScene'
import { SpeakScene } from './stages/SpeakScene'
import { TraceScene } from './stages/TraceScene'

/** Canvas 里的部分：按当前环节切换画面 */
export function LessonWorld() {
  const { lesson, driver } = useLessonRuntime()
  const { stage } = useLessonSnapshot()

  switch (stage.type) {
    case 'play':
      return <PlayScene stage={stage} lesson={lesson} driver={driver} />
    case 'learn':
      return <IntroScene lesson={lesson} />
    case 'practice':
      return <ChooseScene stage={stage} lesson={lesson} driver={driver} />
    case 'write':
      return <TraceScene stage={stage} lesson={lesson} driver={driver} />
    case 'speak':
      return <SpeakScene stage={stage} lesson={lesson} driver={driver} />
    case 'result':
      return <ResultScene stage={stage} lesson={lesson} />
  }
}

/** Canvas 上面的部分：顶栏 + 小兔对话框 */
export function LessonHud() {
  const { driver, lesson } = useLessonRuntime()
  const goHome = useAppStore((state) => state.goHome)
  const { stepIndex, stepTotal, stage } = useLessonSnapshot()
  const [confirmExit, setConfirmExit] = useState(false)
  const top = useRef<HTMLDivElement>(null)
  useInset(top, 'top')

  return (
    <>
      <div className="ss-top" ref={top}>
        <TopBar step={stepIndex} total={stepTotal} onExit={() => setConfirmExit(true)} onReplay={driver.replayVoice} />
        {(stage.type === 'learn' || stage.type === 'speak') && <div className="ss-pinyin">{lesson.content.pinyin}</div>}
      </div>
      <StageHud stage={stage} lesson={lesson} stepKey={stepIndex} />
      <div className="ss-overlay">
        <ExitModal open={confirmExit} onCancel={() => setConfirmExit(false)} onConfirm={goHome} />
      </div>
    </>
  )
}

function StageHud({ stage, lesson, stepKey }: { stage: Stage<unknown>; lesson: LoadedLesson; stepKey: number }) {
  const { driver } = useLessonRuntime()

  switch (stage.type) {
    case 'play':
      return (
        <PlayHud
          stage={asStage<PlayState>(stage)}
          lesson={lesson}
          stepKey={stepKey}
          onTap={() => driver.dispatch({ type: 'playTap' })}
          onNext={() => driver.dispatch({ type: 'next' })}
        />
      )
    case 'learn':
      return (
        <LearnHud
          stage={asStage<LearnState>(stage)}
          lesson={lesson}
          stepKey={stepKey}
          onNext={() => driver.dispatch({ type: 'next' })}
        />
      )
    case 'practice':
      return <PracticeHud stage={asStage<PracticeState>(stage)} lesson={lesson} stepKey={stepKey} />
    case 'write':
      return (
        <WriteHud
          stage={asStage<WriteState>(stage)}
          lesson={lesson}
          stepKey={stepKey}
          onHint={() => driver.dispatch({ type: 'hint' })}
          onNext={() => driver.dispatch({ type: 'next' })}
        />
      )
    case 'speak':
      return <SpeakHud stage={asStage<SpeakState>(stage)} lesson={lesson} stepKey={stepKey} />
    case 'result':
      return (
        <ResultHud
          lesson={lesson}
          stepKey={stepKey}
          stars={asStage<ResultState>(stage).getState().stars}
          onReplay={() => driver.dispatch({ type: 'replay' })}
          onNext={() => driver.dispatch({ type: 'next' })}
        />
      )
  }
}

function PlayHud({
  stage,
  lesson,
  stepKey,
  onTap,
  onNext,
}: {
  stage: Stage<PlayState>
  lesson: LoadedLesson
  stepKey: number
  onTap: () => void
  onNext: () => void
}) {
  const taps = useStageValue(stage, (state) => state.taps)
  const total = useStageValue(stage, (state) => state.total)
  const done = useStageValue(stage, (state) => state.done)
  const current = Math.min(taps, total)
  return (
    <Dialog
      lineKey={`${stepKey}-${done}`}
      line={done ? '三笔都长出来了，准备认识它' : highlight(lesson.content.play.line, lesson.content.char)}
      extra={
        <div className="ss-meter">
          <span className="ss-dots" aria-hidden>
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className="ss-dot" data-state={i < current ? 'done' : i === current && !done ? 'now' : 'todo'} />
            ))}
          </span>
          <span className="ss-meta">{done ? '已经长齐了' : `点出 ${current} / ${total} 笔`}</span>
        </div>
      }
      actions={
        done ? (
          <div className="ss-actions">
            <Button size="large" type="primary" onClick={onNext}>
              去认一认
            </Button>
          </div>
        ) : (
          <div className="ss-actions">
            <Button size="large" type="primary" onClick={onTap}>
              点一下
            </Button>
          </div>
        )
      }
    />
  )
}

function LearnHud({ stage, lesson, stepKey, onNext }: { stage: Stage<LearnState>; lesson: LoadedLesson; stepKey: number; onNext: () => void }) {
  const phase = useStageValue(stage, (state) => state.phase)
  return (
    <Dialog
      lineKey={stepKey}
      line={highlight(lesson.content.learn.line, lesson.content.char)}
      extra={phase === 'assembling' ? undefined : <WordChips words={lesson.content.learn.words} char={lesson.content.char} />}
      actions={
        phase === 'ready' ? (
          <div className="ss-actions">
            <Button size="large" type="primary" onClick={onNext}>
              去练一练
            </Button>
          </div>
        ) : undefined
      }
    />
  )
}

function PracticeHud({ stage, lesson, stepKey }: { stage: Stage<PracticeState>; lesson: LoadedLesson; stepKey: number }) {
  const round = useStageValue(stage, (state) => state.round)
  const total = useStageValue(stage, (state) => state.totalRounds)
  return (
    <Dialog
      lineKey={stepKey}
      line={highlight(lesson.content.practice.line, lesson.content.char)}
      extra={
        <span className="ss-meta">
          第 {Math.min(round + 1, total)} / {total} 次
        </span>
      }
    />
  )
}

function WriteHud({
  stage,
  lesson,
  stepKey,
  onHint,
  onNext,
}: {
  stage: Stage<WriteState>
  lesson: LoadedLesson
  stepKey: number
  onHint: () => void
  onNext: () => void
}) {
  const index = useStageValue(stage, (state) => state.strokeIndex)
  const done = useStageValue(stage, (state) => state.done)
  const count = lesson.hanzi.strokes.length
  const names = lesson.content.write.strokeNames
  const current = Math.min(index, count - 1)
  const label = `第 ${Math.min(index + 1, count)} 笔${names?.[current] ? ` · ${names[current]}` : ''}`
  return (
    <Dialog
      lineKey={`${stepKey}-${done}`}
      line={done ? (lesson.content.write.doneLine ?? lesson.content.write.line) : lesson.content.write.line}
      extra={
        done ? undefined : (
          <div className="ss-meter">
            <span className="ss-dots" aria-hidden>
              {Array.from({ length: count }, (_, i) => (
                <span key={i} className="ss-dot" data-state={i < index ? 'done' : i === index && !done ? 'now' : 'todo'} />
              ))}
            </span>
            <span className="ss-meta">{label}</span>
          </div>
        )
      }
      actions={
        done ? (
          <div className="ss-actions">
            <Button size="large" type="primary" onClick={onNext}>
              去读一读
            </Button>
          </div>
        ) : (
          <div className="ss-inline">
            <Button size="large" type="text" icon={<BulbIcon size={18} />} onClick={onHint}>
              看演示
            </Button>
          </div>
        )
      }
    />
  )
}

function SpeakHud({ stage, lesson, stepKey }: { stage: Stage<SpeakState>; lesson: LoadedLesson; stepKey: number }) {
  const { driver } = useLessonRuntime()
  const phase = useStageValue(stage, (state) => state.phase)
  const matched = useStageValue(stage, (state) => state.matched)
  const [supported] = useState(() => supportsSpeechRecognition())
  const [feedback, setFeedback] = useState<{ kind: 'heard' | 'error'; text: string } | null>(null)

  useEffect(() => {
    if (phase !== 'listening') return
    setFeedback(null)
    return listenForCharacter(lesson.content.char, (outcome) => {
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
                  ? `听到“${outcome.transcript}”，再读一次「${lesson.content.char}」`
                  : '没有听清，再读一次或点“我读好了”'
        setFeedback({ kind: 'error', text })
      }
      driver.dispatch({ type: 'speakResult', matched: outcome.matched, transcript: outcome.transcript || undefined })
    })
  }, [driver, lesson.content.char, phase])

  const start = (): void => {
    setFeedback(null)
    driver.dispatch({ type: 'speakStart' })
  }
  const fallback = (): void => {
    setFeedback(null)
    driver.dispatch({ type: 'speakFallback' })
  }

  const line =
    phase === 'done'
      ? matched
        ? (lesson.content.speak.successLine ?? '读得真好')
        : `今天先把「${lesson.content.char}」记在心里`
      : phase === 'listening'
        ? `正在听你读「${lesson.content.char}」`
        : highlight(lesson.content.speak.line, lesson.content.char)

  const extra =
    phase === 'listening' ? (
      <span className="ss-meta">麦克风已开启，读完会自动判断</span>
    ) : feedback ? (
      <span className="ss-feedback" data-kind={feedback.kind}>
        {feedback.text}
      </span>
    ) : phase === 'done' ? (
      <span className="ss-meta">{matched ? '语音识别通过' : '已用“我读好了”完成，不计入星星'}</span>
    ) : (
      <span className="ss-meta">{supported ? '点一下开始，读完会自动判断' : '当前浏览器不能语音识别，可以点“我读好了”'}</span>
    )

  return (
    <Dialog
      lineKey={`${stepKey}-${phase}-${matched}`}
      line={line}
      extra={extra}
      actions={
        phase === 'done' ? (
          <div className="ss-actions">
            <Button size="large" type="primary" onClick={() => driver.dispatch({ type: 'next' })}>
              看看成绩
            </Button>
          </div>
        ) : phase === 'listening' ? (
          <div className="ss-inline">
            <Button size="large" type="text" onClick={fallback}>
              我读好了
            </Button>
          </div>
        ) : (
          <div className="ss-actions">
            {supported && (
              <Button size="large" type="primary" icon={<MicIcon size={18} />} onClick={start}>
                开始读
              </Button>
            )}
            <Button size="large" type={supported ? 'text' : 'primary'} onClick={fallback}>
              我读好了
            </Button>
          </div>
        )
      }
    />
  )
}

function ResultHud({
  lesson,
  stepKey,
  stars,
  onReplay,
  onNext,
}: {
  lesson: LoadedLesson
  stepKey: number
  stars: number
  onReplay: () => void
  onNext: () => void
}) {
  return (
    <Dialog
      lineKey={stepKey}
      line={highlight(lesson.content.result.line, lesson.content.char)}
      extra={<span className="ss-meta">拿到 {stars} 颗星</span>}
      actions={
        <div className="ss-actions">
          <Button size="large" type="text" onClick={onReplay}>
            再学一遍
          </Button>
          <Button size="large" type="primary" onClick={onNext}>
            回到小岛
          </Button>
        </div>
      }
    />
  )
}
