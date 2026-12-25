import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { Clone, useAnimations, useGLTF } from '@react-three/drei'
import { groundShadowMaterial, toonifyMaterials, toonGradient } from './toon'
import { getCharacterOption } from './characters'

interface CharacterModelProps {
  characterId: string
  /** 身体目标高度（世界单位，脚底到头顶/背高，不含配饰） */
  height?: number
  position?: [number, number, number]
  /** 额外旋转角度（叠加在模型固有正面角度上） */
  rotationY?: number
  /** 加 1 就开心地原地跳一下 */
  hopSignal?: number
  /** 持续欢呼状态（结算页等） */
  cheering?: boolean
  onClick?: () => void
}

/** 小狐狸的绿围巾与小挎包配饰（相对归一化后的角色身高摆放） */
function FoxAccessories({ height }: { height: number }) {
  const h = height
  return (
    <group>
      {/* 绿围巾圈：斜套在脖子上 */}
      <mesh position={[0, h * 0.64, h * 0.05]} rotation-x={1.28} rotation-z={-0.1}>
        <torusGeometry args={[h * 0.185, h * 0.042, 12, 28]} />
        <meshToonMaterial color="#4fb648" gradientMap={toonGradient()} />
      </mesh>
      {/* 围巾结与下垂角 */}
      <mesh position={[-h * 0.11, h * 0.62, h * 0.2]} rotation-z={0.2}>
        <sphereGeometry args={[h * 0.048, 14, 10]} />
        <meshToonMaterial color="#46a63f" gradientMap={toonGradient()} />
      </mesh>
      <mesh position={[-h * 0.13, h * 0.54, h * 0.21]} rotation-z={0.28}>
        <boxGeometry args={[h * 0.055, h * 0.13, h * 0.028]} />
        <meshToonMaterial color="#4fb648" gradientMap={toonGradient()} />
      </mesh>
      {/* 斜挎小皮带 */}
      <mesh position={[0, h * 0.47, 0]} rotation-x={1.25} rotation-z={0.62}>
        <torusGeometry args={[h * 0.24, h * 0.016, 8, 28]} />
        <meshToonMaterial color="#7a4b2b" gradientMap={toonGradient()} />
      </mesh>
      {/* 身侧小挎包 */}
      <mesh position={[-h * 0.25, h * 0.35, h * 0.02]} rotation-z={-0.14}>
        <boxGeometry args={[h * 0.08, h * 0.15, h * 0.18]} />
        <meshToonMaterial color="#965c33" gradientMap={toonGradient()} />
      </mesh>
    </group>
  )
}

/**
 * 统一的开源角色封装：
 * - 加载与缓存：Drei useGLTF
 * - 实例复制：Drei <Clone>（内部用 SkeletonUtils.clone 处理蒙皮）
 * - 骨骼动画：Drei useAnimations（管理 mixer 生命周期与每帧更新）
 * - 跳跃/欢呼位移：GSAP 时间轴
 * 局部原点为脚底中心。
 */
export function CharacterModel({
  characterId,
  height,
  position = [0, 0, 0],
  rotationY = 0,
  hopSignal = 0,
  cheering = false,
  onClick,
}: CharacterModelProps) {
  const option = getCharacterOption(characterId)
  const targetHeight = height ?? option.defaultHeight
  const gltf = useGLTF(option.model, false)

  const root = useRef<THREE.Group>(null)
  const bounceGroup = useRef<THREE.Group>(null)
  const seenHop = useRef(hopSignal)

  const prepared = useMemo(() => {
    toonifyMaterials(gltf.scene)
    const box = new THREE.Box3().setFromObject(gltf.scene)
    const size = box.getSize(new THREE.Vector3())
    // 凯 Kit 戴帽角色按身体标准高度对齐，避免帽子把身体比例缩得太小
    const referenceHeight = option.rigged ? Math.min(size.y, 2.25) : size.y
    const scale = targetHeight / Math.max(referenceHeight, 0.001)
    return {
      scale,
      yOffset: -box.min.y * scale,
      xOffset: -((box.min.x + box.max.x) / 2) * scale,
      zOffset: -((box.min.z + box.max.z) / 2) * scale,
    }
  }, [gltf.scene, targetHeight, option.rigged])

  const { actions, mixer, names } = useAnimations(option.rigged ? gltf.animations : [], root)

  // 待机动作循环
  useEffect(() => {
    if (!option.rigged) return
    const idle = actions.Unarmed_Idle ?? actions.Idle
    if (idle) {
      idle.reset().setLoop(THREE.LoopRepeat, Infinity).fadeIn(0.2).play()
    }
    return () => {
      idle?.fadeOut(0.15)
    }
  }, [actions, option.rigged])

  // 一次性跳跃结束后回到待机
  useEffect(() => {
    if (!option.rigged || !mixer) return
    const onFinished = (event: { action: THREE.AnimationAction }): void => {
      const name = event.action.getClip().name
      if (name === 'Jump_Full_Short' || name === 'Interact') {
        const idle = actions.Unarmed_Idle ?? actions.Idle
        if (!cheering && idle) {
          event.action.fadeOut(0.2)
          idle.reset().fadeIn(0.2).play()
        }
      }
    }
    mixer.addEventListener('finished', onFinished)
    return () => mixer.removeEventListener('finished', onFinished)
  }, [mixer, actions, cheering])

  // 持续欢呼（流程图结算页的举手欢呼）
  useEffect(() => {
    if (!option.rigged || !mixer) return
    const cheer = actions.Cheer
    const idle = actions.Unarmed_Idle ?? actions.Idle
    if (cheering && cheer) {
      idle?.fadeOut(0.2)
      cheer.reset().setLoop(THREE.LoopRepeat, Infinity).fadeIn(0.2).play()
    } else if (!cheering) {
      cheer?.fadeOut(0.2)
      if (idle && !idle.isRunning()) idle.reset().fadeIn(0.2).play()
    }
  }, [cheering, actions, mixer])

  // 原地轻跳触发：骨骼角色播原生 Jump_Full_Short，动物模型用 GSAP 跳起弧线
  useEffect(() => {
    if (hopSignal === 0 || hopSignal === seenHop.current) return
    seenHop.current = hopSignal
    if (option.rigged) {
      const jump = actions.Jump_Full_Short
      if (jump) {
        (actions.Unarmed_Idle ?? actions.Idle)?.fadeOut(0.12)
        jump.reset().setLoop(THREE.LoopOnce, 1).fadeIn(0.12).play()
      }
    } else if (bounceGroup.current) {
      gsap.killTweensOf(bounceGroup.current.position)
      bounceGroup.current.position.y = 0
      gsap.to(bounceGroup.current.position, {
        y: targetHeight * 0.32,
        duration: 0.22,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out',
      })
    }
  }, [hopSignal, option.rigged, actions, targetHeight])

  // 静态动物模型的轻跳待机与欢呼跳动：用 GSAP 时间轴驱动
  useEffect(() => {
    if (option.rigged || !bounceGroup.current) return
    const ctx = gsap.context(() => {
      if (cheering) {
        gsap.to(bounceGroup.current!.position, {
          y: targetHeight * 0.26,
          duration: 0.3,
          yoyo: true,
          repeat: -1,
          ease: 'power1.out',
        })
        gsap.to(bounceGroup.current!.rotation, { z: 0.06, duration: 0.3, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      } else {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.8 })
        tl.to(bounceGroup.current!.position, { y: targetHeight * 0.09, duration: 0.2, ease: 'power2.out' })
        tl.to(bounceGroup.current!.position, { y: 0, duration: 0.24, ease: 'bounce.out' })
      }
    }, bounceGroup)
    return () => ctx.revert()
  }, [option.rigged, cheering, targetHeight])

  // 抑制未使用变量告警（names 用于调试完整性检查）
  void names

  return (
    <group
      ref={root}
      name="character-avatar"
      position={position}
      rotation-y={rotationY}
      onClick={
        onClick
          ? (e) => {
              e.stopPropagation()
              onClick()
            }
          : undefined
      }
    >
      <mesh rotation-x={-Math.PI / 2} position-y={0.012} scale={[targetHeight * 0.3, targetHeight * 0.24, 1]} material={groundShadowMaterial()}>
        <planeGeometry args={[2, 2]} />
      </mesh>
      <group ref={bounceGroup}>
        <group scale={prepared.scale} position={[prepared.xOffset, prepared.yOffset, prepared.zOffset]} rotation-y={option.baseRotY}>
          <Clone object={gltf.scene} />
        </group>
        {characterId === 'fox' && <FoxAccessories height={targetHeight} />}
      </group>
    </group>
  )
}
