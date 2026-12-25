import { describe, expect, it } from 'vitest'
import { appleContent } from './content'

describe('apple lesson practice prompt', () => {
  it('明确要求选择苹果的苹字，并避免使用果作为干扰项', () => {
    expect(appleContent.practice.line).toContain('苹果的“苹”字')
    expect(appleContent.practice.speech).toContain('苹果的“苹”字')
    expect(appleContent.practice.distractors).not.toContain('果')
  })
})
