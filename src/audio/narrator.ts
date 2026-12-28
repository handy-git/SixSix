import { findVoiceClip } from './voice'

/** 优先播放按话术预生成的音频；缺少音频时降级到系统自带中文语音 */
export class Narrator {
  private voice: SpeechSynthesisVoice | null = null
  private audio: HTMLAudioElement | null = null
  private current: SpeechSynthesisUtterance | null = null
  private token = 0
  private enabled = true
  private readonly supported: boolean
  private readonly useVoiceClips: boolean

  constructor() {
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window
    // 单测里不真正播放音频，继续断言 speechSynthesis 调用
    this.useVoiceClips = import.meta.env.MODE !== 'test'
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
    // 预生成音频缺失时，优先挑适合给小朋友读的女声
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
    if (!this.enabled) return false

    const clip = this.useVoiceClips ? findVoiceClip(text) : null
    if (!clip && !this.supported) return false

    const token = ++this.token
    const hadSystemSpeech = this.current !== null
    this.stopAudio()
    if (this.current) {
      this.current.onend = null
      this.current.onerror = null
      this.current = null
      speechSynthesis.cancel()
    }

    const finish = (): void => {
      if (token !== this.token) return
      this.token++
      onEnd?.()
    }

    if (clip) {
      this.playClip(clip, token, finish, text)
      return true
    }

    this.speakSystem(text, token, finish, hadSystemSpeech ? 60 : 0)
    return true
  }

  stop(): void {
    this.token++
    this.stopAudio()
    if (!this.supported) return
    const current = this.current
    if (current) {
      current.onend = null
      current.onerror = null
      this.current = null
    }
    speechSynthesis.cancel()
  }

  private stopAudio(): void {
    const audio = this.audio
    if (!audio) return
    audio.onended = null
    audio.onerror = null
    audio.pause()
    audio.currentTime = 0
    if (this.audio === audio) this.audio = null
  }

  private playClip(src: string, token: number, finish: () => void, text: string): void {
    const audio = new Audio(src)
    this.audio = audio
    let fallbackStarted = false

    const fallbackToSystem = (): void => {
      if (token !== this.token || fallbackStarted) return
      fallbackStarted = true
      if (this.audio === audio) this.audio = null
      this.speakSystem(text, token, finish, 0)
    }

    audio.onended = () => {
      if (token !== this.token || fallbackStarted) return
      if (this.audio === audio) this.audio = null
      finish()
    }
    audio.onerror = fallbackToSystem

    const playPromise = audio.play()
    if (playPromise) playPromise.catch(fallbackToSystem)
  }

  private speakSystem(text: string, token: number, finish: () => void, delayMs: number): void {
    if (!this.supported) {
      window.setTimeout(finish, 0)
      return
    }

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'zh-CN'
    if (this.voice) utterance.voice = this.voice
    utterance.rate = 0.85
    utterance.pitch = 1.05
    utterance.onend = () => {
      if (this.current === utterance) this.current = null
      finish()
    }
    utterance.onerror = () => {
      if (this.current === utterance) this.current = null
      finish()
    }
    this.current = utterance

    const start = (): void => {
      if (token === this.token) speechSynthesis.speak(utterance)
    }
    if (delayMs > 0) window.setTimeout(start, delayMs)
    else start()
  }
}
