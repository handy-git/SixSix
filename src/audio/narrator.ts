/** 系统自带的中文语音；没有语音引擎时静默，流程靠引擎里的超时兜底 */
export class Narrator {
  private voice: SpeechSynthesisVoice | null = null
  private current: SpeechSynthesisUtterance | null = null
  private token = 0
  private enabled = true
  private readonly supported: boolean

  constructor() {
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window
    if (!this.supported) return
    this.voice = this.pickVoice()
    // 有些浏览器要等一会儿才拿得到声音列表
    speechSynthesis.addEventListener?.('voiceschanged', () => {
      this.voice = this.pickVoice()
    })
  }

  get available(): boolean {
    return this.supported
  }

  private pickVoice(): SpeechSynthesisVoice | null {
    const voices = speechSynthesis.getVoices()
    const zh = voices.filter((v) => v.lang.toLowerCase().startsWith('zh'))
    // 优先挑适合给小朋友读的女声
    const preferred = [/tingting|meijia|sin-ji|google/i, /xiaoxiao|xiaoyi|huihui|yaoyao|female/i]
    for (const pattern of preferred) {
      const match = zh.find((v) => pattern.test(v.name))
      if (match) return match
    }
    return zh[0] ?? null
  }

  setEnabled(value: boolean): void {
    this.enabled = value
    if (!value) this.stop()
  }

  /** 读一句话；onEnd 只会在这句话正常读完或出错时触发，被新的一句话打断时不会 */
  say(text: string, onEnd?: () => void): boolean {
    if (!this.supported || !this.enabled) return false
    const token = ++this.token
    const previous = this.current
    // 上一句自然读完时 current 已清空，此时千万别再 cancel：
    // Chrome 在上一句 onend 里 cancel + speak 会把新的一句话直接吞掉。
    if (previous) {
      previous.onend = null
      previous.onerror = null
      this.current = null
      speechSynthesis.cancel()
    }
    const finish = (): void => {
      if (token !== this.token) return
      this.token++
      if (this.current === utterance) this.current = null
      onEnd?.()
    }
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'zh-CN'
    if (this.voice) utterance.voice = this.voice
    utterance.rate = 0.85
    utterance.pitch = 1.05
    utterance.onend = finish
    utterance.onerror = finish
    this.current = utterance
    const speak = (): void => {
      if (token !== this.token) return
      speechSynthesis.speak(utterance)
    }
    // 打断正在读的句子时，cancel 后留一拍再开口，避免新句子被浏览器吞掉
    if (previous) window.setTimeout(speak, 60)
    else speak()
    return true
  }

  stop(): void {
    if (!this.supported) return
    this.token++
    const current = this.current
    if (current) {
      current.onend = null
      current.onerror = null
      this.current = null
    }
    speechSynthesis.cancel()
  }
}
