import { useState } from 'react'
import { LessonBackdrop, ResultBackdrop } from '@/art/backgrounds'
import { ForestAmbient } from '@/art/ForestAmbient'
import { PauseGlyph } from '@/art/icons'
import { useLessonRuntime, useLessonSnapshot } from '@/lesson/LessonRuntime'
import { useAppStore } from '@/store/useAppStore'
import { ExitModal } from '@/ui/Hud'
import { StageShell } from '@/ui/StageShell'
import { StepPlaque, StepTrail, STEP_META } from '@/ui/StepTrail'

/**
 * 五步学习与结算：公共课程壳负责背景、暂停、五步进度条（玩→认→练→写→说）和渲染字包提供的场景。
 * 每一步都在左上角亮出「第 N 步 · 字」，右侧五步小路同步点亮。
 */
export function LessonScreen() {
  const { lesson, driver } = useLessonRuntime()
  const { stage, stepIndex } = useLessonSnapshot()
  const goHome = useAppStore((s) => s.goHome)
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
            <>
              <button
                type="button"
                className="ss-round-btn ss-pause-btn"
                aria-label="暂停并退出"
                onClick={() => setConfirmExit(true)}
              >
                <PauseGlyph size={38} />
              </button>
              <StepPlaque step={stage.type} index={stepIndex} />
            </>
          )}
          <StepTrail current={stepIndex} />
          <span className="ss-sr-only" aria-live="polite">
            {isResult ? '五步全部完成' : `第 ${stepIndex + 1} 步，共 5 步：${STEP_META[stage.type].label}`}
          </span>
        </>
      }
      overlay={<ExitModal open={confirmExit} onCancel={() => setConfirmExit(false)} onConfirm={goHome} />}
    >
      {Scene && <Scene stage={stage} lesson={lesson} driver={driver} />}
    </StageShell>
  )
}