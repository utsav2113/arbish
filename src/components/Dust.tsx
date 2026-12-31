import { useEffect, useRef } from 'react'
import { reducedMotion } from '../lib/motion'

/** Paper dust drifting through lamplight (Canvas 2D). Stops when not live. */
export default function Dust({ live, color = '199,170,120', count = 46 }: { live: boolean; color?: string; count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!
    const g = cv.getContext('2d')
    if (!g || !live || reducedMotion()) return
    let w = 0, h = 0, raf = 0
    const fit = () => {
      const dpr = Math.min(2, devicePixelRatio)
      w = cv.clientWidth; h = cv.clientHeight
      cv.width = w * dpr; cv.height = h * dpr
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    fit()
    const n = innerWidth < 700 ? count * 0.55 : count
    const motes = Array.from({ length: n }, () => ({
      x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.7, v: 0.006 + Math.random() * 0.014, p: Math.random() * 6.3,
    }))
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      g.clearRect(0, 0, w, h)
      for (const m of motes) {
        m.y -= m.v * dt
        if (m.y < -0.02) m.y = 1.02
        const x = (m.x + Math.sin(now / 5200 + m.p) * 0.016) * w
        g.fillStyle = `rgba(${color},${0.28 + 0.3 * Math.sin(now / 1700 + m.p)})`
        g.beginPath()
        g.arc(x, m.y * h, m.r, 0, 6.3)
        g.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const ro = new ResizeObserver(fit)
    ro.observe(cv)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [live, color, count])
  return <canvas ref={ref} className="dust" aria-hidden="true" />
}
