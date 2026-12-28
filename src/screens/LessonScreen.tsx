import { useState } from 'react'
import { LessonBackdrop, ResultBackdrop } from '@/art/backgrounds'
import { ForestAmbient } from '@/art/ForestAmbient'
import { PauseGlyph } from '@/art/icons'
import { useLessonRuntime, useLessonSnapshot } from '@/lesson/LessonRuntime'
import { useAppStore } from '@/store/useAppStore'
import { ExitModal } from '@/ui/Hud'
import { StageShell } from '@/ui/StageShell'
import { StepProgress, STEP_LABELS } from '@/ui/StepProgress'

/**
 * 五步学习与结算：公共课程壳负责背景、暂停、左上角聚合的步骤条（玩 认 练 写 说）和渲染字包提供的场景。
 * 进行到哪一步，左上角的那颗小圆牌就亮起来；不显示「第 N 步」字样。
 */
export function LessonScreen() {
  const { lesson, driver } = useLessonRuntime()
  const { stage, stepIndex } = useLessonSnapshot()
  const openMap = useAppStore((s) => s.openMap)
  const adminJump = useAppStore((s) => s.adminJump)
  const [confirmExit, setConfirmExit] = useState(false)
  const Scene = lesson.scenes[stage.type]
  const Backdrop = lesson.art.backdrops?.[stage.type] ?? (stage.type === 'result' ? ResultBackdrop : LessonBackdrop)
  const isResult = stage.type === 'result'

  return (
    <StageShell
      scene={stage.type}
      className={`ss-lesson ss-lesson--${stage.type}`}
      backdrop={<Backdrop />}
      ambient={<ForestAmbient variant={isResult ? 'result' : stage.type === 'play' ? 'home' : 'lesson'} />}
      hud={
        <>
          {!isResult && (
            <button
              type="button"
              className="ss-round-btn ss-pause-btn"
              aria-label="暂停并退出"
              onClick={() => setConfirmExit(true)}
            >
              <PauseGlyph size={38} />
            </button>
          )}
          <StepProgress
            current={stepIndex}
            afterPause={!isResult}
            onJump={adminJump ? (index) => driver.jumpToStage(index) : undefined}
          />
          {!isResult && (
            <div className="ss-lesson-target" aria-label={`今天认识的字：${lesson.content.char}，${lesson.content.pinyin}`}>
              <span className="ss-lesson-target-label">今天认识</span>
              <strong className="ss-lesson-target-char">{lesson.content.char}</strong>
              <span className="ss-lesson-target-pinyin">{lesson.content.pinyin}</span>
            </div>
          )}
          <span className="ss-sr-only" aria-live="polite">
            {isResult ? '全部学完啦' : `当前步骤：${STEP_LABELS[stage.type]}`}
          </span>
        </>
      }
      overlay={<ExitModal open={confirmExit} onCancel={() => setConfirmExit(false)} onConfirm={openMap} />}
    >
      {Scene && <Scene stage={stage} lesson={lesson} driver={driver} />}
    </StageShell>
  )
}
