import { useRef } from 'react'
import type { PageProps } from '../App'
import Title from '../components/Title'
import { CornerSpray, Jasmine, Sprig } from '../art/Botanical'
import { Rule, Signature } from '../art/Ornament'
import { draw, grow, gsap, rise, useMotion } from '../lib/motion'

const BODY = [
  'Before this year comes to an end, I just wanted to take a moment to appreciate you.',
  "It's funny how a simple connection on HelloTalk can introduce us to people we end up remembering for their kindness and the way they treat others.",
  "You're genuinely one of the best people I've met there.",
  'I really appreciate your maturity, your understanding nature and the way you carry yourself.',
  "It's also lovely to know that you're working as an English teacher, helping others learn a language that connects so many people around the world.",
  'I hope you continue growing, learning and achieving everything you work towards.',
  'More than anything, I hope the coming year brings you happiness, good health, peace and beautiful moments.',
  'Thank you for being one of those unexpected people who made this year a little more meaningful.',
  "I'm genuinely glad our paths crossed.",
]

export default function Letter({ live }: PageProps) {
  const ref = useRef<HTMLElement>(null)

  useMotion(ref, (q) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: q('.title')[0], start: 'top 78%' } })
    tl.from(q('.chapter-no'), { opacity: 0 }, 0)
    rise(tl, q('.title .rise > span'), 0, 0.08)

    // Two folds, then the words. All of it is readable within two seconds.
    const paper = gsap.timeline({ scrollTrigger: { trigger: q('.letter-sheet')[0], start: 'top 66%' } })
    paper.fromTo(q('.letter-fold.a'), { scaleY: 1, autoAlpha: 1 }, { scaleY: 0, duration: 0.5, ease: 'power2.in' }, 0)
      .set(q('.letter-fold.a'), { autoAlpha: 0 })
      .fromTo(q('.letter-paper'), { clipPath: 'inset(0 0 67% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'power2.out', clearProps: 'clipPath' }, 0.5)
      .from(q('.letter-shadow'), { opacity: 0, duration: 0.7 }, 0.9)
      .from(q('.letter-body > p'), { opacity: 0, y: 10, duration: 0.8, stagger: 0.09 }, 0.5)
    draw(paper, q('.letter-top .stem'), 0.7, 1.2, 0.1)
    grow(paper, q('.letter-top .leaf, .letter-top .petal'), 0.9, 0.8)

    const sign = gsap.timeline({ scrollTrigger: { trigger: q('.letter-sign')[0], start: 'top 84%' } })
    q('.letter-sign .pen').forEach((p, i) => draw(sign, [p], i ? '>-0.08' : 0.2, [0.55, 0.45, 0.65, 0.25, 0.5][i]))
    draw(sign, q('.letter-flowers .stem'), 0.3, 1.4, 0.1)
    grow(sign, q('.letter-flowers .leaf, .letter-flowers .petal'), 0.6, 1.2)
  })

  return (
    <section ref={ref} className={`sheet letter-page ${live ? 'live' : ''}`} aria-labelledby="letter-title">
      <Title n={6} />
      <div className="letter-sheet">
        <span className="letter-shadow" aria-hidden="true" />
        <article className="letter-paper">
          <svg className="letter-top" viewBox="-10 -240 260 250" aria-hidden="true"><CornerSpray /></svg>
          <div className="letter-body">
            <p className="letter-hi">Hey Maryam,</p>
            {BODY.map((t) => <p key={t.slice(0, 20)}>{t}</p>)}
            <p className="letter-ny">Happy New Year, Maryam.</p>
          </div>
          <div className="letter-sign">
            <Signature />
            <Rule />
          </div>
          <svg className="letter-flowers" viewBox="0 0 600 130" aria-hidden="true">
            <Sprig curve={[[300, 112], [220, 120], [130, 60], [30, 90]]} leaves={15} size={44} color="var(--sage)" alt="var(--olive)" />
            <Sprig curve={[[300, 112], [380, 120], [470, 60], [570, 90]]} leaves={15} size={44} color="var(--sage)" alt="var(--olive)" />
            <Sprig curve={[[300, 112], [260, 80], [230, 60], [200, 20]]} leaves={7} size={34} color="var(--olive)" />
            <Sprig curve={[[300, 112], [340, 80], [370, 60], [400, 20]]} leaves={7} size={34} color="var(--olive)" />
            <Jasmine x={300} y={84} s={1.4} /><Jasmine x={244} y={96} s={0.9} rot={20} /><Jasmine x={356} y={96} s={0.9} rot={-20} />
          </svg>
        </article>
        <span className="letter-fold a" aria-hidden="true" />
      </div>
    </section>
  )
}
