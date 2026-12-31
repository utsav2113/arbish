import { useRef } from 'react'
import type { PageProps } from '../App'
import Title from '../components/Title'
import { Bud, Jasmine, Sprig } from '../art/Botanical'
import { star } from '../art/geometry'
import { draw, grow, gsap, rise, useMotion } from '../lib/motion'

const WISHES: [string, string][] = [
  ['May the coming year bring you happiness.', 'plain'],
  ['May you always find reasons to smile.', 'framed'],
  ['May your efforts bring you meaningful success.', 'sage'],
  ['May your days be filled with peace and beautiful experiences.', 'arched'],
  ['May you always be surrounded by people who appreciate your kindness.', 'framed'],
  ['May you have good health and countless little reasons to feel grateful.', 'plain'],
  ['May you keep growing, learning and discovering beautiful things.', 'arched'],
  ['And may the year ahead be gentle and wonderful.', 'forest'],
]

// A different cutting is tucked behind every note.
const SPRAYS = [
  <><Sprig curve={[[20, 190], [40, 130], [100, 90], [120, 20]]} leaves={9} size={50} color="var(--sage)" alt="var(--olive)" /><Jasmine x={120} y={24} s={1.1} /></>,
  <><Sprig curve={[[20, 190], [80, 160], [90, 70], [160, 40]]} leaves={11} size={40} color="var(--forest)" alt="var(--sage)" /><Bud x={160} y={40} rot={-30} /></>,
  <><Sprig curve={[[20, 190], [30, 110], [70, 60], [60, 10]]} leaves={11} size={44} color="var(--olive)" /><Sprig curve={[[20, 190], [80, 150], [120, 110], [170, 100]]} leaves={7} size={40} color="var(--sage)" /></>,
  <><Sprig curve={[[20, 190], [60, 150], [120, 120], [150, 50]]} leaves={9} size={46} color="var(--sage)" alt="var(--forest)" /><Jasmine x={150} y={50} s={1} rot={16} /><Jasmine x={104} y={112} s={0.8} rot={40} /></>,
]

export default function Wishes({ live }: PageProps) {
  const ref = useRef<HTMLElement>(null)

  useMotion(ref, (q) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: q('.title')[0], start: 'top 78%' } })
    tl.from(q('.chapter-no'), { opacity: 0 }, 0)
    rise(tl, q('.title .rise > span'), 0, 0.08)

    gsap.fromTo(q('.wish-thread'), { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', ease: 'none', scrollTrigger: { trigger: q('.wish-list')[0], start: 'top 70%', end: 'bottom 70%', scrub: 0.5 } })

    q('.wish').forEach((w, i) => {
      const s = (sel: string) => [...w.querySelectorAll(sel)]
      const t = gsap.timeline({ scrollTrigger: { trigger: w, start: 'top 80%' } })
      // Arrives folded in half; the flap lowers and the wish opens beneath it.
      t.from(w, { y: 50, opacity: 0, rotation: i % 2 ? 5 : -5, duration: 0.9, ease: 'power3.out' }, 0)
        .fromTo(s('.wish-flap'), { scaleY: 1, autoAlpha: 1 }, { scaleY: 0, duration: 0.5, ease: 'power2.in' }, 0.45)
        .set(s('.wish-flap'), { autoAlpha: 0 })
        .fromTo(s('.wish-paper'), { clipPath: 'inset(0 0 50% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.65, ease: 'power2.out', clearProps: 'clipPath' }, 0.95)
        .from(s('.wish-shadow'), { opacity: 0, duration: 0.6 }, 1.1)
        .from(s('.wish-paper p'), { opacity: 0, duration: 0.8 }, 0.85)
      draw(t, s('.stem'), 0.7, 1.1)
      grow(t, s('.leaf, .petal'), 0.9, 0.6)
    })
  })

  return (
    <section ref={ref} className={`sheet wishes ${live ? 'live' : ''}`} aria-labelledby="wishes-title">
      <Title n={5} />
      <div className="wish-wrap">
        <svg className="wish-thread" viewBox="0 0 100 800" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 0C50 40 30 50 28 90S74 150 72 200S26 250 28 300S76 350 72 400S24 450 28 500S76 550 72 600S28 650 30 700S50 760 50 800" />
        </svg>
        <ol className="wish-list">
          {WISHES.map(([text, kind], i) => (
            <li className={`wish w${i + 1} ${kind}`} key={text}>
              <svg className="wish-spray" viewBox="0 0 200 200" aria-hidden="true">{SPRAYS[i % 4]}</svg>
              <span className="wish-shadow" aria-hidden="true" />
              <div className="wish-paper">
                <svg viewBox="-12 -12 24 24" aria-hidden="true"><path d={star(8, 3, 10)} /><path d={star(8, 3, 4.5)} /></svg>
                <p>{text}</p>
              </div>
              <span className="wish-flap" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
