import { useEffect, useRef } from 'react'
import { chapters } from '../lib/chapters'
import { Rule, StarLattice } from '../art/Ornament'
import { CornerSpray } from '../art/Botanical'

export default function Contents({ current, onGo, onClose }: { current: number; onGo: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog ref={ref} className="contents" aria-labelledby="contents-title" onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => e.target === ref.current && onClose()}>
      <div className="contents-page">
        <div className="contents-lattice"><StarLattice tile={84} opacity={0.3} /></div>
        <h2 id="contents-title">Contents</h2>
        <Rule />
        <ol>
          {chapters.map((c, i) => (
            <li key={c.id}>
              <button onClick={() => onGo(i)} aria-current={i === current ? 'true' : undefined}>
                <span>{c.title}</span><i aria-hidden="true" /><b>{c.num}</b>
              </button>
            </li>
          ))}
        </ol>
        <button className="link" onClick={onClose}>Keep reading</button>
        <svg className="contents-spray" viewBox="-10 -240 260 250" aria-hidden="true"><CornerSpray /></svg>
      </div>
    </dialog>
  )
}
