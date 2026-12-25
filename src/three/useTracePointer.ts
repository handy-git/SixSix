import { useEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import type { StrokePoint } from '@/content/types'
import { fromUnitX, fromUnitY } from './hanziGeometry'

export interface TraceHandlers {
  start(point: StrokePoint): void
  move(point: StrokePoint): void
  end(): void
}

/** 落在纸面这个范围之外不算落笔 */
const PAPER_LIMIT = 0.55

/**
 * 把画布上的指针动作换算成字坐标交给 handlers。
 * target 是按 1:1 字框缩放的分组（局部坐标 [-0.5, 0.5]），指针落在它的平面上才算数。
 * 用指针捕获，所以手指划出木牌也不会断。
 */
export function useTracePointer(target: RefObject<THREE.Object3D | null>, handlers: TraceHandlers, active = true): void {
  const { gl, camera } = useThree()
  const latest = useRef(handlers)
  latest.current = handlers

  const tools = useMemo(
    () => ({ raycaster: new THREE.Raycaster(), plane: new THREE.Plane(), ndc: new THREE.Vector2(), hit: new THREE.Vector3(), normal: new THREE.Vector3(), origin: new THREE.Vector3() }),
    [],
  )

  useEffect(() => {
    if (!active) return
    const element = gl.domElement
    let tracing = false

    const toChar = (event: PointerEvent): StrokePoint | null => {
      const object = target.current
      if (!object) return null
      const rect = element.getBoundingClientRect()
      tools.ndc.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
      tools.raycaster.setFromCamera(tools.ndc, camera)
      object.updateWorldMatrix(true, false)
      tools.normal.set(0, 0, 1).transformDirection(object.matrixWorld)
      tools.origin.setFromMatrixPosition(object.matrixWorld)
      tools.plane.setFromNormalAndCoplanarPoint(tools.normal, tools.origin)
      if (!tools.raycaster.ray.intersectPlane(tools.plane, tools.hit)) return null
      const local = object.worldToLocal(tools.hit.clone())
      if (Math.abs(local.x) > PAPER_LIMIT || Math.abs(local.y) > PAPER_LIMIT) return null
      return [fromUnitX(local.x), fromUnitY(local.y)]
    }

    const onDown = (event: PointerEvent): void => {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      const point = toChar(event)
      if (!point) return
      tracing = true
      try {
        element.setPointerCapture(event.pointerId)
      } catch {
        // 个别浏览器不支持指针捕获，照样继续
      }
      latest.current.start(point)
      event.preventDefault()
    }
    const onMove = (event: PointerEvent): void => {
      if (!tracing) return
      const point = toChar(event)
      if (point) latest.current.move(point)
    }
    const onUp = (): void => {
      if (!tracing) return
      tracing = false
      latest.current.end()
    }

    element.addEventListener('pointerdown', onDown)
    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerup', onUp)
    element.addEventListener('pointercancel', onUp)
    return () => {
      element.removeEventListener('pointerdown', onDown)
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerup', onUp)
      element.removeEventListener('pointercancel', onUp)
    }
  }, [active, gl, camera, target, tools])
}
