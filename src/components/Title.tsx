import { Fragment } from 'react'
import { chapters } from '../lib/chapters'

/** Words that rise out of a masked baseline. */
export const Rise = ({ children }: { children: string }) =>
  children.split(' ').map((w, i) => (
    <Fragment key={i}>{i > 0 && ' '}<span className="rise"><span>{w}</span></span></Fragment>
  ))

export default function Title({ n }: { n: number }) {
  const c = chapters[n]
  return (
    <header className="title">
      <p className="chapter-no">Chapter {c.num}</p>
      <h2 id={`${c.id}-title`} tabIndex={-1}><Rise>{c.title}</Rise></h2>
    </header>
  )
}
