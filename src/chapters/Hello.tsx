import { useRef } from 'react'
import type { PageProps } from '../App'
import Title from '../components/Title'
import { Bud, Jasmine, Sprig } from '../art/Botanical'
import { star } from '../art/geometry'
import { urdu } from '../art/urdu'
import { draw, grow, gsap, rise, useMotion } from '../lib/motion'
import { useWide } from '../lib/useWide'

type Glyph = [string, number, number, number, number] // glyph, x, y, size, rotation
const WIDE: Glyph[] = [
  ['a', 112, 250, 64, -12], ['alef', 214, 128, 58, 8], ['g', 84, 400, 74, 10], ['be', 176, 590, 40, -6], ['&', 616, 92, 78, 8],
  ['che', 708, 176, 54, 6], ['w', 742, 420, 56, -8], ['shin', 650, 600, 60, 4], ['e', 262, 700, 50, 14], ['ye', 566, 716, 34, -4], ['R', 330, 74, 48, -6],
]
const TALL: Glyph[] = [
  ['a', 60, 130, 48, -12], ['alef', 110, 60, 40, 8], ['g', 38, 330, 54, 10], ['&', 376, 80, 56, 8], ['che', 404, 236, 40, 6], ['w', 410, 420, 42, -8],
  ['shin', 384, 560, 44, 4], ['e', 62, 520, 40, 14],
]

const Letter = ({ g: [c, x, y, s, r], i }: { g: Glyph; i: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <g className="letter"><g className="bob" style={{ animationDelay: `${-i * 1.3}s` }}>
      {c in urdu
        ? <svg x={-s / 2} y={-s / 2} width={s * 1.3} height={s} viewBox={urdu[c as keyof typeof urdu].box} overflow="visible"><path d={urdu[c as keyof typeof urdu].d} fill="var(--forest)" /></svg>
        : <text fontSize={s} textAnchor="middle" dy=".3em" fill={i % 2 ? 'var(--cream)' : 'var(--forest)'} fontFamily={i % 3 ? 'Cormorant Garamond' : 'Playfair Display'} fontStyle={i % 3 ? 'normal' : 'italic'}>{c}</text>}
    </g></g>
  </g>
)

/** An invented word-practice screen; deliberately not any real app's design. */
function Phone() {
  return (
    <g>
      <rect x="10" y="16" width="268" height="520" rx="38" fill="var(--forest)" opacity=".22" />
      <rect width="268" height="520" rx="38" fill="var(--forest)" />
      <rect x="3" y="3" width="262" height="514" rx="35.500" fill="none" stroke="var(--gold)" strokeWidth="1" opacity=".7" />
      <rect x="12" y="12" width="244" height="496" rx="27" fill="var(--cream)" />
      <rect x="106" y="24" width="56" height="7" rx="3.500" fill="var(--forest)" opacity=".85" />
      <text x="34" y="70" fontFamily="Instrument Serif" fontSize="25" fill="var(--charcoal)">Two languages,</text>
      <text x="34" y="96" fontFamily="Instrument Serif" fontStyle="italic" fontSize="25" fill="var(--forest)">one hello</text>
      <path d="M34 114H234" stroke="var(--gold)" strokeWidth=".8" />
      <path d={star(8, 3, 9)} transform="translate(226 82)" fill="none" stroke="var(--gold)" />
      <g className="bubble">
        <path d="M34 138h128a14 14 0 0 1 14 14v36a14 14 0 0 1-14 14H56l-18 13 4-14a14 14 0 0 1-8-13z" fill="var(--ivory)" stroke="var(--olive)" />
        <text x="54" y="181" fontFamily="Playfair Display" fontStyle="italic" fontSize="32" fill="var(--forest)">Hello</text>
      </g>
      <g className="bubble">
        <path d="M234 246H120a14 14 0 0 0-14 14v28a14 14 0 0 0 14 14h94l18 13-4-14a14 14 0 0 0 6-12z" fill="var(--forest)" />
        <circle className="dot" cx="148" cy="274" r="4.500" fill="var(--ivory)" /><circle className="dot" cx="168" cy="274" r="4.500" fill="var(--ivory)" /><circle className="dot" cx="188" cy="274" r="4.500" fill="var(--ivory)" />
      </g>
      <g transform="translate(34 346)">
        {['A', 'B', 'C'].map((c, i) => (
          <g key={c} transform={`translate(${i * 69} 0)`}>
            <rect width="62" height="70" rx="7" fill="none" stroke="var(--olive)" />
            <text x="31" y="47" textAnchor="middle" fontFamily="Cormorant Garamond" fontSize="38" fill="var(--forest)">{c}</text>
          </g>
        ))}
      </g>
      <g transform="translate(134 490)">
        <Sprig curve={[[0, 0], [-30, -10], [-60, -10], [-92, -36]]} leaves={7} size={24} />
        <Sprig curve={[[0, 0], [30, -10], [60, -10], [92, -36]]} leaves={7} size={24} color="var(--olive)" />
        <Jasmine y={-8} s={0.7} />
      </g>
    </g>
  )
}

export default function Hello({ live }: PageProps) {
  const ref = useRef<HTMLElement>(null)
  const wide = useWide()

  useMotion(ref, (q) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: q('.title')[0], start: 'top 78%' } })
    tl.from(q('.chapter-no'), { opacity: 0 }, 0)
    rise(tl, q('.title .rise > span'), 0, 0.08)

    const art = gsap.timeline({ scrollTrigger: { trigger: q('.hello-art')[0], start: 'top 62%' } })
    art.from(q('.phone'), { y: 70, opacity: 0, duration: 1.4, ease: 'power3.out' }, 0)
    draw(art, q('.hello-art .stem'), 0.3, 1.5, { amount: 0.7 })
    grow(art, q('.hello-art .leaf, .hello-art .petal'), 0.7, 1)
    art.from(q('.letter'), { opacity: 0, x: () => gsap.utils.random(-50, 50), y: () => gsap.utils.random(60, 150), rotation: () => gsap.utils.random(-40, 40), duration: 2, ease: 'power3.out', stagger: 0.09 }, 0.4)
      .from(q('.bubble'), { scale: 0.7, opacity: 0, transformOrigin: 'left bottom', duration: 0.8, ease: 'power3.out', stagger: 0.55 }, 1)
    draw(art, q('.thread'), 1.2, 2.2)
    art.from(q('.thread-end'), { scale: 0, svgOrigin: '0 0', stagger: 1.6, duration: 0.9 }, 1.2)
      .from(q('.thread-word'), { opacity: 0, y: 12, stagger: 1.4, duration: 1.1 }, 1.5)
    q('.hello-line').forEach((l) => gsap.from(l, { opacity: 0, y: 26, duration: 1.2, scrollTrigger: { trigger: l, start: 'top 86%' } }))
  })

  const end = (x: number, y: number) => (
    <g transform={`translate(${x} ${y})`}><g className="thread-end"><circle className="glow" r="26" fill="var(--gold)" opacity=".25" /><Jasmine s={0.8} line="var(--forest)" /></g></g>
  )
  return (
    <section ref={ref} className={`sheet hello ${live ? 'live' : ''}`} aria-labelledby="hello-title">
      <div className="hello-text">
        <Title n={1} />
        <p className="hello-line big">Sometimes, the most unexpected connections begin with something as simple as a hello.</p>
        <p className="hello-line">That's how our paths crossed on HelloTalk.</p>
        <p className="hello-line hand">And I'm genuinely glad they did.</p>
      </div>
      <div className="hello-art">
        {wide ? (
          <svg viewBox="0 0 820 800" role="img" aria-label="A phone showing the word hello, with English and Urdu letters floating around it, joined by a golden thread between two jasmine flowers">
            <Sprig curve={[[820, 800], [740, 700], [760, 560], [800, 470]]} leaves={13} size={62} color="var(--forest)" alt="#7f9280" />
            <Sprig curve={[[820, 800], [700, 780], [620, 760], [520, 770]]} leaves={11} size={56} color="#7f9280" alt="var(--forest)" />
            <Jasmine x={770} y={742} s={1.5} line="var(--forest)" /><Bud x={520} y={770} rot={176} line="var(--forest)" />
            <g transform="translate(270 116) rotate(5 134 260)"><g className="phone"><Phone /></g></g>
            <path className="thread" pathLength={1} d="M-70 560C80 640 180 430 300 420S520 560 620 480S700 340 770 344" fill="none" stroke="var(--cream)" strokeWidth="5" opacity=".5" />
            <path className="thread" pathLength={1} d="M-70 560C80 640 180 430 300 420S520 560 620 480S700 340 770 344" fill="none" stroke="var(--gold)" strokeWidth="1.8" />
            {end(-70, 560)}{end(770, 344)}
            {WIDE.map((g, i) => <Letter key={i} g={g} i={i} />)}
            <text className="thread-word hand-svg" x="-40" y="520" fontSize="44" fill="var(--forest)">Hello</text>
            <text className="thread-word hand-svg" x="804" fontSize="42" textAnchor="end" fill="var(--forest)"><tspan x="770" y="252">A little</tspan><tspan x="804" y="298">friendship</tspan></text>
          </svg>
        ) : (
          <svg viewBox="0 0 450 700" role="img" aria-label="A phone showing the word hello, with English and Urdu letters floating around it, joined by a golden thread between two jasmine flowers">
            <Sprig curve={[[450, 700], [410, 640], [400, 560], [430, 490]]} leaves={9} size={44} color="var(--forest)" alt="#7f9280" />
            <g transform="translate(96 84) rotate(4 134 260)"><g className="phone"><Phone /></g></g>
            <path className="thread" pathLength={1} d="M40 640C130 690 60 440 170 420S330 520 380 440S360 340 410 330" fill="none" stroke="var(--gold)" strokeWidth="1.8" />
            {end(40, 640)}{end(410, 330)}
            {TALL.map((g, i) => <Letter key={i} g={g} i={i} />)}
            <text className="thread-word hand-svg" x="72" y="668" fontSize="38" fill="var(--forest)">Hello</text>
            <text className="thread-word hand-svg" x="438" y="36" fontSize="34" textAnchor="end" fill="var(--forest)">A little friendship</text>
          </svg>
        )}
      </div>
    </section>
  )
}
