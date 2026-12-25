import { useEffect, useRef, type ElementType, type ReactNode, type RefObject } from 'react'
import { Button, Card, Modal, Tag, Typewriter } from 'animal-island-ui'
import { CloseIcon, ElephantIcon, RabbitIcon, Volume2Icon } from 'naive-icons'
import type { WordItem } from '@/content/types'
import { useAppStore } from '@/store/useAppStore'

/** 量出这块 HUD 的高度（含安全区内边距），告诉 3D 场景把这里让出来 */
export function useInset(ref: RefObject<HTMLElement | null>, edge: 'top' | 'bottom'): void {
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const report = (): void => useAppStore.getState().setInset(edge, Math.ceil(element.getBoundingClientRect().height))
    report()
    const observer = new ResizeObserver(report)
    observer.observe(element)
    return () => {
      observer.disconnect()
      useAppStore.getState().setInset(edge, 0)
    }
  }, [ref, edge])
}

export function TopBar({ step, total, onExit, onReplay }: { step: number; total: number; onExit: () => void; onReplay: () => void }) {
  return (
    <div className="ss-topbar">
      <Button type="text" size="large" aria-label="退出学习" icon={<CloseIcon size={20} />} onClick={onExit} />
      <StageSteps total={total} current={step} />
      <Button type="text" size="large" aria-label="再听一遍" icon={<Volume2Icon size={20} />} onClick={onReplay} />
    </div>
  )
}

const STEP_LABELS = ['玩', '认', '练', '写', '说'] as const

/** 五个学习步骤：做完的是淡色，当前的是强调色 */
export function StageSteps({ total, current }: { total: number; current: number }) {
  return (
    <div className="ss-steps" role="list" aria-label="学习进度">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          role="listitem"
          className="ss-step"
          data-state={i < current ? 'done' : i === current ? 'now' : 'todo'}
          aria-label={`第 ${i + 1} 步：${STEP_LABELS[i] ?? i + 1}`}
        >
          <span className="ss-step-index">{i + 1}</span>
          <span>{STEP_LABELS[i] ?? i + 1}</span>
        </span>
      ))}
    </div>
  )
}

interface DialogProps {
  /** 说话人名字 */
  who?: string
  /** 自定义头像节点，不传默认小兔 */
  icon?: ReactNode
  /** 换一个值就重新打一遍字 */
  lineKey: string | number
  line: ReactNode
  extra?: ReactNode
  actions?: ReactNode
}

/** 小岛的向导在底部说话：动森式的对话框，字一个个蹦出来 */
export function Dialog({ who = '小兔', icon, lineKey, line, extra, actions }: DialogProps) {
  const ref = useRef<HTMLElement>(null)
  useInset(ref, 'bottom')
  return (
    <footer ref={ref} className="ss-dialog">
      <Card className="ss-dialog-card">
        <div className="ss-dialog-body">
          <div className="ss-dialog-head">
            {icon ?? <RabbitIcon size={32} />}
            <span className="ss-who">{who}</span>
          </div>
          <p className="ss-line">
            <Typewriter key={lineKey} speed={70}>
              {line}
            </Typewriter>
          </p>
          {extra}
          {actions}
        </div>
      </Card>
    </footer>
  )
}

/** 把句子里的目标字标成强调色 */
export function highlight(text: string, char: string): ReactNode[] {
  return text
    .split(char)
    .map((part, i, parts) => (
      <span key={i}>
        {part}
        {i < parts.length - 1 && <em>{char}</em>}
      </span>
    ))
}

const WORD_ICONS: Record<string, ElementType<{ size?: number }>> = {
  elephant: ElephantIcon,
}

/** 认字环节的组词，目标字用强调色 */
export function WordChips({ words, char }: { words: WordItem[]; char: string }) {
  return (
    <div className="ss-chips">
      {words.map((word) => {
        const Icon = word.icon ? WORD_ICONS[word.icon] : undefined
        return (
          <Tag key={word.text} size="large" variant="soft" color="app-yellow">
            {Icon && (
              <span className="ss-chip-icon">
                <Icon size={18} />
              </span>
            )}
            {highlight(word.text, char)}
          </Tag>
        )
      })}
    </div>
  )
}

export function ExitModal({ open, onCancel, onConfirm }: { open: boolean; onCancel: () => void; onConfirm: () => void }) {
  return (
    <Modal
      open={open}
      title="要先回去吗"
      onClose={onCancel}
      maskClosable
      footer={
        <>
          <Button size="large" onClick={onCancel}>
            继续学习
          </Button>
          <Button size="large" type="primary" onClick={onConfirm}>
            回去
          </Button>
        </>
      }
    >
      这一课还没学完，回去后不会记下星星
    </Modal>
  )
}
