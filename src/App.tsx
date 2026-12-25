import { useEffect, useState, type ReactNode } from 'react'
import { Button, Card, Loading } from 'animal-island-ui'
import { installAudioUnlock } from '@/audio'
import { LessonRuntimeProvider } from '@/lesson/LessonRuntime'
import { HomeScreen } from '@/screens/HomeScreen'
import { MapScreen } from '@/screens/MapScreen'
import { LessonScreen } from '@/screens/LessonScreen'
import { useAppStore } from '@/store/useAppStore'
import '@/ui/hud.css'

function ErrorPanel({ message }: { message: string | null }) {
  return (
    <div className="ss-error">
      <Card>
        <div className="ss-dialog-body">
          <span className="ss-line">森林里的内容没能读出来</span>
          <span className="ss-meta">{message}</span>
          <div className="ss-actions">
            <Button
              size="large"
              type="primary"
              onClick={() => {
                useAppStore.setState({ status: 'booting', error: null })
                void useAppStore.getState().init()
              }}
            >
              再试一次
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

function RotateHint() {
  return (
    <div className="ss-rotate-hint" role="status" aria-live="polite">
      <div className="ss-rotate-phone" aria-hidden>
        <span />
      </div>
      <strong>请把设备横过来</strong>
      <span>横屏后，森林会铺展开来</span>
    </div>
  )
}

export default function App() {
  const status = useAppStore((state) => state.status)
  const error = useAppStore((state) => state.error)
  const screen = useAppStore((state) => state.screen)
  const [delayDone, setDelayDone] = useState(false)

  useEffect(() => {
    void useAppStore.getState().init()
    const uninstallAudio = installAudioUnlock()
    // 加载画面至少停一下，让它像一次入场而不是闪一下
    const timer = window.setTimeout(() => setDelayDone(true), 700)
    return () => {
      uninstallAudio()
      window.clearTimeout(timer)
    }
  }, [])

  const failed = status === 'error'
  const ready = status === 'ready' && delayDone
  const inLesson = !failed && screen === 'lesson'

  const view: ReactNode = failed ? (
    <ErrorPanel message={error} />
  ) : screen === 'lesson' ? (
    <LessonScreen />
  ) : screen === 'map' ? (
    <MapScreen />
  ) : (
    <HomeScreen />
  )

  const tree = (
    <>
      {!failed && view}
      <Loading type="circle" active={!ready && !failed} tip="正在前往森林" fadeDuration={0.6} />
      <RotateHint />
    </>
  )

  return inLesson ? <LessonRuntimeProvider>{tree}</LessonRuntimeProvider> : tree
}
