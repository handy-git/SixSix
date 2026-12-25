import type { ReactNode } from 'react'

interface StageShellProps {
  /** 场景标识；变化时重播背景与内容入场（只传 home/map/play 这类稳定值） */
  scene: string
  className: string
  backdrop: ReactNode
  children: ReactNode
  /** 常驻 HUD（例如暂停键），不随场景切换重建 */
  hud?: ReactNode
  /** 舞台外的弹窗等覆盖层 */
  overlay?: ReactNode
}

/** 全项目统一舞台壳：背景层 + 内容层 + 常驻 HUD + 覆盖层 */
export function StageShell({ scene, className, backdrop, children, hud, overlay }: StageShellProps) {
  return (
    <div className={`ss-screen ${className}`}>
      <div className="ss-stage">
        <div key={`backdrop-${scene}`} className="ss-stage-backdrop" data-scene={scene}>
          {backdrop}
        </div>
        <div key={`scene-${scene}`} className="ss-stage-scene" data-scene={scene}>
          {children}
        </div>
        {hud}
      </div>
      {overlay}
    </div>
  )
}
