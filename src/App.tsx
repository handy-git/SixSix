import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Button, Card, Loading } from 'animal-island-ui'
import { installAudioUnlock } from '@/audio'
import { LessonRuntimeProvider } from '@/lesson/LessonRuntime'
import { HomeHud, HomeWorld } from '@/screens/HomeScreen'
import { MapHud, MapWorld } from '@/screens/MapScreen'
import { LessonHud, LessonWorld } from '@/screens/LessonScreen'
import { useAppStore } from '@/store/useAppStore'
import { CameraRig, CAMERA_FOV, Lighting, Scenery } from '@/three/IslandScene'
import { palette } from '@/three/palette'
import '@/ui/hud.css'

/** 第一帧画完之后再撤掉加载画面，避免露出空白 */
function SceneReadySignal() {
  const done = useRef(false)
  useFrame(() => {
    if (done.current) return
    done.current = true
    requestAnimationFrame(() => useAppStore.getState().markSceneReady())
  })
  return null
}

function ErrorPanel({ message }: { message: string | null }) {
  return (
    <div className="ss-error">
      <Card>
        <div className="ss-dialog-body">
          <span className="ss-line">小岛的内容没能读出来</span>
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
      <span>横屏后，小岛会铺展开来</span>
    </div>
  )
}

export default function App() {
  const status = useAppStore((state) => state.status)
  const error = useAppStore((state) => state.error)
  const screen = useAppStore((state) => state.screen)
  const sceneReady = useAppStore((state) => state.sceneReady)
  const [delayDone, setDelayDone] = useState(false)

  useEffect(() => {
    void useAppStore.getState().init()
    const uninstallAudio = installAudioUnlock()
    // 加载画面至少停一下，让它像一次入场而不是闪一下
    const timer = window.setTimeout(() => setDelayDone(true), 900)
    return () => {
      uninstallAudio()
      window.clearTimeout(timer)
    }
  }, [])

  const failed = status === 'error'
  const inLesson = !failed && screen === 'lesson'
  const inMap = !failed && screen === 'map'
  const ready = status === 'ready' && sceneReady && delayDone

  const tree: ReactNode = (
    <>
      <Canvas
        flat
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ fov: CAMERA_FOV, near: 0.1, far: 260 }}
        onCreated={(state) => {
          // 开发时方便在控制台里检查场景
          if (import.meta.env.DEV) Object.assign(window, { __scene: state.scene, __gl: state.gl, __camera: state.camera })
        }}
      >
        <color attach="background" args={[palette.skyHorizon]} />
        <fog attach="fog" args={[palette.skyHorizon, 52, 155]} />
        <Lighting />
        <CameraRig />
        <Scenery />
        <SceneReadySignal />
        {!failed && (inLesson ? <LessonWorld /> : inMap ? <MapWorld /> : <HomeWorld />)}
      </Canvas>
      {failed ? (
        <ErrorPanel message={error} />
      ) : (
        <div className="ss-hud-root">
          <div className="ss-hud">{inLesson ? <LessonHud /> : inMap ? <MapHud /> : <HomeHud />}</div>
        </div>
      )}
      <Loading type="circle" active={!ready && !failed} tip="正在前往小岛" fadeDuration={0.9} />
      <RotateHint />
    </>
  )

  return inLesson ? <LessonRuntimeProvider>{tree}</LessonRuntimeProvider> : tree
}
