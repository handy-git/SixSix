import { describe, expect, it } from 'vitest'
import { findVoiceClip, voiceKey } from './index'

describe('voice registry', () => {
  it('忽略空格和句末标点，匹配同一句话的不同展示形式', () => {
    expect(voiceKey('请说 水。')).toBe(voiceKey('请说 水'))
    expect(findVoiceClip('请说 水。')).toBeTruthy()
    expect(findVoiceClip('请说 喝水')).toBeTruthy()
  })

  it('单字播放和拖字反馈共用同一段单字音频', () => {
    expect(findVoiceClip('水')).toBe(findVoiceClip('水。'))
    expect(findVoiceClip('苹')).toBe(findVoiceClip('苹。'))
  })

  it('字包语音互相独立，不串音', () => {
    expect(findVoiceClip('请说 苹果。')).not.toBe(findVoiceClip('请说 喝水。'))
    expect(findVoiceClip('太棒了！你已经认识了苹果的“苹”字，还会读苹果啦！')).toBeTruthy()
    expect(findVoiceClip('太棒了！你已经认识了水！')).toBeTruthy()
  })

  it('共用提示能被匹配', () => {
    expect(findVoiceClip('把字拖回原位。')).toBeTruthy()
    expect(findVoiceClip('都读对啦！')).toBeTruthy()
    expect(findVoiceClip('第三笔，竖')).toBeTruthy()
  })
})
