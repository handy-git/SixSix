/** 一条预生成语音；texts 里的任意运行时文案都会命中这段音频 */
export interface VoiceClip {
  id: string
  src: string
  texts: readonly string[]
}
