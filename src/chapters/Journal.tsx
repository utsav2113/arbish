import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { PageProps } from '../App'
import Title from '../components/Title'
import { Bud, Jasmine, Sprig } from '../art/Botanical'
import { ngon, star } from '../art/geometry'
import { Rosette, StarLattice } from '../art/Ornament'
import { gsap, reducedMotion, rise, useMotion } from '../lib/motion'
import { useWide } from '../lib/useWide'

const gold = { fill: 'none', stroke: 'var(--gold)', strokeWidth: 1.3 }

const PAGES: { line: string; art: ReactNode }[] = [
  {
    line: "Kindness doesn't always need an announcement.",
    art: ( // one small flower opening quietly, away from the centre
      <g>
        <path d="M40 330H320" {...gold} />
        <path d="M120 330C124 306 130 296 150 296H214C234 296 240 306 244 330Z" fill="var(--rose)" />
        <Sprig curve={[[182, 298], [176, 230], [196, 170], [176, 96]]} leaves={9} size={56} color="var(--forest)" alt="var(--sage)" />
        <Jasmine x={176} y={92} s={1.5} rot={-8} />
        <Sprig curve={[[182, 298], [200, 250], [240, 230], [256, 190]]} leaves={5} size={40} color="var(--sage)" />
        <Bud x={256} y={190} rot={-66} />
      </g>
    ),
  },
  {
    line: 'Understanding can make difficult conversations feel lighter.',
    art: ( // two voices; the shared part becomes a star
      <g>
        <path d="M148 96a88 88 0 1 1-50 160l-38 22 12-42a88 88 0 0 1 76-140z" fill="var(--sage)" opacity=".85" />
        <path d="M218 96a88 88 0 1 0 50 160l38 22-12-42a88 88 0 0 0-76-140z" fill="var(--rose)" opacity=".8" />
        <g transform="translate(183 184)"><path d={star(8, 3, 46)} fill="var(--cream)" stroke="var(--gold)" /><path d={star(8, 3, 24, Math.PI / 8)} {...gold} /></g>
        <Sprig curve={[[60, 330], [130, 312], [230, 348], [310, 322]]} leaves={11} size={30} color="var(--olive)" alt="var(--sage)" />
      </g>
    ),
  },
  {
    line: 'Maturity is often reflected in the way we treat people.',
    art: ( // rings of a grown tree, crossed with geometry
      <g transform="translate(182 190)">
        {[128, 108, 92, 74, 60, 42, 26].map((r, i) => <path key={r} d={ngon(40, r).replace(/L/g, ' ')} fill={i % 2 ? 'var(--ivory)' : 'var(--olive)'} opacity={i % 2 ? 1 : 0.55} stroke="var(--taupe)" />)}
        <Rosette r={60} weight={0.9} />
        <Jasmine s={0.85} />
        <Sprig curve={[[-128, 40], [-150, 90], [-110, 140], [-60, 150]]} leaves={9} size={36} color="var(--forest)" alt="var(--sage)" />
        <Sprig curve={[[128, -40], [150, -90], [110, -140], [60, -150]]} leaves={9} size={36} color="var(--forest)" alt="var(--sage)" />
      </g>
    ),
  },
  {
    line: 'Sometimes a simple conversation can leave a good impression.',
    art: ( // two cups, still warm
      <g>
        <path d="M30 304H334" {...gold} />
        {[[52, 'var(--forest)', 'var(--gold)'], [196, 'var(--rose)', 'var(--forest)']].map(([x, c, d], i) => (
          <g key={i} transform={`translate(${x} ${200 + i * 6})`}>
            <path d="M88 18C120 10 122 56 82 58" fill="none" stroke={c as string} strokeWidth="8" />
            <path d="M0 0H96C96 50 80 82 48 82S0 50 0 0Z" fill={c as string} /><ellipse cx="48" cy="0" rx="48" ry="9" fill="var(--taupe)" /><ellipse cx="48" cy="1" rx="41" ry="6" fill="#8f6f50" />
            <path d="M8 30C30 40 66 40 88 30" fill="none" stroke={d as string} strokeWidth="1.4" /><path d={star(8, 3, 9)} transform="translate(48 54)" fill="none" stroke={d as string} />
            <ellipse cx="48" cy="92" rx="66" ry="9" fill={c as string} opacity=".75" />
            <path className="steam" d="M36 -20C22 -44 50 -58 36 -88M60 -20C46 -46 74 -62 60 -96" fill="none" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
        <Sprig curve={[[90, 336], [150, 322], [220, 350], [290, 330]]} leaves={9} size={28} color="var(--sage)" alt="var(--olive)" />
      </g>
    ),
  },
  {
    line: 'Good people make ordinary connections meaningful.',
    art: ( // a plain thread that flowers wherever it meets someone
      <g>
        <path d="M20 330C120 330 60 210 150 220S300 270 270 170S130 130 180 60" {...gold} strokeWidth="2" />
        <Sprig curve={[[150, 220], [120, 180], [80, 170], [50, 130]]} leaves={7} size={38} color="var(--sage)" alt="var(--forest)" />
        <Sprig curve={[[270, 170], [300, 130], [310, 100], [330, 70]]} leaves={7} size={38} color="var(--forest)" alt="var(--sage)" />
        <Sprig curve={[[74, 296], [120, 300], [160, 320], [210, 310]]} leaves={7} size={34} color="var(--olive)" alt="var(--sage)" />
        <Jasmine x={150} y={220} s={1.25} /><Jasmine x={272} y={172} s={1.4} rot={20} /><Jasmine x={180} y={60} s={1.05} rot={40} /><Jasmine x={72} y={296} s={0.95} rot={10} />
      </g>
    ),
  },
]

const Plate = ({ i }: { i: number }) => <svg viewBox="0 0 364 380" aria-hidden="true">{PAGES[i].art}</svg>
const Line = ({ i }: { i: number }) => <><p>{PAGES[i].line}</p><b aria-hidden="true">{i + 1}</b></>

export default function Journal({ live }: PageProps) {
  const ref = useRef<HTMLElement>(null)
  const book = useRef<HTMLDivElement>(null)
  const wide = useWide()
  const [page, setPage] = useState(0)
  const [turn, setTurn] = useState<{ from: number; to: number } | null>(null)
  const start = useRef<[number, number] | null>(null)

  const go = (to: number) => {
    if (turn || to < 0 || to >= PAGES.length) return
    if (reducedMotion()) setPage(to)
    else setTurn({ from: page, to })
  }

  // Each turn is a flat leaf folding to its edge, then unfolding past it.
  useLayoutEffect(() => {
    if (!turn) return
    const fwd = turn.to > turn.from
    const [a, b] = book.current!.querySelectorAll('.leaf-turn')
    const tl = gsap.timeline({ onComplete: () => { setPage(turn.to); setTurn(null) } })
    if (wide) {
      tl.fromTo(a, { scaleX: 1, skewY: 0 }, { scaleX: 0, skewY: fwd ? -8 : 8, duration: 0.5, ease: 'power2.in' })
        .fromTo(b, { scaleX: 0, skewY: fwd ? 8 : -8 }, { scaleX: 1, skewY: 0, duration: 0.6, ease: 'power2.out' })
    } else if (fwd) tl.fromTo(a, { scaleX: 1, skewY: 0 }, { scaleX: 0, skewY: -7, duration: 0.7, ease: 'power2.inOut' })
    else tl.fromTo(a, { scaleX: 0, skewY: -7 }, { scaleX: 1, skewY: 0, duration: 0.7, ease: 'power2.inOut' })
    return () => { tl.kill() }
  }, [turn, wide])

  useMotion(ref, (q) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: q('.title')[0], start: 'top 78%' } })
    tl.from(q('.chapter-no'), { opacity: 0 }, 0)
    rise(tl, q('.title .rise > span'), 0, 0.08)
    gsap.from(q('.journal-book'), { y: 70, rotation: -1.6, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: q('.journal-book')[0], start: 'top 84%' } })
  })

  const from = turn?.from ?? page
  const to = turn?.to ?? page
  const fwd = to >= from
  const single = (i: number) => <><Plate i={i} /><Line i={i} /></>
  return (
    <section ref={ref} className={`sheet journal ${live ? 'live' : ''}`} aria-labelledby="journal-title">
      <div className="journal-lattice"><StarLattice tile={170} color="var(--cream)" opacity={0.45} /></div>
      <Title n={4} />
      <div className="journal-stage" role="group" aria-roledescription="journal" aria-label={`Page ${to + 1} of ${PAGES.length}`}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(page + 1); if (e.key === 'ArrowLeft') go(page - 1) }}
        onPointerDown={(e) => { start.current = [e.clientX, e.clientY] }}
        onPointerUp={(e) => {
          if (!start.current) return
          const dx = e.clientX - start.current[0]
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - start.current[1])) go(page + (dx < 0 ? 1 : -1))
          start.current = null
        }}>
        <div className={`journal-book ${wide ? 'spread' : 'single'}`} ref={book}>
          {wide ? (
            <>
              <div className="jp l"><Plate i={fwd ? from : to} /></div>
              <div className="jp r"><Line i={fwd ? to : from} /></div>
              {turn && <div className={`jp leaf-turn ${fwd ? 'r' : 'l'}`} aria-hidden="true">{fwd ? <Line i={from} /> : <Plate i={from} />}</div>}
              {turn && <div className={`jp leaf-turn ${fwd ? 'l' : 'r'}`} aria-hidden="true" style={{ transform: 'scaleX(0)' }}>{fwd ? <Plate i={to} /> : <Line i={to} />}</div>}
            </>
          ) : (
            <>
              <div className="jp r">{single(fwd ? to : from)}</div>
              {turn && <div className="jp r leaf-turn" aria-hidden="true">{single(fwd ? from : to)}</div>}
            </>
          )}
          <span className="ribbon" aria-hidden="true" />
        </div>
        <div className="journal-nav">
          <button onClick={() => go(page - 1)} disabled={to === 0} aria-label="Previous journal page"><svg viewBox="0 0 44 20" aria-hidden="true"><path d="M42 10H3M10 3C9 7 6 9.500 3 10C6 10.500 9 13 10 17" /></svg></button>
          <span aria-live="polite"><span className="sr">{PAGES[to].line} </span>{to + 1} of {PAGES.length}</span>
          <button onClick={() => go(page + 1)} disabled={to === PAGES.length - 1} aria-label="Next journal page"><svg viewBox="0 0 44 20" aria-hidden="true"><path d="M2 10H41M34 3C35 7 38 9.500 41 10C38 10.500 35 13 34 17" /></svg></button>
        </div>
      </div>
    </section>
  )
}
