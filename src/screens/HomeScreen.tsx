import { useId, useState } from 'react'
import { sfx } from '@/audio'
import { HomeBackdrop } from '@/art/backgrounds'
import { Fox } from '@/art/Fox'
import { ForestAmbient } from '@/art/ForestAmbient'
import { BookGlyph, ChartGlyph, FoxHeadGlyph, GearGlyph, GlowStar, PawGlyph, StarIcon } from '@/art/icons'
import { useAppStore } from '@/store/useAppStore'
import { StageShell } from '@/ui/StageShell'
import { LearningReportModal, ParentCenterModal, SettingsModal } from './HomeModals'

function WoodLogo() {
  const uid = useId().replace(/:/g, '')
  const wood = `ss-logo-wood-${uid}`
  return (
    <div className="ss-home-logo" aria-label="森林识字乐园">
      <svg className="ss-home-logo-plaque" viewBox="0 0 440 220" aria-hidden focusable="false">
        <defs>
          <linearGradient id={wood} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d3965a" />
            <stop offset="45%" stopColor="#b87841" />
            <stop offset="100%" stopColor="#92562a" />
          </linearGradient>
        </defs>
        {/* 木板后面的绿叶 */}
        <path d="M58 52 C 34 30, 38 8, 64 2 C 78 22, 78 40, 58 52 Z" fill="#6fc043" />
        <path d="M34 66 C 10 56, 2 36, 12 16 C 34 22, 44 44, 34 66 Z" fill="#8bd257" />
        <path d="M396 190 C 418 172, 438 176, 446 192 C 430 208, 410 206, 396 190 Z" fill="#6fc043" />
        <path d="M372 200 C 388 214, 402 220, 418 218 C 408 202, 392 194, 372 200 Z" fill="#8bd257" />
        {/* 木牌 */}
        <g transform="rotate(-3 220 110)">
          <rect x="26" y="26" width="388" height="168" rx="32" fill={`url(#${wood})`} stroke="#6e3a16" strokeWidth="10" />
          <rect x="38" y="38" width="364" height="144" rx="24" fill="none" stroke="#e7b57c" strokeWidth="4" opacity="0.5" />
          <path d="M56 72 C 120 64, 200 66, 300 70 M64 152 C 140 146, 250 150, 372 144 M150 40 C 180 52, 220 52, 250 42" stroke="#7c4a22" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.28" />
          <circle cx="48" cy="48" r="7" fill="#5e3214" />
          <circle cx="392" cy="170" r="7" fill="#5e3214" />
          <text x="104" y="110" className="ss-logo-text-small" transform="rotate(-2 220 100)">森林</text>
          <text x="72" y="176" className="ss-logo-text-big">识字乐园</text>
        </g>
      </svg>
      <BookGlyph className="ss-home-logo-book" size={64} />
    </div>
  )
}

function StartButtonArt() {
  const uid = useId().replace(/:/g, '')
  const fill = `ss-start-fill-${uid}`
  return (
    <svg viewBox="0 0 260 230" aria-hidden focusable="false">
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe768" />
          <stop offset="55%" stopColor="#ffd034" />
          <stop offset="100%" stopColor="#ffb21c" />
        </linearGradient>
      </defs>
      <rect x="14" y="10" width="232" height="196" rx="48" fill={`url(#${fill})`} stroke="#fff3c0" strokeWidth="9" />
      <path d="M46 36 C 82 22, 178 22, 214 36" stroke="#fff8cf" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.75" />
      <path d="M112 44 Q 112 36 119 40 L 162 63 Q 170 67 162 71 L 119 94 Q 112 98 112 90 Z" fill="#fffdf6" stroke="#f0b23a" strokeWidth="3" />
      <text x="130" y="162" textAnchor="middle" className="ss-start-btn-text">开始冒险</text>
    </svg>
  )
}

/** 首页：森林入口、木牌 Logo、三木牌菜单、小狐狸向导与大黄开始冒险按钮 */
export function HomeScreen() {
  const openMap = useAppStore((s) => s.openMap)
  const lessons = useAppStore((s) => s.lessons)
  const progress = useAppStore((s) => s.progress)
  const totalStars = lessons.reduce((sum, l) => sum + (progress[l.content.id]?.stars ?? 0), 0)
  const [modal, setModal] = useState<'parent' | 'report' | 'settings' | null>(null)

  return (
    <StageShell
      scene="home"
      className="ss-home"
      backdrop={<HomeBackdrop />}
      ambient={<ForestAmbient variant="home" />}
      overlay={
        <>
          <SettingsModal open={modal === 'settings'} onClose={() => setModal(null)} />
          <LearningReportModal open={modal === 'report'} onClose={() => setModal(null)} />
          <ParentCenterModal open={modal === 'parent'} onClose={() => setModal(null)} />
        </>
      }
    >
      <div className="ss-home-ui">
          <WoodLogo />

          <nav className="ss-home-menu" aria-label="首页菜单">
            <button type="button" className="ss-wood-pill ss-home-menu-btn" data-tone="green" onClick={() => setModal('parent')}>
              <span className="ss-home-menu-badge">
                <FoxHeadGlyph size={34} />
              </span>
              <span>家长中心</span>
            </button>
            <button type="button" className="ss-wood-pill ss-home-menu-btn" data-tone="blue" onClick={() => setModal('report')}>
              <span className="ss-home-menu-badge">
                <ChartGlyph size={34} />
              </span>
              <span>学习报告</span>
            </button>
            <button type="button" className="ss-wood-pill ss-home-menu-btn" data-tone="amber" onClick={() => setModal('settings')}>
              <span className="ss-home-menu-badge">
                <GearGlyph size={34} />
              </span>
              <span>设置</span>
            </button>
          </nav>

          <div className="ss-star-pill ss-home-stars" aria-label={`当前共有 ${totalStars} 颗星星`}>
            <StarIcon size={44} />
            <span>{totalStars}</span>
          </div>

          <span className="ss-home-fox-shadow" aria-hidden />
          <Fox pose="wave" className="ss-home-fox" />

          <div className="ss-bubble ss-home-bubble">
            <p>
              和我一起
              <br />
              在森林里学习汉字吧！
            </p>
            <PawGlyph size={34} className="ss-home-paw" />
          </div>

          <button
            type="button"
            className="ss-start-btn"
            aria-label="开始冒险"
            onClick={() => {
              sfx.unlock()
              sfx.play('pop')
              openMap()
            }}
          >
            <StartButtonArt />
          </button>
          <GlowStar className="ss-home-sparkle ss-home-sparkle--a" size={32} />
          <GlowStar className="ss-home-sparkle ss-home-sparkle--b" size={22} />
      </div>
    </StageShell>
  )
}
