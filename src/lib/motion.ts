import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })
gsap.defaults({ ease: 'power2.out', duration: 1 })

export { gsap, ScrollTrigger }

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

type Query = (selector: string) => Element[]

/**
 * Runs a chapter's timelines only when motion is welcome. Every hidden "from"
 * state is set here rather than in CSS, so with reduced motion (or if a
 * timeline never runs) the page is simply complete and readable.
 */
export function useMotion(ref: RefObject<HTMLElement | null>, build: (q: Query, root: HTMLElement) => void) {
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      build((s) => gsap.utils.toArray<Element>(root.querySelectorAll(s)), root)
    })
    return () => mm.revert()
    // Timelines are built once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/** Masked line reveal for `.rise > span` typography. */
export const rise = (tl: gsap.core.Timeline, els: Element[], at?: gsap.Position, stagger = 0.12) =>
  tl.from(els, { yPercent: 115, duration: 1.1, ease: 'power3.out', stagger }, at)

/** Draw paths that carry pathLength={1}. */
export const draw = (tl: gsap.core.Timeline, els: Element[], at?: gsap.Position, duration = 1.6, stagger: gsap.NumberValue | object = 0.08) =>
  tl.fromTo(
    els,
    { strokeDasharray: '1 1.1', strokeDashoffset: 1.05 },
    { strokeDashoffset: 0, duration, ease: 'power2.inOut', stagger: stagger as number, clearProps: 'strokeDasharray,strokeDashoffset' },
    at,
  )

/** Leaves and petals open from their own base (local 0,0). */
export const grow = (tl: gsap.core.Timeline, els: Element[], at?: gsap.Position, amount = 1) =>
  tl.from(els, { scale: 0, svgOrigin: '0 0', duration: 0.9, ease: 'power3.out', stagger: { amount } }, at)
