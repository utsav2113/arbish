/**
 * An original, generative piece: soft pads under a sparse plucked line,
 * synthesised in the browser. Nothing is downloaded and nothing plays until
 * the reader asks for it.
 */
const midi = (n: number) => 440 * 2 ** ((n - 69) / 12)
const CHORDS = [
  [50, 57, 62, 66], // D
  [47, 54, 62, 66], // Bm
  [43, 55, 59, 62], // G
  [45, 57, 61, 64], // A
]
const SCALE = [66, 69, 71, 74, 76, 78, 81]
const BAR = 7

class Music {
  private ctx?: AudioContext
  private out?: GainNode
  private timer = 0
  private stopTimer = 0
  private next = 0
  private bar = 0
  private step = 3

  private setup() {
    const ctx = new AudioContext()
    const out = ctx.createGain()
    out.gain.value = 0
    const wet = ctx.createConvolver()
    const len = ctx.sampleRate * 3.5
    const ir = ctx.createBuffer(2, len, ctx.sampleRate)
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c)
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3
    }
    wet.buffer = ir
    const wetGain = ctx.createGain()
    wetGain.gain.value = 0.35
    out.connect(ctx.destination)
    out.connect(wet).connect(wetGain).connect(ctx.destination)
    this.ctx = ctx
    this.out = out
  }

  private note(freq: number, at: number, dur: number, vol: number, attack: number, type: OscillatorType) {
    const ctx = this.ctx!
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    const f = ctx.createBiquadFilter()
    o.type = type
    o.frequency.value = freq
    f.type = 'lowpass'
    f.frequency.value = 1400
    g.gain.setValueAtTime(0, at)
    g.gain.linearRampToValueAtTime(vol, at + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur)
    o.connect(f).connect(g).connect(this.out!)
    o.start(at)
    o.stop(at + dur + 0.05)
  }

  private schedule = () => {
    const ctx = this.ctx!
    while (this.next < ctx.currentTime + 2) {
      const t = this.next
      CHORDS[this.bar % 4].forEach((n, i) => this.note(midi(n), t + i * 0.12, BAR + 2.5, 0.045, 2.2, 'triangle'))
      for (let b = 0; b < 7; b++) {
        if (b !== 0 && Math.random() < 0.45) continue
        this.step = Math.max(0, Math.min(SCALE.length - 1, this.step + Math.floor(Math.random() * 5) - 2))
        const f = midi(SCALE[this.step])
        const at = t + b + Math.random() * 0.05
        this.note(f, at, 3.2, 0.07, 0.008, 'sine')
        this.note(f * 2, at, 1.2, 0.014, 0.004, 'sine')
      }
      this.next += BAR
      this.bar++
    }
  }

  async play() {
    if (!this.ctx) this.setup()
    const ctx = this.ctx!
    clearTimeout(this.stopTimer)
    await ctx.resume()
    this.next = Math.max(this.next, ctx.currentTime + 0.1)
    this.out!.gain.setTargetAtTime(0.8, ctx.currentTime, 0.8)
    clearInterval(this.timer)
    this.schedule()
    this.timer = window.setInterval(this.schedule, 700)
  }

  pause() {
    if (!this.ctx) return
    clearInterval(this.timer)
    this.out!.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25)
    this.stopTimer = window.setTimeout(() => this.ctx!.suspend(), 1200)
  }
}

export const music = new Music()
