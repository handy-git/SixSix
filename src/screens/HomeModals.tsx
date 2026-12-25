import { useEffect, useState } from 'react'
import { Button, Modal } from 'animal-island-ui'
import { ChartGlyph, FoxHeadGlyph, GearGlyph, StarIcon } from '@/art/icons'
import { useAppStore } from '@/store/useAppStore'

interface ModalCommonProps {
  open: boolean
  onClose: () => void
}

interface ParentCenterProps extends ModalCommonProps {
  onOpenReport: () => void
  onOpenSettings: () => void
}

/** 音效与朗读开关（设置和家长中心共用） */
function SoundToggleRow() {
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const setSoundEnabled = useAppStore((s) => s.setSoundEnabled)

  return (
    <div className="ss-parent-row">
      <div className="ss-parent-text">
        <strong>音效与朗读</strong>
        <span>{soundEnabled ? '提示音和汉字朗读已开启' : '已静音，学习流程照常进行'}</span>
      </div>
      <Button size="large" type={soundEnabled ? 'default' : 'primary'} onClick={() => setSoundEnabled(!soundEnabled)}>
        {soundEnabled ? '关闭声音' : '开启声音'}
      </Button>
    </div>
  )
}

/** 设置：声音开关与使用说明 */
export function SettingsModal({ open, onClose }: ModalCommonProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        <span className="ss-modal-heading">
          <GearGlyph size={22} />
          <span>设置</span>
        </span>
      }
      width={560}
      typewriter={false}
      maskClosable
      className="ss-forest-modal"
      footer={
        <Button size="large" type="primary" className="ss-yellow-cta" onClick={onClose}>
          完成
        </Button>
      }
    >
      <div className="ss-parent-rows">
        <SoundToggleRow />
        <div className="ss-parent-row">
          <div className="ss-parent-text">
            <strong>画面方向</strong>
            <span>请把手机或平板横过来使用，竖屏会自动提示旋转</span>
          </div>
        </div>
      </div>
      <p className="ss-modal-note">六六识字 · 森林识字乐园　向导：绿围巾小狐狸</p>
    </Modal>
  )
}

/** 学习报告：展示真实本地学习记录与星星 */
export function LearningReportModal({ open, onClose }: ModalCommonProps) {
  const lessons = useAppStore((s) => s.lessons)
  const progress = useAppStore((s) => s.progress)
  const totalStars = lessons.reduce((sum, l) => sum + (progress[l.content.id]?.stars ?? 0), 0)

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        <span className="ss-modal-heading">
          <ChartGlyph size={22} />
          <span>学习报告</span>
        </span>
      }
      width={560}
      typewriter={false}
      maskClosable
      className="ss-forest-modal"
      footer={
        <Button size="large" type="primary" className="ss-yellow-cta" onClick={onClose}>
          知道了
        </Button>
      }
    >
      <div className="ss-report-summary">
        <span className="ss-report-stars">
          <StarIcon size={24} />
          累计星星 {totalStars} / {lessons.length * 3}
        </span>
        <span className="ss-modal-tip">已学会 {lessons.filter((l) => (progress[l.content.id]?.stars ?? 0) > 0).length} 个字</span>
      </div>
      <div className="ss-report-list">
        {lessons.map((lesson, i) => {
          const stars = progress[lesson.content.id]?.stars ?? 0
          const word = lesson.content.learn.words[0]?.text ?? lesson.content.char
          const Preview = lesson.art.preview
          return (
            <div key={lesson.content.id} className="ss-report-row">
              <span className="ss-report-preview">
                <Preview detailed={false} />
              </span>
              <span className="ss-report-title">第 {i + 1} 关 · {lesson.content.char}（{word}）</span>
              <span className="ss-report-pinyin">{lesson.content.pinyin}</span>
              <span className="ss-report-stars-icons">
                {[1, 2, 3].map((n) => (
                  <span key={n} data-earned={n <= stars ? 'true' : 'false'}>
                    <StarIcon size={20} />
                  </span>
                ))}
              </span>
              <span className="ss-report-state" data-done={stars > 0 ? 'true' : 'false'}>
                {stars > 0 ? '已学会' : '还没学'}
              </span>
            </div>
          )
        })}
      </div>
    </Modal>
  )
}

/** 家长中心：音效开关、进度重置（二次确认）、说明 */
export function ParentCenterModal({ open, onClose, onOpenReport, onOpenSettings }: ParentCenterProps) {
  const resetProgress = useAppStore((s) => s.resetProgress)
  const [confirmReset, setConfirmReset] = useState(false)

  useEffect(() => {
    if (!open) setConfirmReset(false)
  }, [open])

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        <span className="ss-modal-heading">
          <FoxHeadGlyph size={24} />
          <span>家长中心</span>
        </span>
      }
      width={560}
      typewriter={false}
      maskClosable
      className="ss-forest-modal"
      footer={
        <Button size="large" type="primary" className="ss-yellow-cta" onClick={onClose}>
          完成
        </Button>
      }
    >
      <div className="ss-parent-rows">
        <SoundToggleRow />
        <div className="ss-parent-row">
          <div className="ss-parent-text">
            <strong>学习进度重置</strong>
            <span>清空本机保存的星星记录，让孩子从头再闯一次</span>
          </div>
          {confirmReset ? (
            <div className="ss-parent-confirm">
              <Button size="large" danger type="primary" onClick={() => { resetProgress(); setConfirmReset(false) }}>
                确定清空
              </Button>
              <Button size="large" onClick={() => setConfirmReset(false)}>
                取消
              </Button>
            </div>
          ) : (
            <Button size="large" onClick={() => setConfirmReset(true)}>
              重置记录
            </Button>
          )}
        </div>
      </div>
      <div className="ss-parent-shortcuts" aria-label="更多家长功能">
        <Button size="large" onClick={onOpenReport}>学习报告</Button>
        <Button size="large" onClick={onOpenSettings}>设置</Button>
      </div>
      <p className="ss-modal-note">课程按玩、认、练、写、说五步进行；说的环节不支持语音识别时可点“我读好了”继续</p>
    </Modal>
  )
}
