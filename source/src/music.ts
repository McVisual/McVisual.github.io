// Small original background loops, synthesized live with the Web Audio API.
// No audio files and no licensed music: every post gets its own chord loop,
// tempo and sound, generated from the settings in content.ts.

export type Track = {
  bpm: number
  root: number // MIDI note of the key, e.g. 57 = A3
  mode: 'major' | 'minor' | 'dorian'
  chords: number[] // scale degrees, one per bar (0 = I, 4 = V, 5 = vi ...)
  arp: number[] // chord-tone index per 8th note, -1 = rest
  lead: OscillatorType
  drums: 'none' | 'soft' | 'beat'
}

const SCALES: Record<Track['mode'], number[]> = {
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
}

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

function chordNotes(track: Track, degree: number) {
  const scale = SCALES[track.mode]
  return [0, 2, 4, 6].map((step) => {
    const d = degree + step
    return track.root + scale[d % 7] + 12 * Math.floor(d / 7)
  })
}

class LoopPlayer {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private noise: AudioBuffer | null = null
  private track: Track | null = null
  private timer = 0
  private step = 0
  private nextTime = 0
  playing = false

  private setup() {
    if (this.ctx) return this.ctx
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new Ctx()
    const comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -18
    comp.ratio.value = 4
    const master = ctx.createGain()
    master.gain.value = 0
    master.connect(comp).connect(ctx.destination)
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    this.ctx = ctx
    this.master = master
    this.noise = buffer
    return ctx
  }

  /** Call from a click or key handler: browsers only allow sound after a gesture. */
  async play(track: Track) {
    const ctx = this.setup()
    await ctx.resume()
    this.playing = true
    this.switchTo(track)
    this.master!.gain.cancelScheduledValues(ctx.currentTime)
    this.master!.gain.setTargetAtTime(0.22, ctx.currentTime, 0.4)
    if (!this.timer) this.timer = window.setInterval(() => this.schedule(), 25)
  }

  switchTo(track: Track) {
    if (!this.ctx || this.track === track) return
    this.track = track
    this.step = 0
    this.nextTime = this.ctx.currentTime + 0.08
  }

  stop() {
    if (!this.ctx || !this.master) return
    this.playing = false
    const ctx = this.ctx
    this.master.gain.cancelScheduledValues(ctx.currentTime)
    this.master.gain.setTargetAtTime(0, ctx.currentTime, 0.15)
    window.clearInterval(this.timer)
    this.timer = 0
    window.setTimeout(() => {
      if (!this.playing) ctx.suspend()
    }, 700)
  }

  private schedule() {
    const ctx = this.ctx
    const t = this.track
    if (!ctx || !t) return
    const sixteenth = 60 / t.bpm / 4
    while (this.nextTime < ctx.currentTime + 0.12) {
      this.playStep(t, this.step, this.nextTime, sixteenth)
      this.step = (this.step + 1) % (16 * t.chords.length)
      this.nextTime += sixteenth
    }
  }

  private playStep(t: Track, step: number, time: number, sixteenth: number) {
    const bar = Math.floor(step / 16)
    const inBar = step % 16
    const chord = chordNotes(t, t.chords[bar])

    if (inBar === 0) {
      chord.slice(0, 3).forEach((n) => this.pad(hz(n - 12), time, sixteenth * 16))
      this.bass(hz(chord[0] - 24), time, sixteenth * 7)
    }
    if (inBar === 8) this.bass(hz(chord[0] - 24), time, sixteenth * 6)

    if (inBar % 2 === 0) {
      const idx = t.arp[(inBar / 2) % t.arp.length]
      if (idx >= 0) this.pluck(hz(chord[idx % chord.length] + (idx >= chord.length ? 12 : 0)), time, t.lead)
    }

    if (t.drums !== 'none') {
      if (inBar === 0 || (t.drums === 'beat' && inBar === 8)) this.kick(time)
      if (t.drums === 'beat' && (inBar === 4 || inBar === 12)) this.snare(time)
      if (inBar % 4 === 2) this.hat(time, t.drums === 'beat' ? 0.05 : 0.03)
    }
  }

  private voice(freq: number, type: OscillatorType, time: number, attack: number, hold: number, release: number, level: number, cutoff: number) {
    const ctx = this.ctx!
    const osc = ctx.createOscillator()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.value = freq
    filter.type = 'lowpass'
    filter.frequency.value = cutoff
    gain.gain.setValueAtTime(0, time)
    gain.gain.linearRampToValueAtTime(level, time + attack)
    gain.gain.setTargetAtTime(0, time + attack + hold, release)
    osc.connect(filter).connect(gain).connect(this.master!)
    osc.start(time)
    osc.stop(time + attack + hold + release * 6)
  }

  private pad(freq: number, time: number, length: number) {
    this.voice(freq, 'triangle', time, 0.25, length * 0.7, 0.4, 0.07, 1400)
    this.voice(freq * 1.004, 'sawtooth', time, 0.35, length * 0.6, 0.4, 0.018, 900)
  }

  private bass(freq: number, time: number, length: number) {
    this.voice(freq, 'sine', time, 0.01, length * 0.5, 0.12, 0.16, 600)
  }

  private pluck(freq: number, time: number, type: OscillatorType) {
    this.voice(freq, type, time, 0.005, 0.03, 0.12, type === 'square' || type === 'sawtooth' ? 0.035 : 0.07, 2600)
  }

  private kick(time: number) {
    const ctx = this.ctx!
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.frequency.setValueAtTime(130, time)
    osc.frequency.exponentialRampToValueAtTime(45, time + 0.12)
    gain.gain.setValueAtTime(0.32, time)
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25)
    osc.connect(gain).connect(this.master!)
    osc.start(time)
    osc.stop(time + 0.3)
  }

  private noiseHit(time: number, level: number, freq: number, decay: number, type: BiquadFilterType) {
    const ctx = this.ctx!
    const src = ctx.createBufferSource()
    src.buffer = this.noise
    const filter = ctx.createBiquadFilter()
    filter.type = type
    filter.frequency.value = freq
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(level, time)
    gain.gain.exponentialRampToValueAtTime(0.001, time + decay)
    src.connect(filter).connect(gain).connect(this.master!)
    src.start(time)
    src.stop(time + decay + 0.05)
  }

  private hat(time: number, level: number) {
    this.noiseHit(time, level, 7000, 0.05, 'highpass')
  }

  private snare(time: number) {
    this.noiseHit(time, 0.08, 1800, 0.14, 'bandpass')
  }
}

export const player = new LoopPlayer()
