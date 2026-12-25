import { useRef, useState } from 'react'
import { Button } from 'animal-island-ui'
import { BarChartIcon, BookOpenIcon, PawPrintIcon, SettingsIcon, StarIcon } from 'naive-icons'
import { sfx } from '@/audio'
import { CharacterModel } from '@/three/CharacterModel'
import { getCharacterOption } from '@/three/characters'
import { ISLAND_Y } from '@/three/IslandScene'
import { useAppStore } from '@/store/useAppStore'
import { useInset } from '@/ui/Hud'
import { CharacterSettingsModal, LearningReportModal, ParentCenterModal } from './HomeModals'

/** Canvas 里的首页部分：小狐狸向导站在森林入口的小路上 */
export function HomeWorld() {
  const characterId = useAppStore((s) => s.characterId)
  const [hopSignal, setHopSignal] = useState(0)

  const interact = (): void => {
    setHopSignal((n) => n + 1)
    sfx.play('pop')
  }

  return (
    <group position={[-2.2, ISLAND_Y, 1.0]}>
      <CharacterModel
        characterId={characterId}
        height={3.0}
        rotationY={0.16}
        hopSignal={hopSignal}
        onClick={interact}
      />
    </group>
  )
}

/** Canvas 上面的首页 HUD：木质挂牌、左侧三按钮、星星胶囊、狐狸气泡与大黄开始冒险按钮 */
export function HomeHud() {
  const characterId = useAppStore((s) => s.characterId)
  const openMap = useAppStore((s) => s.openMap)
  const lessons = useAppStore((s) => s.lessons)
  const progress = useAppStore((s) => s.progress)
  const totalStars = lessons.reduce((sum, l) => sum + (progress[l.content.id]?.stars ?? 0), 0)

  const [modal, setModal] = useState<'parent' | 'report' | 'settings' | null>(null)
  const topRef = useRef<HTMLDivElement>(null)
  useInset(topRef, 'top')

  return (
    <div className="ss-home-screen-hud">
      <div ref={topRef} className="ss-home-top-left-cluster">
        {/* 左上木质挂牌 Logo */}
        <div className="ss-wood-logo" aria-label="森林识字乐园">
          <span className="ss-wood-nail" data-side="l" />
          <span className="ss-wood-nail" data-side="r" />
          <span className="ss-wood-logo-small">森林</span>
          <span className="ss-wood-logo-big">识字乐园</span>
          <span className="ss-wood-book" aria-hidden>
            <BookOpenIcon size={22} />
          </span>
        </div>
      </div>

      {/* 左侧竖排木牌按钮：家长中心 / 学习报告 / 设置 */}
      <div className="ss-home-side-menu">
        <button type="button" className="ss-wood-menu-btn" onClick={() => setModal('parent')}>
          <span className="ss-wood-menu-icon">
            <img src={getCharacterOption(characterId).thumb} alt="" />
          </span>
          <span>家长中心</span>
        </button>
        <button type="button" className="ss-wood-menu-btn" onClick={() => setModal('report')}>
          <span className="ss-wood-menu-icon">
            <BarChartIcon size={20} />
          </span>
          <span>学习报告</span>
        </button>
        <button type="button" className="ss-wood-menu-btn" onClick={() => setModal('settings')}>
          <span className="ss-wood-menu-icon">
            <SettingsIcon size={20} />
          </span>
          <span>设置</span>
        </button>
      </div>

      {/* 右上星星计数胶囊 */}
      <div className="ss-top-star-pill" aria-label={`当前共有 ${totalStars} 颗星星`}>
        <StarIcon size={24} />
        <span>{totalStars}</span>
      </div>

      {/* 狐狸旁边的气泡 */}
      <div className="ss-fox-bubble">
        <p>和我一起在森林里学习汉字吧</p>
        <PawPrintIcon size={22} className="ss-fox-paw" />
      </div>

      {/* 大黄「开始冒险」按钮 */}
      <div className="ss-start-adventure">
        <Button
          size="large"
          type="primary"
          className="ss-adventure-btn"
          onClick={() => {
            sfx.unlock()
            sfx.play('pop')
            openMap()
          }}
        >
          <span className="ss-play-triangle" aria-hidden />
          <span className="ss-adventure-label">开始冒险</span>
        </Button>
      </div>

      <CharacterSettingsModal open={modal === 'settings'} onClose={() => setModal(null)} />
      <LearningReportModal open={modal === 'report'} onClose={() => setModal(null)} />
      <ParentCenterModal open={modal === 'parent'} onClose={() => setModal(null)} />
    </div>
  )
}
