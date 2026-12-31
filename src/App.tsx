import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { chapters } from './lib/chapters'
import { gsap, reducedMotion, ScrollTrigger } from './lib/motion'
import Cover from './components/Cover'
import Spine from './components/Spine'
import Contents from './components/Contents'
import Opening from './chapters/Opening'
import Hello from './chapters/Hello'
import Person from './chapters/Person'
import Words from './chapters/Words'
import Journal from './chapters/Journal'
import Wishes from './chapters/Wishes'
import Letter from './chapters/Letter'
import NextPage from './chapters/NextPage'

const PAGES = [Opening, Hello, Person, Words, Journal, Wishes, Letter, NextPage]

export default function App() {
  const [book, setBook] = useState<'cover' | 'open' | 'closing'>('cover')
  const [current, setCurrent] = useState(0)
  const [contents, setContents] = useState(false)
  const main = useRef<HTMLElement>(null)
  const sweep = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLSpanElement>(null)
  const tops = useRef<number[]>([])
  const turning = useRef(false)

  // Chapters are sheets: each sticks when its end is reached and the next one
  // slides over it. Their real positions are therefore summed from heights.
  useLayoutEffect(() => {
    history.scrollRestoration = 'manual'
    const el = main.current!
    const sheets = [...el.children] as HTMLElement[]
    const locate = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      const y = scrollY
      let i = tops.current.length - 1
      while (i > 0 && tops.current[i] > y + innerHeight * 0.45) i--
      setCurrent(Math.max(0, i))
      if (line.current) line.current.style.setProperty('--p', String(max > 0 ? y / max : 0))
    }
    const measure = () => {
      let y = 0
      const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 0
      tops.current = sheets.map((s) => {
        const top = y
        const h = s.offsetHeight
        y += h + (parseFloat(getComputedStyle(s).marginBottom) || 0)
        s.style.top = `${Math.min(0, innerHeight - bar - h)}px`
        return top
      })
      locate()
    }
    let queued = 0
    const ro = new ResizeObserver(() => {
      measure()
      clearTimeout(queued)
      queued = window.setTimeout(() => ScrollTrigger.refresh(), 200)
    })
    sheets.forEach((s) => ro.observe(s))
    addEventListener('scroll', locate, { passive: true })
    addEventListener('resize', measure)
    return () => {
      clearTimeout(queued)
      ro.disconnect()
      removeEventListener('scroll', locate)
      removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('locked', book !== 'open' || contents)
  }, [book, contents])

  const goTo = useCallback((i: number) => {
    if (i < 0 || i >= chapters.length || turning.current) return
    const jump = () => {
      scrollTo({ top: tops.current[i], behavior: 'instant' })
      const heading = main.current!.children[i].querySelector<HTMLElement>('h1, h2')
      heading?.focus({ preventScroll: true })
    }
    if (reducedMotion()) return jump()
    turning.current = true
    const forward = i >= current
    const [near, far] = forward ? ['right center', 'left center'] : ['left center', 'right center']
    const leaves = sweep.current!.children
    gsap.timeline({ onComplete: () => { turning.current = false } })
      .set(sweep.current, { visibility: 'visible' })
      .fromTo(leaves, { scaleX: 0, skewY: forward ? 3 : -3, transformOrigin: near }, { scaleX: 1, skewY: 0, duration: 0.6, ease: 'power2.inOut', stagger: 0.09 })
      .add(jump)
      .set(leaves, { transformOrigin: far })
      .to(leaves, { scaleX: 0, skewY: forward ? -3 : 3, duration: 0.65, ease: 'power2.inOut', stagger: { each: 0.09, from: 'end' } }, '+=0.12')
      .set(sweep.current, { visibility: 'hidden' })
  }, [current])

  // Tabbing back into a sheet that has been covered brings it to the front.
  const onFocus = (e: React.FocusEvent) => {
    const i = [...main.current!.children].findIndex((s) => s.contains(e.target))
    if (i > -1 && i !== current && !turning.current && e.target.matches(':focus-visible')) {
      const sheet = main.current!.children[i]
      const offset = e.target.getBoundingClientRect().top - sheet.getBoundingClientRect().top
      scrollTo({ top: tops.current[i] + Math.max(0, offset - innerHeight / 2), behavior: 'instant' })
    }
  }

  const restart = () => {
    scrollTo({ top: 0, behavior: 'instant' })
    setBook('cover')
  }
  const opened = useCallback(() => {
    scrollTo({ top: 0, behavior: 'instant' })
    setBook('open')
    main.current!.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true })
  }, [])

  const open = book === 'open'
  return (
    <>
      <div inert={!open || contents}>
        <Spine current={current} line={line} onGo={goTo} onContents={() => setContents(true)} />
        <main ref={main} onFocus={onFocus}>
          {PAGES.map((Page, i) => (
            <Page key={i} live={open && Math.abs(i - current) < 2} opened={open} onRestart={restart} onClose={() => setBook('closing')} />
          ))}
        </main>
      </div>
      <div className="sweep" ref={sweep} aria-hidden="true"><i /><i /></div>
      {contents && <Contents current={current} onClose={() => setContents(false)} onGo={(i) => { setContents(false); goTo(i) }} />}
      {!open && <Cover key={book} closing={book === 'closing'} onOpened={opened} />}
    </>
  )
}

export type PageProps = { live: boolean; opened: boolean; onRestart: () => void; onClose: () => void }
