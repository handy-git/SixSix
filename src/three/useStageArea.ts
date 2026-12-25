import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import { useAppStore } from '@/store/useAppStore'
import { CAMERA_FOV, CAMERA_POSITION, CAMERA_TARGET } from './IslandScene'

export interface StageArea {
  /** 没被 HUD 挡住的区域，世界单位；上下沿相对相机注视点 */
  width: number
  height: number
  top: number
  bottom: number
}

/**
 * HUD 上下各占一条，3D 内容要摆在中间剩下的地方。
 * 这里把像素换算成 z=0 平面上的世界单位。
 */
export function useStageArea(): StageArea {
  const insetTop = useAppStore((state) => state.insetTop)
  const insetBottom = useAppStore((state) => state.insetBottom)
  const width = useThree((state) => state.size.width)
  const height = useThree((state) => state.size.height)
  return useMemo(() => {
    const distance = CAMERA_POSITION.distanceTo(CAMERA_TARGET)
    const worldHeight = 2 * distance * Math.tan((CAMERA_FOV * Math.PI) / 360)
    const worldWidth = (worldHeight * width) / height
    const worldPerPixel = worldHeight / height
    const top = worldHeight / 2 - insetTop * worldPerPixel
    const bottom = -worldHeight / 2 + insetBottom * worldPerPixel
    return { width: worldWidth, height: top - bottom, top, bottom }
  }, [insetTop, insetBottom, width, height])
}

/** 剩余区域中心点的世界 y */
export function areaCenterY(area: StageArea): number {
  return CAMERA_TARGET.y + (area.top + area.bottom) / 2
}
