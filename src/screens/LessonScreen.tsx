import { useEffect, useRef, useState } from 'react'
import { Button } from 'animal-island-ui'
import { BulbIcon, CheckCircleIcon, ElephantIcon, MicIcon, PauseIcon, Volume2Icon } from 'naive-icons'
import { listenForCharacter, supportsSpeechRecognition } from '@/audio/recognizer'
import { narrator, sfx } from '@/audio'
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
import { CharacterModel } from '@/three/CharacterModel'
import { getCharacterOption } from '@/three/characters'
import { Stars } from '@/three/Fx'
import { ISLAND_Y } from '@/three/IslandScene'
import { useStageArea } from '@/three/useStageArea'
import { Dialog, ExitModal, StageSteps, WordChips, highlight, useInset } from '@/ui/Hud'
import { IntroScene } from './stages/IntroScene'
import { PlayScene } from './stages/PlayScene'
import { ResultScene } from './stages/ResultScene'
import { SpeakScene } from './stages/SpeakScene'
import { HanziWriterCard } from './stages/HanziWriterCard'

/** Canvas 里的伙伴陪伴模型：根据环节在左侧或前方陪伴孩子 */
function CompanionView({
  stageType,
  hopSignal = 0,
  cheering = false,
  x,
  height = 2.55,
}: {
  stageType: string
  hopSignal?: number
  cheering?: boolean
  x: number
  height?: number
}) {
  const characterId = useAppStore((s) => s.characterId)
  void stageType
  return (
    <group position={[x, ISLAND_Y, 1.1]}>
      <CharacterModel characterId={characterId} height={height} hopSignal={hopSignal} cheering={cheering} rotationY={0.22} />
    </group>
  )
}

function PlayCompanion({ stage, x }: { stage: Stage<unknown>; x: number }) {
  const s = asStage<PlayState>(stage)
  const tapTick = useStageValue(s, (st) => st.tapTick)
  return <CompanionView stageType="play" x={x} hopSignal={tapTick} cheering={useStageValue(s, (st) => st.done)} />
}

function PracticeCompanion({ stage, x }: { stage: Stage<unknown>; x: number }) {
  const s = asStage<PracticeState>(stage)
  const correctTick = useStageValue(s, (st) => st.correctTick)
  return <CompanionView stageType="practice" x={x} hopSignal={correctTick} />
}

/** Canvas 里的五步场景：字牌在右侧，伙伴在左侧陪伴，汉字始终是视觉中心 */
export function LessonWorld() {
  const { lesson, driver } = useLessonRuntime()
  const { stage } = useLessonSnapshot()
  const area = useStageArea()
  const companionX = -area.width * 0.33

  switch (stage.type) {
    case 'play':
      return (
        <>
          <PlayScene stage={stage} lesson={lesson} driver={driver} offsetX={area.width * 0.09} />
          <PlayCompanion stage={stage} x={companionX} />
        </>
      )
    case 'learn':
      return (
        <>
          <IntroScene lesson={lesson} offsetX={area.width * 0.1} />
          <CompanionView stageType="learn" x={companionX} cheering={asStage<LearnState>(stage).getState().phase === 'ready'} />
        </>
      )
    case 'practice':
      return <PracticeCompanion stage={stage} x={companionX} />
    case 'write':
      // 写环节用 hanzi-writer 渲染清晰的 2D 田字格描红卡片，背景保留森林场景
      return null
    case 'speak':
      return (
        <>
          <SpeakScene stage={stage} lesson={lesson} driver={driver} offsetX={area.width * 0.09} />
          <SpeakCompanion stage={stage} x={companionX} />
        </>
      )
    case 'result':
      return (
        <>
          <ResultScene stage={stage} lesson={lesson} offsetX={area.width * 0.1} />
          <CompanionView stageType="result" x={companionX} cheering height={2.85} />
          <group position={[companionX - 0.9, ISLAND_Y + 3.1, 1.2]}>
            <Stars count={3} earned={3} size={0.36} />
          </group>
        </>
      )
  }
}

function SpeakCompanion({ stage, x }: { stage: Stage<unknown>; x: number }) {
  const s = asStage<SpeakState>(stage)
  const done = useStageValue(s, (st) => st.phase === 'done')
  return <CompanionView stageType="speak" x={x} cheering={done} />
}

/** Canvas 上面的五步 HUD：流程图木牌/棕框米白卡风格 */
export function LessonHud() {
  const { driver, lesson } = useLessonRuntime()
  const goHome = useAppStore((state) => state.goHome)
  const characterId = useAppStore((s) => s.characterId)
  const { stepIndex, stepTotal, stage } = useLessonSnapshot()
  const [confirmExit, setConfirmExit] = useState(false)
  const top = useRef<HTMLDivElement>(null)
  useInset(top, 'top')

  const charOption = getCharacterOption(characterId)
  const avatarNode = <img src={charOption.thumb} alt="" className="ss-fox-dialog-icon" />

  return (
    <>
      <div className="ss-top" ref={top}>
        <div className="ss-lesson-topbar">
          <button type="button" className="ss-round-wood-btn" aria-label="暂停并退出" onClick={() => setConfirmExit(true)}>
            <PauseIcon size={20} />
          </button>
          <StageSteps total={stepTotal} current={stepIndex} />
          <button type="button" className="ss-round-speaker-btn ss-top-speaker" aria-label="再听一遍" onClick={driver.replayVoice}>
            <Volume2Icon size={20} />
          </button>
        </div>
        {(stage.type === 'learn' || stage.type === 'speak') && <div className="ss-pinyin">{lesson.content.pinyin}</div>}
      </div>

      <StageHud
        stage={stage}
        lesson={lesson}
        stepKey={stepIndex}
        who={characterId === 'fox' ? '小狐狸' : charOption.name}
        avatar={avatarNode}
      />

      <div className="ss-overlay">
        <ExitModal open={confirmExit} onCancel={() => setConfirmExit(false)} onConfirm={goHome} />
      </div>
    </>
  )
}

function StageHud({
  stage,
  lesson,
  stepKey,
  who,
  avatar,
}: {
  stage: Stage<unknown>
  lesson: LoadedLesson
  stepKey: number
  who: string
  avatar: React.ReactNode
}) {
  const { driver } = useLessonRuntime()

  switch (stage.type) {
    case 'play':
      return (
        <PlayHud
          stage={asStage<PlayState>(stage)}
          lesson={lesson}
          stepKey={stepKey}
          who={who}
          avatar={avatar}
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
          who={who}
          avatar={avatar}
          onNext={() => driver.dispatch({ type: 'next' })}
        />
      )
    case 'practice':
      return <PracticeHud stage={asStage<PracticeState>(stage)} lesson={lesson} />
    case 'write':
      return <WriteHud stage={asStage<WriteState>(stage)} lesson={lesson} driver={driver} />
    case 'speak':
      return (
        <SpeakHud
          stage={asStage<SpeakState>(stage)}
          lesson={lesson}
          stepKey={stepKey}
          who={who}
          avatar={avatar}
          onFallbackReplay={driver.replayVoice}
        />
      )
    case 'result':
      return <ResultHud stage={asStage<ResultState>(stage)} lesson={lesson} driver={driver} />
  }
}

function PlayHud({
  stage,
  lesson,
  stepKey,
  who,
  avatar,
  onTap,
  onNext,
}: {
  stage: Stage<PlayState>
  lesson: LoadedLesson
  stepKey: number
  who: string
  avatar: React.ReactNode
  onTap: () => void
  onNext: () => void
}) {
  const taps = useStageValue(stage, (state) => state.taps)
  const total = useStageValue(stage, (state) => state.total)
  const done = useStageValue(stage, (state) => state.done)
  const current = Math.min(taps, total)
  return (
    <Dialog
      who={who}
      icon={avatar}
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
        <div className="ss-actions">
          <Button size="large" type="primary" className="ss-yellow-cta" onClick={done ? onNext : onTap}>
            {done ? '去认一认' : '点一下'}
          </Button>
        </div>
      }
    />
  )
}

function LearnHud({
  stage,
  lesson,
  stepKey,
  who,
  avatar,
  onNext,
}: {
  stage: Stage<LearnState>
  lesson: LoadedLesson
  stepKey: number
  who: string
  avatar: React.ReactNode
  onNext: () => void
}) {
  const { driver } = useLessonRuntime()
  const phase = useStageValue(stage, (state) => state.phase)
  return (
    <Dialog
      who={who}
      icon={avatar}
      lineKey={stepKey}
      line={highlight(lesson.content.learn.line, lesson.content.char)}
      extra={
        <div className="ss-learn-extra-row">
          {phase === 'assembling' ? undefined : <WordChips words={lesson.content.learn.words} char={lesson.content.char} />}
          <button type="button" className="ss-mini-speaker-btn" aria-label="朗读字词" onClick={driver.replayVoice}>
            <Volume2Icon size={20} />
          </button>
        </div>
      }
      actions={
        phase === 'ready' ? (
          <div className="ss-actions">
            <Button size="large" type="primary" className="ss-yellow-cta" onClick={onNext}>
              去练一练
            </Button>
          </div>
        ) : undefined
      }
    />
  )
}

/** 练：流程图右侧米白棕框大卡 + 竖排胶囊选项按钮（点对变绿打勾） */
function PracticeHud({ stage, lesson }: { stage: Stage<PracticeState>; lesson: LoadedLesson }) {
  const { driver } = useLessonRuntime()
  const options = useStageValue(stage, (s) => s.options)
  const round = useStageValue(stage, (s) => s.round)
  const totalRounds = useStageValue(stage, (s) => s.totalRounds)
  const phase = useStageValue(stage, (s) => s.phase)
  const wrongIndex = useStageValue(stage, (s) => s.wrongIndex)

  const hintWord = lesson.content.learn.words[0]
  const hasElephant = hintWord?.icon === 'elephant'

  return (
    <div className="ss-practice-panel">
      <div className="ss-practice-banner">{lesson.content.practice.line.includes('找出') ? '请选择正确的汉字' : lesson.content.practice.line}</div>
      <div className="ss-practice-board">
        <div className="ss-practice-top">
          <span className="ss-practice-meta">第 {Math.min(round + 1, totalRounds)} / {totalRounds} 次</span>
          <button type="button" className="ss-mini-speaker-btn" aria-label="再听一遍题目" onClick={() => narrator.say(lesson.content.practice.speech)}>
            <Volume2Icon size={20} />
          </button>
        </div>
        {hasElephant && (
          <div className="ss-practice-pic" aria-hidden>
            <ElephantBadge />
          </div>
        )}
        <div className="ss-practice-options" role="group" aria-label="选择汉字">
          {options.map((charName, i) => {
            const isTarget = charName === lesson.content.char
            const state =
              phase === 'correct' && isTarget ? 'correct' : wrongIndex === i ? 'wrong' : 'idle'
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
                {state === 'correct' && <CheckCircleIcon size={24} className="ss-option-check" />}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function ElephantBadge() {
  return <ElephantIcon size={52} />
}

/** 写：hanzi-writer 田字格大卡 + 顶部字音木牌 + 底部浮动控制胶囊 */
function WriteHud({
  stage,
  lesson,
  driver,
}: {
  stage: Stage<WriteState>
  lesson: LoadedLesson
  driver: LessonDriver
}) {
  const index = useStageValue(stage, (state) => state.strokeIndex)
  const done = useStageValue(stage, (state) => state.done)
  const count = lesson.hanzi.strokes.length
  const names = lesson.content.write.strokeNames
  const current = Math.min(index, count - 1)
  const label = `第 ${Math.min(index + 1, count)} 笔${names?.[current] ? ` · ${names[current]}` : ''}`

  return (
    <>
      <div className="ss-write-stage-area">
        <div className="ss-write-char-tag">
          <button
            type="button"
            className="ss-mini-speaker-btn"
            aria-label="听汉字读音"
            onClick={() => narrator.say(lesson.content.char)}
          >
            <Volume2Icon size={20} />
          </button>
          <strong>{lesson.content.char}</strong>
        </div>
        <HanziWriterCard lesson={lesson} stage={stage} driver={driver} />
      </div>

      <div className="ss-write-foot-left">
        <div className="ss-meter">
          <span className="ss-dots" aria-hidden>
            {Array.from({ length: count }, (_, i) => (
              <span key={i} className="ss-dot" data-state={i < index || done ? 'done' : i === current ? 'now' : 'todo'} />
            ))}
          </span>
          <span className="ss-meta">{done ? '全部写好了' : label}</span>
        </div>
      </div>
      <div className="ss-write-foot-right">
        {done ? (
          <Button size="large" type="primary" className="ss-yellow-cta" onClick={() => driver.dispatch({ type: 'next' })}>
            去读一读
          </Button>
        ) : (
          <Button size="large" type="default" icon={<BulbIcon size={18} />} onClick={() => driver.dispatch({ type: 'hint' })}>
            看演示
          </Button>
        )}
      </div>
    </>
  )
}

function SpeakHud({
  stage,
  lesson,
  stepKey,
  who,
  avatar,
}: {
  stage: Stage<SpeakState>
  lesson: LoadedLesson
  stepKey: number
  who: string
  avatar: React.ReactNode
  onFallbackReplay: () => void
}) {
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
      who={who}
      icon={avatar}
      lineKey={`${stepKey}-${phase}-${matched}`}
      line={line}
      extra={extra}
      actions={
        phase === 'done' ? (
          <div className="ss-actions">
            <Button size="large" type="primary" className="ss-yellow-cta" onClick={() => driver.dispatch({ type: 'next' })}>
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
              <Button size="large" type="primary" className="ss-yellow-cta" icon={<MicIcon size={18} />} onClick={start}>
                开始读
              </Button>
            )}
            <Button size="large" type={supported ? 'default' : 'primary'} className={supported ? '' : 'ss-yellow-cta'} onClick={fallback}>
              我读好了
            </Button>
          </div>
        )
      }
    />
  )
}

/** 结算庆祝：金色绶带 + 小狐狸欢呼 + 下方喇叭与继续学习按钮（流程图第 7 幅） */
function ResultHud({ stage, lesson, driver }: { stage: Stage<ResultState>; lesson: LoadedLesson; driver: LessonDriver }) {
  const stars = useStageValue(stage, (s) => s.stars)
  return (
    <div className="ss-result-hud">
      <div className="ss-gold-ribbon">
        <div className="ss-gold-ribbon-main">太棒了</div>
        <div className="ss-gold-ribbon-sub">
          {lesson.content.result.line} · 拿到 {stars} 颗星
        </div>
      </div>
      <div className="ss-result-actions-bar">
        <button
          type="button"
          className="ss-round-speaker-btn ss-big-speaker"
          aria-label="再听一遍奖励语音"
          onClick={() => narrator.say(lesson.content.result.speech)}
        >
          <Volume2Icon size={24} />
        </button>
        <div className="ss-result-btns">
          <Button size="large" type="default" onClick={() => { sfx.play('tap'); driver.dispatch({ type: 'replay' }) }}>
            再学一遍
          </Button>
          <Button size="large" type="primary" className="ss-yellow-cta" onClick={() => driver.dispatch({ type: 'next' })}>
            继续学习
          </Button>
        </div>
      </div>
    </div>
  )
}
