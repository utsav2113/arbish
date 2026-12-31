import { useId } from 'react'
import { contactStar, ngon, star } from './geometry'
import { urdu } from './urdu'

/** Seamless eight-fold star lattice built on the octagon-and-square tiling. */
export function StarLattice({ tile = 120, color = 'var(--gold)', opacity = 0.4, weight = 1, className }: {
  tile?: number; color?: string; opacity?: number; weight?: number; className?: string
}) {
  const id = useId()
  const a = tile / 2
  const sq = a * (Math.SQRT2 - 1) // apothem of the small square tile
  const oct = contactStar(8, a, 67.5)
  // The square sits on its corner between four octagons.
  const small = contactStar(4, sq, 67.5, Math.PI / 4)
  const corners = [[0, 0], [tile, 0], [0, tile], [tile, tile]]
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern id={id} width={tile} height={tile} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth={weight} opacity={opacity}>
            <path d={oct} transform={`translate(${a} ${a})`} />
            <path d={star(8, 3, a * 0.36, Math.PI / 8)} transform={`translate(${a} ${a})`} />
            {corners.map(([x, y]) => <path key={`${x}-${y}`} d={small} transform={`translate(${x} ${y})`} />)}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/** Concentric sixteen-fold medallion. Paths carry pathLength for drawing. */
export function Rosette({ r = 100, color = 'var(--gold)', weight = 1, n = 16 }: { r?: number; color?: string; weight?: number; n?: number }) {
  const p = { fill: 'none', stroke: color, strokeWidth: weight, pathLength: 1, className: 'stem' }
  return (
    <g>
      <path {...p} d={star(n, 6, r)} />
      <path {...p} d={star(n, 4, r)} />
      <path {...p} d={ngon(n, r)} />
      <path {...p} d={star(n / 2, 3, r * 0.52, Math.PI / 8)} />
      <path {...p} d={ngon(n / 2, r * 0.52, Math.PI / 8)} />
      <path {...p} d={star(n / 2, 3, r * 0.26)} />
      <circle {...p} r={r * 1.05} />
      <circle {...p} r={r * 1.1} />
    </g>
  )
}

/** A word in Urdu, as accurately shaped Nastaliq outlines. */
export function Urdu({ word, label, className }: { word: keyof typeof urdu; label?: string; className?: string }) {
  const g = urdu[word]
  return (
    <svg className={className} viewBox={g.box} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <path className="ink" d={g.d} fill="currentColor" />
    </svg>
  )
}

/** Hairline with a small star at its centre. */
export function Rule({ className = '' }: { className?: string }) {
  return (
    <svg className={`rule ${className}`} viewBox="-120 -10 240 20" aria-hidden="true">
      <path d="M-120 0H-16M16 0H120" stroke="var(--gold)" strokeWidth="1" />
      <path d={star(8, 3, 8)} fill="none" stroke="var(--gold)" strokeWidth="1" />
      <circle r="1.6" fill="var(--gold)" />
    </svg>
  )
}

/** Utsav, written as a single pen would: three strokes and a flourish. */
export function Signature({ className }: { className?: string }) {
  const strokes = [
    'M12 26C22 10 34 14 28 36C22 58 18 78 32 80C50 82 62 50 70 22C62 52 58 76 68 79C78 81 86 66 92 52',
    'M104 14C98 36 88 66 95 77C102 84 114 66 122 55C126 50 129 47 130 51C132 60 141 66 136 75C131 83 119 80 118 75',
    'M136 75C148 76 154 56 168 53C156 50 145 66 150 76C156 84 168 68 172 54C168 70 168 79 176 78C186 76 190 62 194 52C194 64 195 74 200 78C210 72 214 60 216 50C222 58 234 54 246 48',
    'M84 38C98 35 112 33 128 29',
    'M34 102C90 90 170 90 236 96C200 94 150 98 118 106',
  ]
  return (
    <svg className={className} viewBox="0 0 256 116" role="img" aria-label="Utsav">
      {strokes.map((d, i) => (
        <path key={i} className="pen" pathLength={1} d={d} fill="none" stroke="currentColor"
          strokeWidth={i === 4 ? 1.4 : 2.6} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  )
}
