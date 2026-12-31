export type Pt = [number, number]
/** A cubic curve: start, two handles, end. */
export type Curve = [Pt, Pt, Pt, Pt]

const r = (n: number) => Math.round(n * 10) / 10

export const curvePath = ([a, b, c, d]: Curve) => `M${a} C${b} ${c} ${d}`

export function pointOn([a, b, c, d]: Curve, t: number) {
  const u = 1 - t
  const at = (i: 0 | 1) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]
  const dv = (i: 0 | 1) => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i])
  return { x: r(at(0)), y: r(at(1)), angle: r((Math.atan2(dv(1), dv(0)) * 180) / Math.PI) }
}

/** Leaf growing along +x from its base at 0,0. `w` is the half-width ratio. */
export const leaf = (l: number, w = 0.22) =>
  `M0 0C${r(l * 0.2)} ${r(-l * w)} ${r(l * 0.62)} ${r(-l * w * 1.15)} ${r(l)} 0C${r(l * 0.68)} ${r(l * w * 0.75)} ${r(l * 0.25)} ${r(l * w * 0.8)} 0 0Z`

/** Small seeded generator so every drawing is identical on every visit. */
export function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

const polar = (radius: number, a: number): Pt => [r(radius * Math.cos(a)), r(radius * Math.sin(a))]
const poly = (pts: Pt[]) => `M${pts.join('L')}Z`

/** {n/k} star outline of a given outer radius. */
export function star(n: number, k: number, radius: number, rot = 0) {
  const inner = (radius * Math.cos((Math.PI * k) / n)) / Math.cos((Math.PI * (k - 1)) / n)
  return poly(
    Array.from({ length: n * 2 }, (_, i) => polar(i % 2 ? inner : radius, rot + (i * Math.PI) / n)),
  )
}

export const ngon = (n: number, radius: number, rot = 0) =>
  poly(Array.from({ length: n }, (_, i) => polar(radius, rot + (i * 2 * Math.PI) / n)))

/**
 * "Polygons in contact": the traditional construction in which lines leave the
 * midpoint of every tile edge at a fixed angle and meet inside the tile.
 */
export function contactStar(n: number, apothem: number, theta: number, rot = 0): string {
  const half = Math.PI / n
  const th = (theta * Math.PI) / 180
  const t = (apothem * Math.tan(half)) / (Math.cos(th) + Math.sin(th) * Math.tan(half))
  const inner = Math.hypot(apothem - t * Math.sin(th), t * Math.cos(th))
  return poly(
    Array.from({ length: n * 2 }, (_, i) => polar(i % 2 ? inner : apothem, rot + i * half)),
  )
}

/** A cusped (multifoil) arch: scalloped shoulders rising to an ogee point. */
export function cuspedArch(w: number, h: number, spring: number, foils = 3) {
  const half = w / 2
  const left: Pt[] = Array.from({ length: foils + 1 }, (_, i) => {
    const a = (i / foils) * 1.02
    return [r(half * (1 - Math.cos(a)) * 1.25), r(spring * (1 - 0.86 * Math.sin(a)))]
  })
  const right = left.map(([x, y]) => [r(w - x), y] as Pt).reverse()
  const scallop = (p: Pt, q: Pt) => {
    const d = Math.hypot(q[0] - p[0], q[1] - p[1])
    return `A${r(d * 0.66)} ${r(d * 0.66)} 0 0 1 ${q}`
  }
  const [sx, sy] = left[foils]
  let d = `M0 ${h}L${left[0]}`
  for (let i = 1; i <= foils; i++) d += scallop(left[i - 1], left[i])
  d += `C${r(sx + (half - sx) * 0.3)} ${r(sy * 0.42)} ${r(half * 0.94)} ${r(sy * 0.55)} ${half} 0`
  d += `C${r(half * 1.06)} ${r(sy * 0.55)} ${r(w - sx - (half - sx) * 0.3)} ${r(sy * 0.42)} ${right[0]}`
  for (let i = 1; i <= foils; i++) d += scallop(right[i - 1], right[i])
  return `${d}L${w} ${h}Z`
}
