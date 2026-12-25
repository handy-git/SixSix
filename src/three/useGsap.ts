import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'

/** 在 effect 里建一段 GSAP 动画，卸载时自动还原 */
export function useGsap(build: (ctx: gsap.Context) => void, deps: readonly unknown[]): void {
  useLayoutEffect(() => {
    const ctx = gsap.context(build)
    return () => {
      ctx.revert()
    }
    // deps 由调用方决定
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps as unknown[])
}
