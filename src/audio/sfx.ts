import type { SfxName } from '@/engine/types'

interface ToneOptions {
  type?: OscillatorType
  gain?: number
  /** 滑到的频率 */
  sweep?: number
}

/**
 * 用 Web Audio 现场合成的几种提示音，不需要任何音频文件。
 * 手机浏览器要求先有一次用户触摸才允许出声，见 unlock()。
 */
export class Sfx {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private enabled = true

  setEnabled(value: boolean): void {
    this.enabled = value
  }

  unlock(): void {
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return
      this.ctx = new Ctor()
      this.master = this.ctx.createGain()
      this.master.gain.value = 0.6
      this.master.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
  }

  play(name: SfxName): void {
    if (!this.enabled) return
    const ctx = this.ctx
    if (!ctx || !this.master || ctx.state !== 'running') return
    const t = ctx.currentTime
    switch (name) {
      case 'tap':
        this.tone(880, t, 0.06, { type: 'triangle', gain: 0.12 })
        break
      case 'pop':
        this.tone(420, t, 0.13, { sweep: 840, gain: 0.3 })
        break
      case 'strokeDone':
        this.tone(1046, t, 0.2, { gain: 0.26 })
        this.tone(1568, t + 0.03, 0.24, { gain: 0.14 })
        break
      case 'correct':
        this.tone(1046, t, 0.16, { gain: 0.26 })
        this.tone(1318, t + 0.09, 0.16, { gain: 0.26 })
        this.tone(1568, t + 0.18, 0.26, { gain: 0.28 })
        break
      case 'wrong':
        this.tone(311, t, 0.14, { type: 'triangle', gain: 0.2 })
        this.tone(233, t + 0.14, 0.2, { type: 'triangle', gain: 0.2 })
        break
      case 'fanfare':
        ;[523, 659, 784, 1046].forEach((freq, i) => this.tone(freq, t + i * 0.11, 0.24, { gain: 0.24 }))
        this.tone(1568, t + 0.5, 0.3, { gain: 0.1 })
        this.tone(2093, t + 0.62, 0.34, { gain: 0.08 })
        break
      case 'drip':
        // 水滴落进水面的“滴答”：一声短促上扬的水泡音 + 一点轻轻的回响
        this.tone(640, t, 0.14, { sweep: 1480, gain: 0.22 })
        this.tone(980, t + 0.14, 0.18, { sweep: 1720, gain: 0.09 })
        break
    }
  }

  private tone(freq: number, at: number, duration: number, options: ToneOptions = {}): void {
    const ctx = this.ctx
    const master = this.master
    if (!ctx || !master) return
    const osc = ctx.createOscillator()
    const env = ctx.createGain()
    const peak = options.gain ?? 0.3
    osc.type = options.type ?? 'sine'
    osc.frequency.setValueAtTime(freq, at)
    if (options.sweep) osc.frequency.exponentialRampToValueAtTime(options.sweep, at + duration)
    env.gain.setValueAtTime(0.0001, at)
    env.gain.exponentialRampToValueAtTime(peak, at + 0.008)
    env.gain.exponentialRampToValueAtTime(0.0001, at + duration)
    osc.connect(env)
    env.connect(master)
    osc.start(at)
    osc.stop(at + duration + 0.03)
  }
}
