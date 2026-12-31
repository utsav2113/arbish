import { useEffect, useRef } from 'react'
import type { PageProps } from '../App'
import { cuspedArch, star } from '../art/geometry'
import { Jasmine, Sprig } from '../art/Botanical'
import { Rule, StarLattice } from '../art/Ornament'
import { urdu } from '../art/urdu'
import { draw, grow, gsap, rise, useMotion } from '../lib/motion'

function Frontispiece() {
  const arch = cuspedArch(300, 470, 210)
  const inner = cuspedArch(268, 442, 188)
  return (
    <svg className="frontispiece" viewBox="0 0 420 600" role="img" aria-label="Maryam, written in Urdu, inside an arch of jasmine">
      <defs>
        <clipPath id="arch-clip"><path d={arch} transform="translate(60 70)" /></clipPath>
        <linearGradient id="arch-light" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b7565" /><stop offset="1" stopColor="#435A4B" /></linearGradient>
      </defs>
      <g fill="none" stroke="var(--gold)">
        <rect className="stem" pathLength={1} x="14" y="14" width="392" height="572" />
        <rect className="stem" pathLength={1} x="22" y="22" width="376" height="556" strokeWidth=".6" />
      </g>
      {[[22, 22], [398, 22], [22, 578], [398, 578]].map(([x, y]) => (
        <path key={`${x}${y}`} className="spin" d={star(8, 3, 13)} transform={`translate(${x} ${y})`} fill="var(--cream)" stroke="var(--gold)" />
      ))}
      <g className="arch">
        <path d={arch} transform="translate(60 70)" fill="url(#arch-light)" />
        <g clipPath="url(#arch-clip)">
          <svg x="60" y="70" width="300" height="470"><StarLattice tile={75} opacity={0.24} /></svg>
        </g>
        <path className="stem" pathLength={1} d={inner} transform="translate(76 98)" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
      </g>
      <svg x="118" y="232" width="184" height="206" viewBox={urdu.maryam.box}><path className="ink" d={urdu.maryam.d} fill="var(--ivory)" /></svg>
      <Sprig curve={[[70, 562], [10, 420], [50, 250], [104, 150]]} leaves={15} size={52} color="var(--sage)" alt="var(--olive)" />
      <Sprig curve={[[350, 562], [410, 440], [380, 330], [352, 250]]} leaves={11} size={48} color="var(--olive)" alt="var(--sage)" />
      <Sprig curve={[[70, 562], [140, 520], [210, 560], [290, 520]]} leaves={9} size={42} color="var(--sage)" alt="var(--olive)" />
      <Sprig curve={[[350, 562], [310, 510], [270, 510], [230, 490]]} leaves={7} size={34} color="var(--olive)" />
      <Jasmine x={70} y={540} s={1.35} rot={8} /><Jasmine x={118} y={560} s={0.95} rot={40} /><Jasmine x={42} y={470} s={0.9} rot={-16} />
      <Jasmine x={346} y={545} s={1.25} rot={20} /><Jasmine x={384} y={492} s={0.8} rot={-30} /><Jasmine x={64} y={300} s={0.72} rot={22} />
      <Jasmine x={296} y={564} s={0.75} rot={-8} />
    </svg>
  )
}

export default function Opening({ live, opened }: PageProps) {
  const ref = useRef<HTMLElement>(null)
  const intro = useRef<gsap.core.Timeline | null>(null)

  useMotion(ref, (q, root) => {
    const tl = gsap.timeline({ paused: true, delay: 0.1 })
    draw(tl, q('.frontispiece .stem'), 0, 1.7, { amount: 0.7 })
    tl.from(q('.arch'), { opacity: 0, duration: 1.2 }, 0.1)
      .from(q('.ink'), { opacity: 0, y: 14, duration: 1.4 }, 0.8)
    grow(tl, q('.leaf, .petal'), 0.6, 1.3)
    rise(tl, q('.rise > span'), 0.35, 0.07)
    tl.from(q('.fade'), { opacity: 0, y: 16, stagger: 0.14 }, 0.9)
    intro.current = tl
    gsap.to(q('.frontispiece'), { yPercent: -5, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } })
  })
  useEffect(() => { if (opened) intro.current?.restart(true) }, [opened])

  return (
    <section ref={ref} className={`sheet opening ${live ? 'live' : ''}`} aria-labelledby="opening-title">
      <Frontispiece />
      <div className="opening-text">
        <h1 id="opening-title" tabIndex={-1}><span className="rise"><span>Maryam</span></span></h1>
        <p className="opening-sub">
          {['Some people leave', 'a little goodness behind'].map((l) => <span className="rise" key={l}><span>{l}</span></span>)}
        </p>
        <Rule className="fade" />
        <p className="opening-lead fade">An unexpected connection, a meaningful friendship, and a little appreciation before the year ends.</p>
        <p className="opening-by fade">A little gift from Utsav<span>December 31</span></p>
      </div>
    </section>
  )
}
