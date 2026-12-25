import { useRef, useState } from 'react'
import { Button } from 'animal-island-ui'
import { BulbIcon } from 'naive-icons'
import type { LoadedLesson } from '@/content/types'
import type { ChooseState, IntroState, ResultState, Stage, TraceState } from '@/engine'
import { asStage, useLessonRuntime, useLessonSnapshot, useStageValue } from '@/lesson/LessonRuntime'
import { useAppStore } from '@/store/useAppStore'
import { Dialog, ExitModal, TopBar, WordChips, highlight, useInset } from '@/ui/Hud'
import { ChooseScene } from './stages/ChooseScene'
import { IntroScene } from './stages/IntroScene'
import { ResultScene } from './stages/ResultScene'
import { TraceScene } from './stages/TraceScene'

/** Canvas 里的部分：按当前环节切换画面 */
export function LessonWorld() {
  const { lesson, driver } = useLessonRuntime()
  const { stage } = useLessonSnapshot()

  switch (stage.type) {
    case 'intro':
      return <IntroScene lesson={lesson} />
    case 'trace':
      return <TraceScene stage={stage} lesson={lesson} driver={driver} />
    case 'choose':
      return <ChooseScene stage={stage} lesson={lesson} driver={driver} />
    case 'result':
      return <ResultScene stage={stage} lesson={lesson} />
  }
}

/** Canvas 上面的部分：顶栏 + 小兔对话框 */
export function LessonHud() {
  const { driver, lesson } = useLessonRuntime()
  const goHome = useAppStore((state) => state.goHome)
  const { index, total, stage } = useLessonSnapshot()
  const [confirmExit, setConfirmExit] = useState(false)
  const top = useRef<HTMLDivElement>(null)
  useInset(top, 'top')

  return (
    <>
      <div className="ss-top" ref={top}>
        <TopBar step={index} total={total} onExit={() => setConfirmExit(true)} onReplay={driver.replayVoice} />
        {stage.type === 'intro' && <div className="ss-pinyin">{lesson.content.pinyin}</div>}
      </div>
      <StageHud stage={stage} lesson={lesson} stepKey={index} />
      <div className="ss-overlay">
        <ExitModal open={confirmExit} onCancel={() => setConfirmExit(false)} onConfirm={goHome} />
      </div>
    </>
  )
}

function StageHud({ stage, lesson, stepKey }: { stage: Stage<unknown>; lesson: LoadedLesson; stepKey: number }) {
  const { driver } = useLessonRuntime()

  switch (stage.type) {
    case 'intro':
      return <IntroHud stage={asStage<IntroState>(stage)} lesson={lesson} stepKey={stepKey} onNext={() => driver.dispatch({ type: 'next' })} />
    case 'trace':
      return (
        <TraceHud
          stage={asStage<TraceState>(stage)}
          lesson={lesson}
          stepKey={stepKey}
          onHint={() => driver.dispatch({ type: 'hint' })}
          onNext={() => driver.dispatch({ type: 'next' })}
        />
      )
    case 'choose':
      return <ChooseHud stage={asStage<ChooseState>(stage)} lesson={lesson} stepKey={stepKey} />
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

function IntroHud({ stage, lesson, stepKey, onNext }: { stage: Stage<IntroState>; lesson: LoadedLesson; stepKey: number; onNext: () => void }) {
  const phase = useStageValue(stage, (s) => s.phase)
  return (
    <Dialog
      lineKey={stepKey}
      line={highlight(lesson.content.intro.line, lesson.content.char)}
      extra={phase === 'assembling' ? undefined : <WordChips words={lesson.content.intro.words} char={lesson.content.char} />}
      actions={
        phase === 'ready' ? (
          <div className="ss-actions">
            <Button size="large" type="primary" onClick={onNext}>
              开始写一写
            </Button>
          </div>
        ) : undefined
      }
    />
  )
}

function TraceHud({ stage, lesson, stepKey, onHint, onNext }: { stage: Stage<TraceState>; lesson: LoadedLesson; stepKey: number; onHint: () => void; onNext: () => void }) {
  const index = useStageValue(stage, (s) => s.strokeIndex)
  const done = useStageValue(stage, (s) => s.done)
  const count = lesson.hanzi.strokes.length
  const names = lesson.content.trace.strokeNames
  const current = Math.min(index, count - 1)
  const label = `第 ${Math.min(index + 1, count)} 笔${names?.[current] ? ` · ${names[current]}` : ''}`
  return (
    <Dialog
      lineKey={`${stepKey}-${done}`}
      line={done ? (lesson.content.trace.doneLine ?? lesson.content.trace.line) : lesson.content.trace.line}
      extra={done ? undefined : (
        <div className="ss-meter">
          <span className="ss-dots" aria-hidden>
            {Array.from({ length: count }, (_, i) => (
              <span key={i} className="ss-dot" data-state={i < index ? 'done' : i === index && !done ? 'now' : 'todo'} />
            ))}
          </span>
          <span className="ss-meta">{label}</span>
        </div>
      )}
      actions={
        done ? (
          <div className="ss-actions">
            <Button size="large" type="primary" onClick={onNext}>
              下一步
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

function ChooseHud({ stage, lesson, stepKey }: { stage: Stage<ChooseState>; lesson: LoadedLesson; stepKey: number }) {
  const round = useStageValue(stage, (s) => s.round)
  const total = useStageValue(stage, (s) => s.totalRounds)
  return (
    <Dialog
      lineKey={stepKey}
      line={highlight(lesson.content.choose.line, lesson.content.char)}
      extra={
        <span className="ss-meta">
          第 {Math.min(round + 1, total)} / {total} 次
        </span>
      }
    />
  )
}

function ResultHud({ lesson, stepKey, stars, onReplay, onNext }: { lesson: LoadedLesson; stepKey: number; stars: number; onReplay: () => void; onNext: () => void }) {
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
