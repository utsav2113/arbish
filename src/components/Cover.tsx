import { useLayoutEffect, useRef, useState } from 'react'
import { draw, gsap, grow, reducedMotion } from '../lib/motion'
import { Rosette, StarLattice, Urdu } from '../art/Ornament'
import { CornerSpray, Jasmine, Sprig } from '../art/Botanical'
import Dust from './Dust'

const Corner = ({ t }: { t: string }) => (
  <g transform={t} fill="none" stroke="var(--gold)" strokeWidth="1.3">
    <path d="M22 96V22H96" /><path d="M30 78C30 50 50 30 78 30" /><path d="M22 22L52 52M34 34C46 30 58 34 62 44C54 44 48 48 44 62C34 58 30 46 34 34Z" />
    <path d="M62 44C72 40 84 42 92 34M44 62C40 72 42 84 34 92" /><circle cx="66" cy="66" r="2.4" fill="var(--gold)" />
    <circle cx="96" cy="33" r="2" fill="var(--gold)" /><circle cx="33" cy="96" r="2" fill="var(--gold)" />
  </g>
)

/**
 * The closed book. A single timeline opens it; when the reader finishes, the
 * same timeline is played backwards to close it again.
 */
export default function Cover({ closing, onOpened }: { closing: boolean; onOpened: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const open = useRef<gsap.core.Timeline | null>(null)
  const [busy, setBusy] = useState(closing && !reducedMotion())

  useLayoutEffect(() => {
    const ctx = gsap.context((self) => {
      if (reducedMotion()) return
      const q = self.selector!
      const book = q('.book')[0] as HTMLElement
      const w = book.offsetWidth, h = book.offsetHeight
      const wide = innerWidth > 760
      const fill = Math.max((innerWidth * 1.4) / w, (innerHeight * 1.4) / h)

      const tl = gsap.timeline({ paused: true, onComplete: onOpened, onReverseComplete: () => setBusy(false) })
      tl.to(q('.cover-words, .cover-foot'), { autoAlpha: 0, duration: 0.5 }, 0)
        .to(book, { x: wide ? w * 0.5 : w * 0.12, scale: wide ? 1 : 0.94, duration: 1.7, ease: 'power2.inOut' }, 0.1)
        .to(q('.board-shade'), { opacity: 0.55, duration: 0.8, ease: 'power2.in' }, 0.25)
        .to(q('.board'), { scaleX: 0, skewY: -7, duration: 0.8, ease: 'power2.in' }, 0.25)
        .fromTo(q('.endpaper'), { scaleX: 0, skewY: 7 }, { scaleX: 1, skewY: 0, duration: 0.85, ease: 'power2.out' }, 1.05)
      ;(q('.fly') as HTMLElement[]).forEach((leaf, i) => {
        const [front, back] = leaf.children
        const at = 1.15 + i * 0.26
        tl.to(front, { scaleX: 0, skewY: -9, duration: 0.42, ease: 'power1.in' }, at)
          .fromTo(back, { scaleX: 0, skewY: 9 }, { scaleX: 1, skewY: 0, duration: 0.46, ease: 'power1.out' }, at + 0.42)
      })
      tl.to(q('.first-page > *'), { opacity: 0, duration: 0.5 }, 2.5)
        .to(book, { x: 0, scale: fill, duration: 1.35, ease: 'power2.inOut' }, 2.4)
        .to(q('.cover-art'), { opacity: 0, duration: 0.8 }, 2.5)
        .to(root.current, { opacity: 0, duration: 0.45, ease: 'none' }, 3.6)
      open.current = tl

      if (closing) {
        tl.progress(1, true)
        gsap.set(root.current, { opacity: 0 })
        tl.timeScale(1.25).reverse()
        return
      }
      const intro = gsap.timeline()
      intro.from(q('.cover-before > span'), { yPercent: 115, duration: 1.2, ease: 'power3.out' }, 0.2)
        .from(book, { y: 40, opacity: 0, duration: 1.3, ease: 'power3.out' }, 0.5)
      draw(intro, q('.cover-art .stem'), 0.7, 1.8, { amount: 0.8 })
      grow(intro, q('.cover-art .leaf, .cover-art .petal'), 1.2, 1.2)
      intro.from(q('.board-title > *'), { opacity: 0, y: 14, duration: 1, stagger: 0.18 }, 1.5)
        .from(q('.cover-foot > *'), { opacity: 0, y: 12, duration: 0.9, stagger: 0.15 }, 2)
    }, root)
    return () => ctx.revert()
  }, [closing, onOpened])

  useLayoutEffect(() => { if (!busy) (closing ? button : root).current?.focus({ preventScroll: true }) }, [busy, closing])

  const turn = () => {
    if (reducedMotion()) return onOpened()
    setBusy(true)
    open.current!.timeScale(1).play()
  }

  return (
    <div className="cover" ref={root} tabIndex={-1} role="dialog" aria-modal="true" aria-label={closing ? 'The book is closed' : 'A little book for Maryam'}>
      <div className="cover-art">
        <svg className="cover-rosette" viewBox="-115 -115 230 230" aria-hidden="true"><Rosette weight={0.5} /></svg>
        <svg className="cover-branch left" viewBox="0 0 420 700" aria-hidden="true">
          <Sprig curve={[[420, 660], [250, 610], [130, 420], [150, 60]]} leaves={17} size={86} color="var(--sage)" alt="var(--olive)" weight={2} />
          <Sprig curve={[[300, 600], [170, 590], [90, 540], [30, 400]]} leaves={11} size={64} color="var(--olive)" alt="var(--sage)" />
          <Jasmine x={222} y={455} s={1.5} rot={14} /><Jasmine x={174} y={322} s={1.1} rot={50} /><Jasmine x={110} y={520} s={1.2} />
        </svg>
        <svg className="cover-branch right" viewBox="0 0 420 700" aria-hidden="true">
          <Sprig curve={[[0, 640], [160, 600], [310, 470], [270, 130]]} leaves={15} size={82} color="var(--sage)" alt="var(--olive)" weight={2} />
          <Sprig curve={[[90, 610], [220, 620], [320, 600], [390, 470]]} leaves={10} size={62} color="var(--olive)" alt="var(--sage)" />
          <Jasmine x={214} y={492} s={1.45} rot={-10} /><Jasmine x={283} y={345} s={1} rot={30} /><Jasmine x={300} y={600} s={1.1} rot={8} />
        </svg>
      </div>
      <Dust live />
      <p className="cover-before cover-words"><span>{closing ? 'Until the next page' : 'Before this year turns its last page...'}</span></p>
      <div className="book" aria-hidden={busy}>
        <div className="book-shadow" />
        <div className="book-back" />
        <div className="book-pages" />
        <div className="first-page">
          <Urdu word="maryam" />
          <p>Some people leave a little goodness behind</p>
        </div>
        {[0, 1, 2].map((i) => <div className="fly" key={i} style={{ zIndex: 5 - i }}><i /><i /></div>)}
        <div className="endpaper"><StarLattice tile={64} opacity={0.75} /></div>
        <div className="board">
          <svg viewBox="0 0 440 620" aria-hidden="true">
            <g fill="none" stroke="var(--gold)"><rect x="14" y="14" width="412" height="592" strokeWidth="1" /><rect x="20" y="20" width="400" height="580" strokeWidth=".5" /></g>
            <Corner t="" /><Corner t="translate(440 0) scale(-1 1)" /><Corner t="translate(0 620) scale(1 -1)" /><Corner t="translate(440 620) scale(-1 -1)" />
            <g transform="translate(220 172)"><Rosette r={62} weight={0.9} /><Jasmine s={1.05} fill="var(--ivory)" line="var(--forest)" /></g>
            <g transform="translate(168 588) scale(.42)"><CornerSpray dark /></g>
          </svg>
          <div className="board-title">
            <p className="board-name">Maryam</p>
            <p className="board-sub">Some people leave a little goodness behind</p>
          </div>
          <div className="board-shade" />
        </div>
      </div>
      <div className="cover-foot">
        <p>{closing ? 'Thank you for reading.' : 'A little something made with appreciation.'}</p>
        <button ref={button} className="button" onClick={turn} disabled={busy}>{closing ? 'Open the book again' : 'Turn the first page'}</button>
      </div>
    </div>
  )
}
