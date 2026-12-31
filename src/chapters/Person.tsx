import { useMemo, useRef } from 'react'
import type { PageProps } from '../App'
import Title from '../components/Title'
import { Jasmine, Sprig } from '../art/Botanical'
import { curvePath, pointOn, seeded, type Curve } from '../art/geometry'
import { StarLattice } from '../art/Ornament'
import { draw, grow, gsap, rise, useMotion } from '../lib/motion'
import { useWide } from '../lib/useWide'

type Bough = { word: string; curve: Curve; size: number; at: string }

// Words lie along the boughs. Curves always start at the trunk.
const WIDE: Bough[] = [
  { word: 'UNDERSTANDING', curve: [[592, 640], [440, 560], [290, 600], [84, 520]], size: 43, at: '49%' },
  { word: 'MATURITY', curve: [[608, 610], [740, 540], [900, 580], [1110, 480]], size: 48, at: '56%' },
  { word: 'KINDNESS', curve: [[596, 480], [480, 380], [350, 390], [180, 300]], size: 48, at: '46%' },
  { word: 'WARMTH', curve: [[606, 450], [720, 340], [840, 360], [1010, 250]], size: 48, at: '58%' },
  { word: 'GRACE', curve: [[600, 400], [540, 240], [610, 130], [790, 110]], size: 48, at: '74%' },
]
const TALL: Bough[] = [
  { word: 'GRACE', curve: [[62, 190], [100, 80], [200, 110], [330, 60]], size: 31, at: '62%' },
  { word: 'WARMTH', curve: [[58, 300], [130, 200], [230, 240], [370, 180]], size: 31, at: '58%' },
  { word: 'KINDNESS', curve: [[54, 420], [130, 330], [230, 365], [380, 300]], size: 31, at: '57%' },
  { word: 'MATURITY', curve: [[52, 540], [130, 455], [230, 490], [375, 425]], size: 31, at: '57%' },
  { word: 'UNDERSTANDING', curve: [[50, 650], [120, 580], [230, 615], [392, 555]], size: 28, at: '55%' },
]

function Branch({ b, i, k }: { b: Bough; i: number; k: number }) {
  const parts = useMemo(() => {
    const rnd = seeded(97 + i * 131)
    const left = b.curve[3][0] < b.curve[0][0]
    // Twigs only hang beneath, leaving the line above clear for the word.
    const twigs = [0.2, 0.34, 0.47, 0.6, 0.73, 0.86].map((t, j) => {
      const p = pointOn(b.curve, t)
      const len = (52 + rnd() * 34) * k
      const dir = left ? -1 : 1
      const a: Curve = [[p.x, p.y], [p.x + dir * len * 0.2, p.y + len * 0.3], [p.x + dir * len * 0.5, p.y + len * 0.4], [p.x + dir * len * (0.8 + rnd() * 0.3), p.y + len * (0.5 + rnd() * 0.35)]]
      return { a, flower: j % 2 === i % 2, s: 0.55 + rnd() * 0.35, r: rnd() * 70 }
    })
    const tip = pointOn(b.curve, 1)
    const d = left ? -1 : 1
    const fan = [[70, -34], [84, 8], [52, 46]].map(([x, y]): Curve => [[tip.x, tip.y], [tip.x + d * x * 0.3 * k, tip.y + y * 0.1 * k], [tip.x + d * x * 0.7 * k, tip.y + y * 0.5 * k], [tip.x + d * x * k, tip.y + y * k]])
    const [p, q, r, s] = b.curve
    return { twigs, fan, tip, text: curvePath(left ? [s, r, q, p] : b.curve) }
  }, [b, i, k])
  const id = `bough-${b.word}`
  return (
    <g className="bough">
      <path className="stem wood" pathLength={1} d={curvePath(b.curve)} fill="none" stroke="var(--taupe)" strokeWidth={5 * k} />
      {parts.twigs.map((t, j) => (
        <g key={j}>
          <Sprig curve={t.a} leaves={6} size={34 * k} weight={1.2} color="var(--sage)" alt="var(--olive)" stem="var(--taupe)" width={0.27} />
          {t.flower && <Jasmine x={t.a[3][0]} y={t.a[3][1]} s={t.s * k} rot={t.r} line="var(--sage)" />}
        </g>
      ))}
      <g className="sway">
        {parts.fan.map((c, j) => <Sprig key={j} curve={c} leaves={7} size={36 * k} weight={1.2} color={j % 2 ? 'var(--olive)' : 'var(--sage)'} alt="var(--sage)" stem="var(--taupe)" />)}
        <Jasmine x={parts.tip.x} y={parts.tip.y} s={0.95 * k} rot={i * 20} line="var(--sage)" />
      </g>
      <path id={id} d={parts.text} fill="none" />
      <text className="bough-word" fontSize={b.size} dy={-13 * k} fill="var(--ivory)"><textPath href={`#${id}`} startOffset={b.word.length && parts.text.startsWith(`M${b.curve[0]}`) ? b.at : `${100 - parseFloat(b.at)}%`} textAnchor="middle">{b.word}</textPath></text>
    </g>
  )
}

export default function Person({ live }: PageProps) {
  const ref = useRef<HTMLElement>(null)
  const wide = useWide()
  const boughs = wide ? WIDE : TALL

  useMotion(ref, (q) => {
    const head = gsap.timeline({ scrollTrigger: { trigger: q('.title')[0], start: 'top 78%' } })
    head.from(q('.chapter-no'), { opacity: 0 }, 0)
    rise(head, q('.title .rise > span'), 0, 0.08)
    head.from(q('.person-lead'), { opacity: 0, y: 24, duration: 1.2 }, 0.5)

    // The trunk rises, then each bough grows in turn and offers its word.
    const tree = gsap.timeline({ scrollTrigger: { trigger: q('.tree')[0], start: 'top 60%' } })
    draw(tree, q('.trunk'), 0, 1.5, 0.12)
    q('.bough').forEach((b, i) => {
      const at = 0.6 + i * 0.42
      const s = (sel: string) => [...b.querySelectorAll(sel)]
      draw(tree, s('.wood'), at, 1.3)
      draw(tree, s('.stem:not(.wood)'), at + 0.5, 0.9, { amount: 0.7 })
      grow(tree, s('.leaf, .petal'), at + 0.6, 0.9)
      tree.from(s('.bough-word'), { opacity: 0, letterSpacing: '0.21em', duration: 1.5, ease: 'power3.out' }, at + 0.7)
    })
    q('.person-note').forEach((l) => gsap.from(l, { opacity: 0, y: 24, duration: 1.2, scrollTrigger: { trigger: l, start: 'top 88%' } }))
  })

  return (
    <section ref={ref} className={`sheet person ${live ? 'live' : ''}`} aria-labelledby="person-title">
      <div className="person-lattice"><StarLattice tile={150} opacity={0.13} /></div>
      <div className="person-head">
        <Title n={2} />
        <p className="person-lead">Some people are memorable not because they try to stand out, but because of the way they treat others.</p>
      </div>
      <svg className="tree" viewBox={wide ? '0 0 1200 840' : '0 0 440 720'} role="img" aria-label="A flowering jasmine tree whose five branches carry the words understanding, maturity, kindness, warmth and grace">
        {wide ? (
          <g fill="none" stroke="var(--taupe)" strokeLinecap="round">
            <path className="trunk" pathLength={1} d="M586 840C600 740 580 640 594 540S596 440 600 396" strokeWidth="15" />
            <path className="trunk" pathLength={1} d="M618 840C604 740 624 650 606 560" strokeWidth="10" />
            <path className="trunk" pathLength={1} d="M560 840C590 790 584 720 592 640" strokeWidth="6" />
          </g>
        ) : (
          <g fill="none" stroke="var(--taupe)" strokeLinecap="round">
            <path className="trunk" pathLength={1} d="M40 720C58 620 40 520 56 400S54 260 63 186" strokeWidth="10" />
            <path className="trunk" pathLength={1} d="M60 720C48 640 64 560 52 470" strokeWidth="6" />
          </g>
        )}
        {boughs.map((b, i) => <Branch key={b.word + wide} b={b} i={i} k={wide ? 1 : 0.62} />)}
      </svg>
      <p className="person-note one">Your maturity, understanding and kindness are qualities I genuinely appreciate.</p>
      <p className="person-note two">Meeting good people is one of life's unexpected gifts.</p>
    </section>
  )
}
