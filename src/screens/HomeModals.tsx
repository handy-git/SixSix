import { useEffect, useState } from 'react'
import { Button, Modal } from 'animal-island-ui'
import { CheckCircleIcon, StarIcon } from 'naive-icons'
import { useAppStore } from '@/store/useAppStore'
import { CHARACTERS } from '@/three/characters'

interface ModalCommonProps {
  open: boolean
  onClose: () => void
}

/** 设置：切换开源角色模型（选择持久化保存在本地） */
export function CharacterSettingsModal({ open, onClose }: ModalCommonProps) {
  const characterId = useAppStore((s) => s.characterId)
  const setCharacter = useAppStore((s) => s.setCharacter)

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="人物设置"
      width={720}
      typewriter={false}
      maskClosable
      className="ss-forest-modal"
      footer={
        <Button size="large" type="primary" className="ss-yellow-cta" onClick={onClose}>
          完成
        </Button>
      }
    >
      <div className="ss-char-grid">
        {CHARACTERS.map((c) => {
          const selected = c.id === characterId
          return (
            <button
              key={c.id}
              type="button"
              className="ss-char-card"
              data-selected={selected ? 'true' : 'false'}
              onClick={() => setCharacter(c.id)}
              aria-pressed={selected}
            >
              <span className="ss-char-thumb-wrap">
                <img className="ss-char-thumb" src={c.thumb} alt={c.name} />
                {selected && (
                  <span className="ss-char-check">
                    <CheckCircleIcon size={20} />
                  </span>
                )}
              </span>
              <span className="ss-char-name">{c.name}</span>
              <span className="ss-char-tag">{c.tag}</span>
            </button>
          )
        })}
      </div>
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
      title="学习报告"
      width={560}
      typewriter={false}
      maskClosable
      className="ss-forest-modal"
      footer={
        <Button size="large" type="primary" onClick={onClose}>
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
          return (
            <div key={lesson.content.id} className="ss-report-row">
              <span className="ss-report-title">第 {i + 1} 关 · {lesson.content.char}</span>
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
export function ParentCenterModal({ open, onClose }: ModalCommonProps) {
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const setSoundEnabled = useAppStore((s) => s.setSoundEnabled)
  const resetProgress = useAppStore((s) => s.resetProgress)
  const [confirmReset, setConfirmReset] = useState(false)

  useEffect(() => {
    if (!open) setConfirmReset(false)
  }, [open])

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="家长中心"
      width={560}
      typewriter={false}
      maskClosable
      className="ss-forest-modal"
      footer={
        <Button size="large" type="primary" onClick={onClose}>
          完成
        </Button>
      }
    >
      <div className="ss-parent-rows">
        <div className="ss-parent-row">
          <div className="ss-parent-text">
            <strong>音效与朗读</strong>
            <span>{soundEnabled ? '提示音和汉字朗读已开启' : '已静音，学习流程照常进行'}</span>
          </div>
          <Button size="large" type={soundEnabled ? 'default' : 'primary'} onClick={() => setSoundEnabled(!soundEnabled)}>
            {soundEnabled ? '关闭声音' : '开启声音'}
          </Button>
        </div>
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
      <p className="ss-modal-note">课程按玩、认、练、写、说五步进行；说的环节不支持语音识别时可点“我读好了”继续</p>
    </Modal>
  )
}
