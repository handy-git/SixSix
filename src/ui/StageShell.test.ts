import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { StageShell } from './StageShell'

describe('StageShell', () => {
  it('保留页面类名，并把 HUD、弹窗放在场景重挂载之外', () => {
    const html = renderToStaticMarkup(
      createElement(
        StageShell,
        {
          scene: 'play',
          className: 'ss-lesson ss-lesson--play',
          backdrop: createElement('div', { className: 'test-backdrop' }),
          children: createElement('div', { className: 'test-scene' }),
          hud: createElement('button', { className: 'test-hud' }),
          overlay: createElement('div', { className: 'test-overlay' }),
        },
      ),
    )

    expect(html).toContain('class="ss-screen ss-lesson ss-lesson--play"')
    expect(html).toContain('data-scene="play"')
    expect(html.indexOf('test-backdrop')).toBeLessThan(html.indexOf('test-scene'))
    expect(html.indexOf('test-scene')).toBeLessThan(html.indexOf('test-hud'))
    expect(html.indexOf('test-hud')).toBeLessThan(html.indexOf('test-overlay'))
  })
})
