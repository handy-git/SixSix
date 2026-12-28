import { useEffect, useState } from 'react'
import { Button, Modal } from 'animal-island-ui'
import { ChartGlyph, GearGlyph, StarIcon } from '@/art/icons'
import { useAppStore } from '@/store/useAppStore'

interface ModalCommonProps {
  open: boolean
  onClose: () => void
}

interface SettingsModalProps extends ModalCommonProps {
  onOpenReport: () => void
}

/** 音效与朗读开关 */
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

/** 管理员跳关开关（默认关闭）：开启后上课时点左上角步骤圆牌直接跳到那一步 */
function AdminJumpToggleRow() {
  const adminJump = useAppStore((s) => s.adminJump)
  const setAdminJump = useAppStore((s) => s.setAdminJump)

  return (
    <div className="ss-parent-row">
      <div className="ss-parent-text">
        <strong>管理员跳关</strong>
        <span>{adminJump ? '已开启：上课时点左上角 玩/认/练/写/说 直接跳到那一步' : '默认关闭，测试时可开启快速跳关'}</span>
      </div>
      <Button size="large" type={adminJump ? 'default' : 'primary'} onClick={() => setAdminJump(!adminJump)}>
        {adminJump ? '关闭跳关' : '开启跳关'}
      </Button>
    </div>
  )
}

/** 设置：声音开关、管理员跳关、画面方向、进度重置与学习报告入口（首页左下角小按钮进入） */
export function SettingsModal({ open, onClose, onOpenReport }: SettingsModalProps) {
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
        <AdminJumpToggleRow />
        <div className="ss-parent-row">
          <div className="ss-parent-text">
            <strong>画面方向</strong>
            <span>请把手机或平板横过来使用，竖屏会自动提示旋转</span>
          </div>
        </div>
        <div className="ss-parent-row">
          <div className="ss-parent-text">
            <strong>学习进度重置</strong>
            <span>清空本机保存的星星记录，让孩子从头再闯一次</span>
          </div>
          {confirmReset ? (
            <div className="ss-parent-confirm">
              <Button
                size="large"
                danger
                type="primary"
                onClick={() => {
                  resetProgress()
                  setConfirmReset(false)
                }}
              >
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
      <div className="ss-parent-shortcuts" aria-label="更多功能">
        <Button size="large" onClick={onOpenReport}>
          学习报告
        </Button>
      </div>
      <p className="ss-modal-note">课程按 玩 → 认 → 练 → 写 → 说 进行；说的环节不支持语音识别时可点“我读好了”继续</p>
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