import { useState } from 'react'
import { LessonBackdrop, ResultBackdrop } from '@/art/backgrounds'
import { ForestAmbient } from '@/art/ForestAmbient'
import { PauseGlyph } from '@/art/icons'
import { useLessonRuntime, useLessonSnapshot } from '@/lesson/LessonRuntime'
import { useAppStore } from '@/store/useAppStore'
import { ExitModal } from '@/ui/Hud'
import { StageShell } from '@/ui/StageShell'

/** 五步学习与结算：公共课程壳只负责背景、暂停和渲染字包提供的场景 */
export function LessonScreen() {
  const { lesson, driver } = useLessonRuntime()
  const { stage } = useLessonSnapshot()
  const goHome = useAppStore((s) => s.goHome)
  const [confirmExit, setConfirmExit] = useState(false)
  const Scene = lesson.scenes[stage.type]
  const Backdrop = lesson.art.backdrops?.[stage.type] ?? (stage.type === 'result' ? ResultBackdrop : LessonBackdrop)

  return (
    <StageShell
      scene={stage.type}
      className={`ss-lesson ss-lesson--${stage.type}`}
      backdrop={<Backdrop />}
      ambient={<ForestAmbient variant={stage.type === 'result' ? 'result' : stage.type === 'play' ? 'home' : 'lesson'} />}
      hud={
        stage.type !== 'result' ? (
          <button type="button" className="ss-round-btn ss-pause-btn" aria-label="暂停并退出" onClick={() => setConfirmExit(true)}>
            <PauseGlyph size={38} />
          </button>
        ) : null
      }
      overlay={<ExitModal open={confirmExit} onCancel={() => setConfirmExit(false)} onConfirm={goHome} />}
    >
      {Scene && <Scene stage={stage} lesson={lesson} driver={driver} />}
    </StageShell>
  )
}
