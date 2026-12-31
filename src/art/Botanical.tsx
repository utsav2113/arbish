import type { ReactNode } from 'react'
import { curvePath, leaf, pointOn, type Curve } from './geometry'

const PETAL = 'M0 0C-9 -6 -11 -20 0 -30C11 -20 9 -6 0 0Z'

/** Five-petalled jasmine, the flower that recurs through the whole book. */
export function Jasmine({ x = 0, y = 0, s = 1, rot = 0, fill = 'var(--cream)', line = 'var(--sage)' }: {
  x?: number; y?: number; s?: number; rot?: number; fill?: string; line?: string
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <g className="petal">
        {[0, 72, 144, 216, 288].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d={PETAL} fill={fill} stroke={line} strokeWidth={0.9 / Math.max(s, 0.6)} />
            <path d="M0 -5V-19" stroke={line} strokeWidth=".7" opacity=".6" fill="none" />
          </g>
        ))}
        <circle r="3.6" fill="var(--gold)" />
        <circle r="1.4" fill="var(--cream)" />
      </g>
    </g>
  )
}

export function Bud({ x, y, rot, s = 1, fill = 'var(--cream)', line = 'var(--sage)' }: { x: number; y: number; rot: number; s?: number; fill?: string; line?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <g className="petal">
        <path d="M0 0C6 -7 18 -7 25 0C18 6 6 6 0 0Z" fill={fill} stroke={line} strokeWidth=".9" />
        <path d="M0 0C5 -4 9 -4 11 -1M0 0C5 4 9 3 11 1" stroke={line} strokeWidth="1.4" fill="none" />
      </g>
    </g>
  )
}

/** A stem along a curve, with paired leaves that taper toward the tip. */
export function Sprig({ curve, leaves = 7, size = 34, spread = 48, width = 0.24, from = 0.14, to = 0.96, color = 'var(--sage)', alt, stem, weight = 1.6, tip }: {
  curve: Curve; leaves?: number; size?: number; spread?: number; width?: number; from?: number; to?: number
  color?: string; alt?: string; stem?: string; weight?: number; tip?: ReactNode
}) {
  return (
    <g>
      <path className="stem" pathLength={1} d={curvePath(curve)} fill="none" stroke={stem ?? color} strokeWidth={weight} />
      {Array.from({ length: leaves }, (_, i) => {
        const t = from + ((to - from) * i) / Math.max(1, leaves - 1)
        const p = pointOn(curve, t)
        const side = i % 2 ? 1 : -1
        const l = size * (1 - 0.45 * t)
        const last = i === leaves - 1 && !tip
        return (
          <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.angle + (last ? 0 : side * spread)})`}>
            <g className="leaf">
              <path d={leaf(l, width)} fill={i % 3 === 1 && alt ? alt : color} />
              <path d={`M2 0L${l * 0.8} 0`} stroke="var(--cream)" strokeWidth=".6" opacity=".45" />
            </g>
          </g>
        )
      })}
      {tip}
    </g>
  )
}

/** A spray for page corners, drawn from the bottom-left at 0,0 upward. */
export function CornerSpray({ dark = false }: { dark?: boolean }) {
  const a = dark ? 'var(--forest)' : 'var(--sage)'
  const b = dark ? 'var(--sage)' : 'var(--olive)'
  return (
    <g>
      <Sprig curve={[[0, 0], [40, -60], [40, -150], [110, -220]]} leaves={11} size={46} color={a} alt={b} />
      <Sprig curve={[[0, 0], [70, -30], [150, -20], [230, -70]]} leaves={11} size={42} color={b} alt={a} />
      <Sprig curve={[[0, 0], [50, -50], [90, -70], [150, -140]]} leaves={7} size={32} color={a} />
      <Jasmine x={52} y={-52} s={1.05} rot={12} />
      <Jasmine x={104} y={-96} s={0.75} rot={40} />
      <Jasmine x={98} y={-34} s={0.62} rot={-20} />
      <Bud x={150} y={-140} rot={-48} s={0.9} />
    </g>
  )
}
