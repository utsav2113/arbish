import { useEffect, useState, type RefObject } from 'react'
import { chapters } from '../lib/chapters'
import { music } from '../lib/sound'
import { Jasmine } from '../art/Botanical'

const Arrow = ({ up = false }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={up ? 'arrow up' : 'arrow'}>
    <path d="M12 4V19M6 13.5C9 14.5 11 16.5 12 19.5C13 16.5 15 14.5 18 13.5" />
  </svg>
)

/** The cloth spine of the book: the only navigation, always in the margin. */
export default function Spine({ current, line, onGo, onContents }: {
  current: number; line: RefObject<HTMLSpanElement | null>; onGo: (i: number) => void; onContents: () => void
}) {
  const [sound, setSound] = useState(false)

  useEffect(() => {
    if (!sound) return
    const sync = () => (document.hidden ? music.pause() : void music.play())
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => {
      document.removeEventListener('visibilitychange', sync)
      music.pause()
    }
  }, [sound])

  const c = chapters[current]
  return (
    <nav className="spine" aria-label="Chapters">
      <span className="spine-line" ref={line} aria-hidden="true" />
      <button className="spine-mark" onClick={onContents} aria-label="Open the contents page" title="Contents">
        <svg viewBox="-34 -34 68 68" aria-hidden="true"><Jasmine line="var(--forest)" /></svg>
      </button>
      <button className="spine-title" onClick={onContents} aria-label={`Chapter ${current + 1} of ${chapters.length}: ${c.title}. Open the contents page`}>
        <span key={c.id}><b>{c.num}</b><em>{c.title}</em></span>
      </button>
      <div className="spine-tools">
        <button onClick={() => setSound(!sound)} aria-pressed={sound} aria-label={sound ? 'Mute the music' : 'Play soft music'} title={sound ? 'Mute' : 'Play soft music'}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 17.5V6L18 4V15.5" /><ellipse cx="6.6" cy="17.6" rx="2.5" ry="1.9" /><ellipse cx="15.6" cy="15.6" rx="2.5" ry="1.9" />
            {!sound && <path d="M4 4L20 21" />}
          </svg>
        </button>
        <button onClick={() => onGo(current - 1)} disabled={current === 0} aria-label="Previous chapter" title="Previous chapter"><Arrow up /></button>
        <button onClick={() => onGo(current + 1)} disabled={current === chapters.length - 1} aria-label="Next chapter" title="Next chapter"><Arrow /></button>
      </div>
    </nav>
  )
}
