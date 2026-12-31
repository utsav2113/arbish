import { useRef, useState } from 'react'
import type { PageProps } from '../App'
import Title from '../components/Title'
import { Jasmine, Sprig } from '../art/Botanical'
import { star } from '../art/geometry'
import { draw, grow, gsap, rise, useMotion } from '../lib/motion'

const WORDS = [
  { w: 'Kindness', line: 'the one language everybody reads easily.' },
  { w: 'Understanding', line: 'the ability to see beyond just words.' },
  { w: 'Patience', line: 'leaving room for someone to find the right word.' },
  { w: 'Grace', line: 'saying a true thing gently.' },
  { w: 'Connection', line: 'what begins when one person really listens to another.' },
  { w: 'Possibility', line: 'every new word is another door, left open.' },
]

function BookStack() {
  const books = [
    { y: 250, w: 290, h: 46, x: 6, c: 'var(--forest)', t: 'GRAMMAR & GRACE' },
    { y: 208, w: 252, h: 42, x: 26, c: 'var(--rose)', t: 'LETTERS' },
    { y: 158, w: 272, h: 50, x: 10, c: 'var(--sage)', t: 'A BOOK OF WORDS' },
    { y: 122, w: 214, h: 36, x: 44, c: 'var(--ivory)', t: 'POEMS' },
  ]
  return (
    <svg className="desk-books" viewBox="0 0 330 310" aria-hidden="true">
      <ellipse cx="160" cy="298" rx="165" ry="9" fill="var(--charcoal)" opacity=".16" />
      {books.map((b) => (
        <g key={b.t} transform={`translate(${b.x} ${b.y})`}>
          <rect width={b.w} height={b.h} rx="4" fill={b.c} />
          <rect y={b.h * 0.72} width={b.w} height={b.h * 0.28} rx="3" fill="var(--charcoal)" opacity=".13" />
          <path d={`M22 0V${b.h}M30 0V${b.h}M${b.w - 30} 0V${b.h}M${b.w - 22} 0V${b.h}`} stroke="var(--gold)" strokeWidth="1.4" />
          <text x={b.w / 2} y={b.h / 2 + 5} textAnchor="middle" fontFamily="Cormorant Garamond" fontSize="16" letterSpacing="3" fill={b.c === 'var(--forest)' ? 'var(--ivory)' : 'var(--charcoal)'}>{b.t}</text>
        </g>
      ))}
      <g transform="translate(128 122)">
        <path d="M0 0C-6 -20 -10 -44 0 -58H50C60 -44 56 -20 50 0Z" fill="var(--cream)" stroke="var(--taupe)" />
        <path d="M-6 -36C14 -28 36 -28 56 -36" fill="none" stroke="var(--gold)" /><path d={star(8, 3, 8)} transform="translate(25 -18)" fill="none" stroke="var(--gold)" />
      </g>
      <Sprig curve={[[150, 66], [140, 40], [110, 20], [96, 4]]} leaves={7} size={26} color="var(--forest)" alt="var(--sage)" />
      <Sprig curve={[[156, 66], [170, 40], [190, 30], [214, 18]]} leaves={7} size={26} color="var(--sage)" alt="var(--forest)" />
      <Jasmine x={152} y={46} s={0.8} /><Jasmine x={182} y={52} s={0.58} rot={30} />
    </svg>
  )
}

function InkAndPen() {
  return (
    <svg className="desk-ink" viewBox="0 0 330 310" aria-hidden="true">
      <ellipse cx="170" cy="298" rx="160" ry="9" fill="var(--charcoal)" opacity=".16" />
      <g transform="translate(30 268) rotate(-3)">
        <rect width="250" height="26" rx="2" fill="var(--cream)" stroke="var(--taupe)" /><path d="M0 9H250M0 17H250" stroke="var(--taupe)" strokeWidth=".7" />
        <path d="M112 0V26" stroke="var(--rose)" strokeWidth="9" /><path d="M112 0C96 -16 86 -10 92 -2C98 4 108 2 112 0C128 -16 138 -10 132 -2C126 4 116 2 112 0" fill="none" stroke="var(--rose)" strokeWidth="4" />
      </g>
      <path d="M160 262C150 240 150 214 166 200V184H214V200C230 214 230 240 220 262Z" fill="#56705f" />
      <path d="M157 234C176 226 204 242 224 232C226 244 224 254 220 262H160C156 252 155 244 157 234Z" fill="var(--forest)" />
      <path d="M166 206C160 218 160 234 164 248" stroke="var(--cream)" strokeWidth="3" opacity=".5" fill="none" strokeLinecap="round" />
      <rect x="160" y="174" width="60" height="12" rx="3" fill="var(--gold)" /><rect x="172" y="212" width="36" height="16" fill="var(--ivory)" opacity=".9" />
      <g className="quill">
        <path d="M188 200C196 140 220 80 286 8" stroke="var(--taupe)" strokeWidth="3" fill="none" />
        <path d="M206 134C196 92 226 34 292 2C300 56 270 112 206 134Z" fill="var(--ivory)" stroke="var(--taupe)" />
        <path d="M210 126C228 84 252 46 288 8M222 104C216 92 218 78 222 70M232 86C228 74 232 60 238 50M246 66C244 54 250 42 256 34M226 100C240 104 256 96 264 88M240 78C252 80 268 72 276 62M256 54C266 56 280 48 288 38" fill="none" stroke="var(--taupe)" strokeWidth=".9" />
      </g>
    </svg>
  )
}

export default function Words({ live }: PageProps) {
  const ref = useRef<HTMLElement>(null)
  const [pick, setPick] = useState(1)
  const [touched, setTouched] = useState(false)

  useMotion(ref, (q, root) => {
    const head = gsap.timeline({ scrollTrigger: { trigger: q('.title')[0], start: 'top 78%' } })
    head.from(q('.chapter-no'), { opacity: 0 }, 0)
    rise(head, q('.title .rise > span'), 0, 0.08)
    q('.words-text p').forEach((l) => gsap.from(l, { opacity: 0, y: 24, duration: 1.2, scrollTrigger: { trigger: l, start: 'top 88%' } }))
    gsap.fromTo(q('.alphabet span'), { xPercent: 0 }, { xPercent: -28, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.6 } })

    const desk = gsap.timeline({ scrollTrigger: { trigger: q('.desk')[0], start: 'top 74%' } })
    // The book opens from its gutter; then the words lift off the page.
    desk.from(q('.lexicon-page.l'), { scaleX: 0, skewY: 6, transformOrigin: 'right center', duration: 1.1, ease: 'power3.out' }, 0)
      .from(q('.lexicon-page.r'), { scaleX: 0, skewY: -6, transformOrigin: 'left center', duration: 1.1, ease: 'power3.out' }, 0.12)
      .from(q('.lexicon-page > *'), { opacity: 0, duration: 0.8 }, 0.8)
      .from(q('.word'), { y: 130, opacity: 0, scale: 0.6, duration: 1.5, ease: 'power3.out', stagger: 0.1 }, 0.6)
      .from(q('.desk-books, .desk-ink'), { y: 30, opacity: 0, duration: 1.2, stagger: 0.15 }, 0.2)
    draw(desk, q('.desk .stem'), 0.8, 1, { amount: 0.3 })
    grow(desk, q('.desk .leaf, .desk .petal'), 1.1, 0.6)
  })

  const cur = WORDS[pick]
  return (
    <section ref={ref} className={`sheet words ${live ? 'live' : ''}`} aria-labelledby="words-title">
      <p className="alphabet" aria-hidden="true"><span>Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm</span></p>
      <div className="words-top">
        <Title n={3} />
        <div className="words-text">
          <p className="big">Words have a beautiful way of connecting people.</p>
          <p>And it's lovely that you spend your time helping others understand and use them.</p>
          <p>Teaching is not only about language. It can also be about opening doors to new ways of expressing yourself.</p>
        </div>
      </div>
      <div className="desk">
        <div className="word-cloud" role="group" aria-label="Choose a word to look it up in the book">
          {WORDS.map((x, i) => (
            <span className="word" key={x.w}>
              <button className="bob" style={{ animationDelay: `${-i * 1.7}s` }} aria-pressed={i === pick}
                onClick={() => { setPick(i); setTouched(true) }} onPointerEnter={(e) => { if (e.pointerType === 'mouse') { setPick(i); setTouched(true) } }}>
                {x.w}
                <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength={1} d="M2 8C40 2 70 11 104 6S170 3 198 7" /></svg>
              </button>
            </span>
          ))}
        </div>
        <div className="desk-row">
          <BookStack />
          <div className="lexicon" aria-live="polite">
            <div className="lexicon-page l">
              <div key={cur.w}>
                <span className="lexicon-initial" aria-hidden="true">{cur.w[0]}</span>
                <p className="lexicon-word">{cur.w}</p>
              </div>
            </div>
            <div className="lexicon-page r">
              <div>
                <p className="lexicon-line" key={cur.w}><span className="sr">{cur.w}: </span><span className="written">{cur.line}</span></p>
                <p className="lexicon-hint" style={{ opacity: touched ? 0 : 1 }}>Touch a word to look it up</p>
              </div>
            </div>
          </div>
          <InkAndPen />
        </div>
      </div>
    </section>
  )
}
