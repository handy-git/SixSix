import { useEffect, useState, type FormEvent } from 'react'
import { Button, Modal } from 'animal-island-ui'
import { ChartGlyph, GearGlyph, StarIcon } from '@/art/icons'
import { useAppStore } from '@/store/useAppStore'

interface ModalCommonProps {
  open: boolean
  onClose: () => void
}

interface SettingsModalProps extends ModalCommonProps {
  onOpenReport: () => void
  onOpenAccount: () => void
}

interface CloudAccountModalProps extends ModalCommonProps {
  onBack: () => void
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

/** 学习进度云同步状态与账号入口 */
function CloudSyncRow({ onOpenAccount }: { onOpenAccount: () => void }) {
  const cloudStatus = useAppStore((s) => s.cloudStatus)
  const cloudUsername = useAppStore((s) => s.cloudUsername)

  const statusText = cloudUsername
    ? cloudStatus === 'offline'
      ? `已绑定账号 ${cloudUsername}（离线，进度先保存在本机）`
      : cloudStatus === 'connecting'
        ? `已绑定账号 ${cloudUsername}，正在同步进度…`
        : `已绑定账号 ${cloudUsername}，进度已同步到云端`
    : cloudStatus === 'ready'
      ? '当前是默认用户，进度自动保存在云端；设置账号后可在其他设备登录'
      : cloudStatus === 'connecting'
        ? '正在分配默认用户并连接云同步…'
        : cloudStatus === 'offline'
          ? '云同步暂时不可用，进度仍保存在本机'
          : '进站会自动分配默认用户并同步进度'

  return (
    <div className="ss-parent-row">
      <div className="ss-parent-text">
        <strong>学习进度云同步</strong>
        <span>{statusText}</span>
      </div>
      <Button size="large" type={cloudUsername ? 'default' : 'primary'} onClick={onOpenAccount}>
        {cloudUsername ? '账号' : '设置 / 登录'}
      </Button>
    </div>
  )
}

/** 设置：云同步账号、声音开关、管理员跳关、画面方向、进度重置与学习报告入口（首页左下角小按钮进入） */
export function SettingsModal({ open, onClose, onOpenReport, onOpenAccount }: SettingsModalProps) {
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
        <CloudSyncRow onOpenAccount={onOpenAccount} />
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
      <p className="ss-modal-note">课程按 玩 → 认 → 练 → 写 → 说 进行；进度先保存在本机，并会自动同步到云端。</p>
    </Modal>
  )
}

type SyncMode = 'register' | 'login'

function errorMessage(error: unknown): string {
  return error instanceof Error && error.message ? error.message : '操作失败，请稍后再试'
}

/** 账号同步：把当前默认用户设置账号密码，或登录已有账号同步进度 */
export function CloudAccountModal({ open, onClose, onBack }: CloudAccountModalProps) {
  const cloudStatus = useAppStore((s) => s.cloudStatus)
  const cloudUsername = useAppStore((s) => s.cloudUsername)
  const registerCloud = useAppStore((s) => s.registerCloud)
  const loginCloud = useAppStore((s) => s.loginCloud)
  const logoutCloud = useAppStore((s) => s.logoutCloud)
  const [mode, setMode] = useState<SyncMode>('register')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<{ tone: 'ok' | 'warn'; text: string } | null>(null)

  useEffect(() => {
    if (!open) {
      setPassword('')
      setError(null)
      setFeedback(null)
      setBusy(false)
    }
  }, [open])

  useEffect(() => {
    if (cloudUsername) setPassword('')
  }, [cloudUsername])

  const switchMode = (next: SyncMode) => {
    if (busy) return
    setMode(next)
    setError(null)
    setFeedback(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (busy) return
    setError(null)
    setFeedback(null)
    const name = username.trim()
    if (!name || !password) {
      setError('请填写账号和密码')
      return
    }
    setBusy(true)
    try {
      const result = mode === 'register' ? await registerCloud(name, password) : await loginCloud(name, password)
      if (result.synced) {
        setFeedback({
          tone: 'ok',
          text:
            mode === 'register'
              ? `已设置账号「${result.username}」，本机进度已保存到云端`
              : `已登录「${result.username}」，进度已同步`,
        })
      } else {
        setFeedback({
          tone: 'warn',
          text: `账号已${mode === 'register' ? '设置' : '登录'}，但进度还没同步：${result.warning ?? '稍后会自动重试'}`,
        })
      }
      setPassword('')
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  const handleLogout = async () => {
    if (busy) return
    setBusy(true)
    setError(null)
    setFeedback(null)
    try {
      await logoutCloud()
      setFeedback({ tone: 'ok', text: '已退出账号，本机进度仍保留，并以新的默认用户保存' })
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  const statusText = cloudUsername
    ? cloudStatus === 'offline'
      ? '当前离线，进度先保存在本机，联网后会自动同步'
      : cloudStatus === 'connecting'
        ? '正在同步进度…'
        : '进度已同步到云端'
    : cloudStatus === 'ready'
      ? '当前是默认用户：进度自动保存到云端，设置账号后可在其他设备登录同步'
      : cloudStatus === 'connecting'
        ? '正在分配默认用户并连接云同步…'
        : cloudStatus === 'offline'
          ? '云同步暂时不可用，进度仍保存在本机'
          : '进入网站会自动分配默认用户并同步进度'

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        <span className="ss-modal-heading">
          <GearGlyph size={22} />
          <span>学习进度同步</span>
        </span>
      }
      width={560}
      typewriter={false}
      maskClosable
      className="ss-forest-modal"
      footer={
        <>
          <Button size="large" onClick={onBack}>
            返回设置
          </Button>
          <Button size="large" type="primary" className="ss-yellow-cta" onClick={onClose}>
            完成
          </Button>
        </>
      }
    >
      {cloudUsername ? (
        <div className="ss-sync-panel">
          <div className="ss-sync-account-box">
            <span className="ss-sync-account-label">已绑定账号</span>
            <strong className="ss-sync-account-name">{cloudUsername}</strong>
            <span className="ss-sync-status" data-status={cloudStatus}>
              {statusText}
            </span>
          </div>
          <p className="ss-sync-hint">
            换设备打开同一网站，在「设置 → 学习进度云同步」里登录这个账号，就会自动同步进度。
          </p>
          {feedback && (
            <p className={feedback.tone === 'ok' ? 'ss-sync-ok' : 'ss-sync-error'} role="status">
              {feedback.text}
            </p>
          )}
          {error && (
            <p className="ss-sync-error" role="alert">
              {error}
            </p>
          )}
          <div className="ss-sync-actions">
            <Button size="large" loading={busy} disabled={busy} onClick={() => void handleLogout()}>
              退出账号
            </Button>
          </div>
          <p className="ss-sync-hint">退出后本机进度仍会保留，并挂到新的默认用户名下。</p>
        </div>
      ) : (
        <div className="ss-sync-panel">
          <p className="ss-sync-status" data-status={cloudStatus}>
            {statusText}
          </p>
          <div className="ss-sync-switch" role="tablist" aria-label="账号操作">
            <Button
              size="large"
              type={mode === 'register' ? 'primary' : 'default'}
              onClick={() => switchMode('register')}
            >
              设置账号密码
            </Button>
            <Button
              size="large"
              type={mode === 'login' ? 'primary' : 'default'}
              onClick={() => switchMode('login')}
            >
              登录已有账号
            </Button>
          </div>
          <form className="ss-sync-form" onSubmit={(event) => void handleSubmit(event)}>
            <label className="ss-sync-field">
              <span>账号</span>
              <input
                className="ss-sync-input"
                name="username"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value)
                  setError(null)
                }}
                autoComplete="username"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                maxLength={20}
                placeholder="3–20 位中文、字母、数字或下划线"
              />
            </label>
            <label className="ss-sync-field">
              <span>密码</span>
              <input
                className="ss-sync-input"
                name="password"
                type="password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  setError(null)
                }}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                maxLength={64}
                placeholder="至少 6 位"
              />
            </label>
            <p className="ss-sync-hint">
              {mode === 'register'
                ? '设置后会把当前默认用户的进度保存到这个账号。'
                : '登录后会把云端进度和本机进度合并，同一关取较多的星星，然后自动同步。'}
            </p>
            {error && (
              <p className="ss-sync-error" role="alert">
                {error}
              </p>
            )}
            {feedback && (
              <p className={feedback.tone === 'ok' ? 'ss-sync-ok' : 'ss-sync-error'} role="status">
                {feedback.text}
              </p>
            )}
            <Button
              size="large"
              type="primary"
              htmlType="submit"
              block
              loading={busy}
              disabled={busy}
              className="ss-yellow-cta ss-sync-submit"
            >
              {busy ? '正在同步…' : mode === 'register' ? '保存并同步' : '登录并同步'}
            </Button>
          </form>
        </div>
      )}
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