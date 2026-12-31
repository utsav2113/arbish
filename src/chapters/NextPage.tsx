import { useMemo, useRef, useState } from 'react'
import type { PageProps } from '../App'
import { chapters } from '../lib/chapters'
import { Jasmine, Sprig } from '../art/Botanical'
import { seeded, star } from '../art/geometry'
import { Signature, StarLattice, Urdu } from '../art/Ornament'
import { draw, grow, gsap, ScrollTrigger, useMotion } from '../lib/motion'

const BEATS = [
  'Another year is coming to an end.',
  'Another chapter is waiting to begin.',
  'May the next one bring you new opportunities, beautiful experiences and plenty of reasons to smile.',
  'Some people make a year more memorable simply by being part of it.',
]

const archPath = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y}V${y - h * 0.55}C${x} ${y - h * 0.82} ${x + w * 0.3} ${y - h * 0.9} ${x + w / 2} ${y - h}C${x + w * 0.7} ${y - h * 0.9} ${x + w} ${y - h * 0.82} ${x + w} ${y - h * 0.55}V${y}Z`

/** A small domed kiosk (chhatri), as on old garden pavilions. */
const Kiosk = ({ x, y, s = 1, c }: { x: number; y: number; s?: number; c: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-22 0V-5H22V0ZM-18 -5V-34H-14V-5ZM-6 -5V-34H-2.500V-5ZM2.500 -5V-34H6V-5ZM14 -5V-34H18V-5ZM-27 -34L-20 -40H20L27 -34ZM-17 -40C-22 -54 -8 -60 0 -70C8 -60 22 -54 17 -40Z" fill={c} />
    <path d="M0 -70V-80" stroke={c} strokeWidth="1.6" />
  </g>
)

/** A garden pavilion with the drooping "bangla" roof of Lahore's old garden architecture. */
function Pavilion() {
  const c = 'var(--p1)'
  return (
    <g>
      <rect x="600" y="636" width="400" height="16" fill="var(--p2)" /><rect x="622" y="526" width="356" height="112" fill={c} />
      <rect x="612" y="518" width="376" height="9" fill="var(--p2)" /><path d="M622 512h356v6H622z" fill={c} />
      <rect x="712" y="466" width="176" height="48" fill={c} /><rect x="704" y="460" width="192" height="7" fill="var(--p2)" />
      {[640, 706, 838, 904].map((x) => <path key={x} className="lamp" d={archPath(x, 638, 56, 84)} fill="var(--lamp)" />)}
      <path className="lamp" d={archPath(768, 638, 64, 98)} fill="var(--lamp)" />
      {[728, 764, 800, 836].map((x) => <path key={x} className="lamp" d={archPath(x + 4, 508, 24, 32)} fill="var(--lamp)" />)}
      <path d="M690 470C716 456 742 414 800 408C858 414 884 456 910 470C870 456 730 456 690 470Z" fill={c} />
      <path d="M722 452C750 426 772 418 800 415C828 418 850 426 878 452" stroke="var(--p2)" strokeWidth="2" fill="none" />
      {[770, 800, 830].map((x) => <path key={x} d={`M${x} ${x === 800 ? 409 : 413}v-9`} stroke={c} strokeWidth="2.500" strokeLinecap="round" />)}
      <Kiosk x={650} y={512} c={c} /><Kiosk x={950} y={512} c={c} />
    </g>
  )
}

const Cypress = ({ x, y, h, c }: { x: number; y: number; h: number; c: string }) => (
  <path d={`M${x} ${y}C${x - h * 0.16} ${y - h * 0.12} ${x - h * 0.1} ${y - h * 0.7} ${x} ${y - h}C${x + h * 0.1} ${y - h * 0.7} ${x + h * 0.16} ${y - h * 0.12} ${x} ${y}Z`} fill={c} />
)

function Evening() {
  const stars = useMemo(() => {
    const r = seeded(41)
    return Array.from({ length: 46 }, () => ({ x: Math.round(r() * 1600), y: Math.round(r() * 330 + 16), s: 2 + r() * 5, d: r() * 6 }))
  }, [])
  return (
    <svg className="evening" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="halo"><stop offset="0" stopColor="#fffaf0" /><stop offset=".22" stopColor="#f7e3bd" stopOpacity=".85" /><stop offset="1" stopColor="#f0d9b0" stopOpacity="0" /></radialGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9d3b4" /><stop offset="1" stopColor="#b9c0a6" /></linearGradient>
      </defs>
      <g className="stars">{stars.map((s, i) => <path key={i} className="twinkle" style={{ animationDelay: `${-s.d}s` }} d={star(8, 3, s.s)} transform={`translate(${s.x} ${s.y})`} fill="var(--gold)" />)}</g>
      <g className="layer" data-y="60"><circle cx="800" cy="520" r="430" fill="url(#halo)" /><circle cx="800" cy="500" r="96" fill="#fdf3de" /></g>
      <g className="layer" data-y="36">
        <path d="M0 610C160 540 260 580 400 548S640 590 800 570S1060 540 1200 560S1440 530 1600 590V760H0Z" fill="#d5d3bd" />
        {[[130, 580, 0.9], [300, 574, 0.7], [1290, 572, 0.8], [1470, 574, 1]].map(([x, y, s]) => <Kiosk key={x} x={x} y={y} s={s} c="#c3c4ab" />)}
      </g>
      <g className="layer" data-y="22">
        <path d="M0 660C200 610 380 640 560 634H1040C1240 640 1400 606 1600 656V800H0Z" fill="#aeb79f" />
        <Pavilion />
        {[[566, 120], [534, 86], [1034, 126], [1068, 90], [470, 70], [1130, 74]].map(([x, h]) => <Cypress key={x} x={x} y={652} h={h} c="#7f947f" />)}
      </g>
      <g className="layer" data-y="14">
        <path d="M0 652H1600V900H0Z" fill="url(#water)" />
        {[640, 706, 772, 838, 904].map((x, i) => <path key={x} className="ripple" style={{ animationDelay: `${-i}s` }} d={`M${x} 668h56M${x + 8} 684h40M${x + 2} 702h50M${x + 14} 722h28`} stroke="var(--cream)" strokeWidth="3" opacity=".6" strokeLinecap="round" />)}
        <path d="M0 690C240 650 380 720 520 712S600 740 560 790L540 900H0ZM1600 690C1360 650 1220 720 1080 712S1000 740 1040 790L1060 900H1600Z" fill="#8fa18c" />
      </g>
      <g className="layer" data-y="-34">
        <path d="M0 800C200 760 420 830 620 838S1000 838 1160 822S1440 756 1600 796V960H0Z" fill="var(--forest)" />
        <Sprig curve={[[60, 900], [20, 700], [120, 560], [90, 380]]} leaves={17} size={104} color="var(--forest)" alt="#5a7262" stem="var(--forest)" weight={4} />
        <Sprig curve={[[180, 900], [230, 760], [320, 700], [330, 590]]} leaves={13} size={76} color="#5a7262" alt="var(--forest)" weight={3} />
        <Sprig curve={[[1540, 900], [1590, 700], [1480, 560], [1520, 380]]} leaves={17} size={104} color="var(--forest)" alt="#5a7262" stem="var(--forest)" weight={4} />
        <Sprig curve={[[1420, 900], [1370, 760], [1280, 700], [1270, 590]]} leaves={13} size={76} color="#5a7262" alt="var(--forest)" weight={3} />
        <Sprig curve={[[600, 900], [580, 840], [610, 790], [590, 740]]} leaves={9} size={46} color="var(--forest)" alt="#5a7262" weight={2} />
        <Sprig curve={[[1000, 900], [1020, 840], [990, 790], [1010, 740]]} leaves={9} size={46} color="var(--forest)" alt="#5a7262" weight={2} />
        <Jasmine x={330} y={590} s={1.1} line="var(--forest)" /><Jasmine x={1270} y={590} s={1.1} line="var(--forest)" />
        <Jasmine x={590} y={742} s={0.75} line="var(--forest)" /><Jasmine x={1010} y={742} s={0.75} line="var(--forest)" />
        <Jasmine x={96} y={470} s={1.2} line="var(--forest)" rot={20} /><Jasmine x={1504} y={470} s={1.2} line="var(--forest)" rot={20} />
      </g>
    </svg>
  )
}

export default function NextPage({ live, onRestart, onClose }: PageProps) {
  const ref = useRef<HTMLElement>(null)
  const [opened, setOpened] = useState(false)

  useMotion(ref, (q) => {
    const beats = q('.beat')
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: q('.evening-track')[0], start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
    beats.forEach((b, i) => {
      const at = i * 1.5
      if (i) tl.fromTo(b, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.45 }, at)
      tl.to(b, { autoAlpha: 0, y: -34, duration: 0.4 }, at + 1.1)
    })
    const end = beats.length * 1.5
    tl.fromTo(q('.finale'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.7 }, end)
      .to({}, { duration: 0.7 }, end + 0.7)
    q('.layer').forEach((l) => tl.fromTo(l, { y: Number((l as SVGElement).dataset.y) }, { y: 0, duration: end + 0.7 }, 0))
    tl.fromTo(q('.stars'), { opacity: 0.1 }, { opacity: 1, duration: end }, 0)
      .fromTo(q('.lamp'), { opacity: 0.12 }, { opacity: 1, duration: 0.8, stagger: { each: 0.42, from: 'center' } }, 0.8)
      .fromTo(q('.dusk'), { opacity: 0 }, { opacity: 1, duration: end }, 0)

    const last = gsap.timeline({ scrollTrigger: { trigger: q('.ending')[0], start: 'top 60%' } })
    draw(last, q('.ending .stem'), 0.2, 1.3, 0.05)
    grow(last, q('.ending .leaf, .ending .petal'), 0.5, 1)
    last.from(q('.envelope'), { y: 40, opacity: 0, duration: 1.2 }, 0)
    q('.ending .pen').forEach((p, i) => draw(last, [p], i ? '>-0.08' : 0.3, [0.55, 0.45, 0.65, 0.25, 0.5][i]))
    ScrollTrigger.sort()
  })

  return (
    <section ref={ref} className={`sheet next ${live ? 'live' : ''}`} aria-labelledby="next-title">
      <h2 id="next-title" tabIndex={-1} className="sr">{chapters[7].title}</h2>
      <div className="evening-track">
        <div className="evening-stage">
          <div className="dusk" />
          <Evening />
          <div className="beats">
            {BEATS.map((b) => <p className="beat" key={b}>{b}</p>)}
            <div className="finale">
              <p className="finale-title">Happy New Year, <span>Maryam.</span></p>
              <p>Thank you for being one of the good people this year introduced me to.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="ending">
        <div className="ending-lattice"><StarLattice tile={130} opacity={0.14} /></div>
        <div className="ending-by">
          <p>With appreciation,</p>
          <Signature />
        </div>
        <p className={`env-hint ${opened ? 'gone' : ''}`}>There is one small thing left to open.</p>
        <button className={`envelope ${opened ? 'open' : ''}`} onClick={() => setOpened(true)} aria-expanded={opened} aria-label={opened ? "The envelope is open. Here's to a beautiful new chapter." : 'Open the little envelope'}>
          <span className="env-back" />
          <span className="env-card"><Urdu word="shukriya" /><span>Here's to a beautiful new chapter.</span></span>
          <svg className="env-front" viewBox="0 0 300 190" aria-hidden="true">
            <path d="M0 0L150 112L300 0V182a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8Z" fill="var(--ivory)" /><path d="M4 187L122 92M296 187L178 92" stroke="var(--taupe)" strokeWidth="1" opacity=".6" />
            <path d="M0 0L150 112L300 0" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
            <g transform="translate(150 160)"><Sprig curve={[[0, 0], [-30, 8], [-60, -4], [-96, 2]]} leaves={7} size={24} /><Sprig curve={[[0, 0], [30, 8], [60, -4], [96, 2]]} leaves={7} size={24} /></g>
          </svg>
          <svg className="env-flap" viewBox="0 0 300 126" aria-hidden="true"><path d="M0 0H300L162 117Q150 126 138 117Z" fill="var(--cream)" stroke="var(--gold)" /></svg>
          <svg className="env-seal" viewBox="-36 -36 72 72" aria-hidden="true"><circle r="30" fill="var(--gold)" /><path d={star(8, 3, 27)} fill="none" stroke="var(--cream)" opacity=".7" /><Jasmine s={0.62} line="var(--taupe)" /></svg>
        </button>
        <p className="env-hint after" aria-live="polite">{opened && '“Shukriya” is Urdu for thank you.'}</p>
        <div className="ending-actions">
          <button className="button light" onClick={onClose}>Close the book</button>
          <button className="link light" onClick={onRestart}>Read it again from the first page</button>
        </div>
      </div>
    </section>
  )
}
