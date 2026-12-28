import { afterEach, describe, expect, it, vi } from 'vitest'
import type { LessonSession } from '@/engine'

const { say } = vi.hoisted(() => ({ say: vi.fn() }))

vi.mock('@/audio', () => ({
  narrator: { say, stop: vi.fn() },
  playEffects: (effects: Array<{ kind: string; text?: string }>, onSpeechEnd?: () => void) => {
    for (const effect of effects) {
      if (effect.kind === 'say' && effect.text) say(effect.text, onSpeechEnd)
    }
  },
}))
vi.mock('@/store/useAppStore', () => ({ useAppStore: {} }))

import { LessonDriver } from './LessonRuntime'

afterEach(() => {
  vi.unstubAllGlobals()
  say.mockReset()
})

describe('LessonDriver', () => {
  it('上一句自然读完触发 speechEnd 时，会播放引擎随后返回的旁白', () => {
    vi.stubGlobal('requestAnimationFrame', vi.fn(() => 1))
    vi.stubGlobal('cancelAnimationFrame', vi.fn())
    let speechEnd: (() => void) | undefined
    say.mockImplementation((text: string, onEnd?: () => void) => {
      if (text === '开场旁白') speechEnd = onEnd
    })
    const dispatch = vi.fn((action: { type: string }) =>
      action.type === 'speechEnd' ? [{ kind: 'say', text: '记住这句话：乌鸦喝水' }] : [],
    )
    const session = {
      start: () => [{ kind: 'say', text: '开场旁白' }],
      update: () => [],
      dispatch,
      dispose: vi.fn(),
    } as unknown as LessonSession

    const driver = new LessonDriver(session)
    driver.start()
    expect(say).toHaveBeenCalledWith('开场旁白', expect.any(Function))
    expect(speechEnd).toBeTypeOf('function')

    speechEnd?.()

    expect(dispatch).toHaveBeenCalledWith({ type: 'speechEnd' }, expect.any(Number))
    expect(say).toHaveBeenLastCalledWith('记住这句话：乌鸦喝水', expect.any(Function))
    driver.dispose()
  })
})