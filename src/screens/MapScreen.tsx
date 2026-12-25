import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { Button } from 'animal-island-ui'
import {
  ArrowLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ElephantIcon,
  LockIcon,
  StarIcon,
  TreeIcon,
  Volume2Icon,
} from 'naive-icons'
import { narrator, sfx } from '@/audio'
import { CharacterModel } from '@/three/CharacterModel'
import { Stars } from '@/three/Fx'
import { ISLAND_Y, mapCameraPan } from '@/three/IslandScene'
import { STONE_BODY_RATIO, STONE_PLINTH_RATIO, WordStone } from '@/three/HomeKid'
import { useAppStore } from '@/store/useAppStore'
import { RoundedBox } from '@react-three/drei'
import { toonGradient } from '@/three/toon'

/** 单个字块的世界宽度（缩小后的方格字块，方便一排看多个） */
export const MAP_STONE_WIDTH = 2.45
const MAP_STONE_DEPTH = MAP_STONE_WIDTH * 0.58
const MAP_STONE_TOP_Y = ISLAND_Y + MAP_STONE_WIDTH * (STONE_PLINTH_RATIO + STONE_BODY_RATIO)
const NODE_SPACING = 5.4
const NODE_Z = -0.2
/** 未开放锁定方格的数量（带锁石台占位，不伪造其他汉字） */
const LOCKED_PLACEHOLDERS = 3

function nodeX(index: number): number {
  return -2.2 + index * NODE_SPACING
}

/** 锁定关卡用的灰色方格石台，正面画一把锁 */
function LockedStone({ width }: { width: number }) {
  const plinthH = width * STONE_PLINTH_RATIO
  const height = width * STONE_BODY_RATIO
  const depth = width * 0.56
  const gradientMap = toonGradient()

  const lockTex = useMemoLockTexture()

  return (
    <group>
      <RoundedBox args={[width * 1.06, plinthH, depth * 1.1]} radius={0.08} smoothness={3} position={[0, plinthH / 2, 0]}>
        <meshToonMaterial color="#8e9ba9" gradientMap={gradientMap} />
      </RoundedBox>
      <RoundedBox args={[width, height, depth]} radius={width * 0.12} smoothness={4} position={[0, plinthH + height / 2, 0]}>
        <meshToonMaterial color="#b9c4cf" gradientMap={gradientMap} />
      </RoundedBox>
      <mesh position={[0, plinthH + height / 2, depth / 2 + 0.012]}>
        <planeGeometry args={[width * 0.62, width * 0.62]} />
        <meshBasicMaterial map={lockTex} transparent />
      </mesh>
    </group>
  )
}

function useMemoLockTexture(): THREE.CanvasTexture {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 256
    const ctx = canvas.getContext('2d')!
    ctx.clearRect(0, 0, 256, 256)
    // 锁梁
    ctx.strokeStyle = '#f6f9fc'
    ctx.lineWidth = 26
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.arc(128, 112, 44, Math.PI, 0)
    ctx.stroke()
    // 锁身
    ctx.fillStyle = '#f6f9fc'
    ctx.beginPath()
    ctx.roundRect(64, 106, 128, 104, 22)
    ctx.fill()
    // 钥匙孔
    ctx.fillStyle = '#95a2b0'
    ctx.beginPath()
    ctx.arc(128, 148, 13, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(121, 150, 14, 28)
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])
}

function targetCameraPan(index: number): number {
  if (index === 0) return 0
  return nodeX(index) - 1.4
}

/** Canvas 里的关卡详情：真实字块 + 带锁方格，点击格子小狐狸跳过去，镜头自动跟随 */
export function MapWorld() {
  const lessons = useAppStore((s) => s.lessons)
  const progress = useAppStore((s) => s.progress)
  const characterId = useAppStore((s) => s.characterId)
  const mapIndex = useAppStore((s) => s.mapIndex)
  const setMapIndex = useAppStore((s) => s.setMapIndex)

  const charMoveRef = useRef<THREE.Group>(null)
  const jumpTimeline = useRef<gsap.core.Timeline | null>(null)
  const [hopSignal, setHopSignal] = useState(0)
  const [standingIndex, setStandingIndex] = useState(mapIndex)

  // 进入地图时相机直接对位到当前选中关卡（跳格过程才做平滑跟随）
  useEffect(() => {
    gsap.killTweensOf(mapCameraPan)
    mapCameraPan.x = targetCameraPan(mapIndex)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // 点击下一个方块字：人物按格子跳过去，镜头平滑跟随
  useEffect(() => {
    if (mapIndex === standingIndex) return
    const mover = charMoveRef.current
    if (!mover) return

    jumpTimeline.current?.kill()
    const fromX = mover.position.x
    const fromY = mover.position.y
    const toX = nodeX(mapIndex)
    const steps = Math.max(1, Math.abs(mapIndex - standingIndex))
    const proxy = { t: 0 }

    const tl = gsap.timeline()
    tl.call(() => setHopSignal((n) => n + 1))
    tl.to(proxy, {
      t: 1,
      duration: 0.36 * steps,
      ease: 'none',
      onUpdate: () => {
        const t = proxy.t
        mover.position.x = THREE.MathUtils.lerp(fromX, toX, t)
        const hopArc = Math.abs(Math.sin(t * steps * Math.PI)) * 1.45
        const baseY = THREE.MathUtils.lerp(fromY, MAP_STONE_TOP_Y, Math.min(1, t * 1.4))
        mover.position.y = baseY + hopArc
      },
      onComplete: () => {
        mover.position.set(toX, MAP_STONE_TOP_Y, NODE_Z)
      },
    })
    jumpTimeline.current = tl

    gsap.to(mapCameraPan, { x: targetCameraPan(mapIndex), duration: 0.68, ease: 'power2.inOut' })
    setStandingIndex(mapIndex)
  }, [mapIndex, standingIndex])

  useEffect(
    () => () => {
      jumpTimeline.current?.kill()
      gsap.killTweensOf(mapCameraPan)
    },
    [],
  )

  const pickNode = (index: number): void => {
    sfx.play('tap')
    setMapIndex(index)
  }

  return (
    <group>
      {/* 真实课程节点（当前课程目录只有「大」一课，就只画真实字块，不伪造其他开放汉字） */}
      {lessons.map((lesson, i) => {
        const stars = progress[lesson.content.id]?.stars ?? 0
        const selected = mapIndex === i
        return (
          <group key={lesson.content.id} position={[nodeX(i), ISLAND_Y, NODE_Z]}>
            {selected && (
              <mesh rotation-x={-Math.PI / 2} position-y={0.03}>
                <ringGeometry args={[MAP_STONE_WIDTH * 0.74, MAP_STONE_WIDTH * 0.96, 48]} />
                <meshBasicMaterial color="#ffe14d" transparent opacity={0.65} depthWrite={false} />
              </mesh>
            )}
            <WordStone hanzi={lesson.hanzi} width={MAP_STONE_WIDTH} />
            {stars > 0 && (
              <group position={[0, 0.28, MAP_STONE_DEPTH * 0.62]}>
                <Stars count={3} earned={stars} size={0.34} />
              </group>
            )}
            <mesh
              position={[0, MAP_STONE_WIDTH * 0.6, 0]}
              onClick={(e) => {
                e.stopPropagation()
                pickNode(i)
              }}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer'
              }}
              onPointerOut={() => {
                document.body.style.cursor = ''
              }}
            >
              <boxGeometry args={[MAP_STONE_WIDTH * 1.4, MAP_STONE_WIDTH * 1.5, MAP_STONE_DEPTH * 1.4]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
          </group>
        )
      })}

      {/* 灰色带锁方格：表示还没开放的关卡位置 */}
      {Array.from({ length: LOCKED_PLACEHOLDERS }, (_, k) => {
        const index = lessons.length + k
        const selected = mapIndex === index
        return (
          <group key={`locked-${index}`} position={[nodeX(index), ISLAND_Y, NODE_Z]}>
            {selected && (
              <mesh rotation-x={-Math.PI / 2} position-y={0.03}>
                <ringGeometry args={[MAP_STONE_WIDTH * 0.74, MAP_STONE_WIDTH * 0.94, 48]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0.5} depthWrite={false} />
              </mesh>
            )}
            <LockedStone width={MAP_STONE_WIDTH} />
            <mesh
              position={[0, MAP_STONE_WIDTH * 0.6, 0]}
              onClick={(e) => {
                e.stopPropagation()
                pickNode(index)
              }}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer'
              }}
              onPointerOut={() => {
                document.body.style.cursor = ''
              }}
            >
              <boxGeometry args={[MAP_STONE_WIDTH * 1.4, MAP_STONE_WIDTH * 1.5, MAP_STONE_DEPTH * 1.4]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
          </group>
        )
      })}

      {/* 人物站在当前选中的字块顶面上，切格时 GSAP 驱动跳过去 */}
      <group ref={charMoveRef} position={[nodeX(mapIndex), MAP_STONE_TOP_Y, NODE_Z]}>
        <CharacterModel characterId={characterId} height={2.05} hopSignal={hopSignal} rotationY={0} />
      </group>
    </group>
  )
}

/** Canvas 上面的关卡详情 HUD：返回键、章节木牌、左右切格按钮、底部详情大卡 */
export function MapHud() {
  const lessons = useAppStore((s) => s.lessons)
  const progress = useAppStore((s) => s.progress)
  const mapIndex = useAppStore((s) => s.mapIndex)
  const setMapIndex = useAppStore((s) => s.setMapIndex)
  const goHome = useAppStore((s) => s.goHome)
  const openLesson = useAppStore((s) => s.openLesson)
  const soundEnabled = useAppStore((s) => s.soundEnabled)

  const totalNodes = lessons.length + LOCKED_PLACEHOLDERS
  const lesson = lessons[mapIndex]
  const stars = lesson ? (progress[lesson.content.id]?.stars ?? 0) : 0
  const totalStars = lessons.reduce((sum, l) => sum + (progress[l.content.id]?.stars ?? 0), 0)

  const firstWord = lesson?.content.learn.words[0]
  const wordIcon = firstWord?.icon === 'elephant' ? <ElephantIcon size={40} /> : null

  return (
    <div className="ss-map-hud">
      <div className="ss-map-top">
        <button type="button" className="ss-round-wood-btn" aria-label="返回首页" onClick={goHome}>
          <ArrowLeftIcon size={22} />
        </button>
        <div className="ss-chapter-plaque">
          <TreeIcon size={22} />
          <span>第一章：森林探险</span>
        </div>
        <div className="ss-top-star-pill">
          <StarIcon size={22} />
          <span>{totalStars}</span>
        </div>
      </div>

      {/* 左右切换关卡按钮：点向右按钮人物跳到下一个格子 */}
      <button
        type="button"
        className="ss-map-nav-btn"
        data-side="left"
        aria-label="上一个字格"
        disabled={mapIndex <= 0}
        onClick={() => setMapIndex(Math.max(0, mapIndex - 1))}
      >
        <ChevronLeftIcon size={24} />
      </button>
      <button
        type="button"
        className="ss-map-nav-btn"
        data-side="right"
        aria-label="下一个字格"
        disabled={mapIndex >= totalNodes - 1}
        onClick={() => setMapIndex(Math.min(totalNodes - 1, mapIndex + 1))}
      >
        <ChevronRightIcon size={24} />
      </button>

      <div className="ss-map-detail-card">
        {lesson ? (
          <>
            <div className="ss-map-char-box">
              <span className="ss-map-big-char">{lesson.content.char}</span>
            </div>
            <div className="ss-map-word-box">
              {wordIcon && <span className="ss-map-word-icon">{wordIcon}</span>}
              <div className="ss-map-word-text">
                <strong>{firstWord?.text ?? lesson.content.char}</strong>
                <span>{lesson.content.pinyin}</span>
              </div>
              <div className="ss-map-stars-row">
                {[1, 2, 3].map((n) => (
                  <span key={n} data-earned={n <= stars ? 'true' : 'false'}>
                    <StarIcon size={16} />
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              className="ss-round-speaker-btn"
              aria-label="朗读汉字"
              onClick={() => {
                if (!soundEnabled) return
                sfx.unlock()
                narrator.say(lesson.content.learn.speech)
              }}
            >
              <Volume2Icon size={22} />
            </button>
            <Button
              size="large"
              type="primary"
              className="ss-map-start-btn"
              onClick={() => {
                sfx.play('pop')
                void openLesson(lesson.content.id)
              }}
            >
              {stars > 0 ? '再学一次' : '开始闯关'}
            </Button>
          </>
        ) : (
          <div className="ss-map-locked-info">
            <span className="ss-map-lock-circle">
              <LockIcon size={24} />
            </span>
            <div className="ss-map-locked-text">
              <strong>这一关还没开放</strong>
              <span>先学会前面的「{lessons[0]?.content.char ?? '大'}」字就能继续往前啦</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
