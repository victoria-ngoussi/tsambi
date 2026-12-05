/**
 * Cordes pincées synthétisées dans le navigateur (algorithme Karplus-Strong).
 * Aucun fichier audio : chaque note est calculée une fois puis mise en cache.
 *
 * Les navigateurs bloquent le son tant que l'utilisateur n'a pas interagi :
 * l'AudioContext est donc créé au premier clic / touche, pas avant.
 */

// Gamme pentatonique mineure de la (accord grave → aigu) : 5 cordes du tsambi
export const TSAMBI_NOTES = [146.83, 164.81, 196.0, 220.0, 261.63]

const KEY = 'tsambi:sound'
let ctx = null
let master = null
let enabled = localStorage.getItem(KEY) !== 'off'
const cache = new Map()
const listeners = new Set()

function unlock() {
  if (ctx) { ctx.resume(); return }
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return
  ctx = new AC()
  master = ctx.createGain()
  master.gain.value = 0.32
  const lp = ctx.createBiquadFilter()
  lp.type = 'lowpass'; lp.frequency.value = 3200
  master.connect(lp).connect(ctx.destination)
}
;['pointerdown', 'keydown'].forEach((e) => window.addEventListener(e, unlock, { once: true, passive: true }))

function buffer(freq) {
  if (cache.has(freq)) return cache.get(freq)
  const sr = ctx.sampleRate
  const len = Math.floor(sr * 2.2)
  const N = Math.round(sr / freq)
  const buf = ctx.createBuffer(1, len, sr)
  const out = buf.getChannelData(0)
  const ring = new Float32Array(N)
  for (let i = 0; i < N; i++) ring[i] = Math.random() * 2 - 1
  // un peu de « corps » : le bruit initial est légèrement filtré
  for (let i = 1; i < N; i++) ring[i] = (ring[i] + ring[i - 1]) * 0.5
  let p = 0
  for (let i = 0; i < len; i++) {
    const nx = (p + 1) % N
    out[i] = ring[p]
    ring[p] = 0.4985 * (ring[p] + ring[nx])
    p = nx
  }
  cache.set(freq, buf)
  return buf
}

/** Pince une corde. `velocity` entre 0 et 1. */
export function pluck(freq, velocity = 0.7) {
  if (!enabled || !ctx || ctx.state !== 'running') return
  const src = ctx.createBufferSource()
  src.buffer = buffer(freq)
  const g = ctx.createGain()
  g.gain.value = 0.25 + velocity * 0.75
  const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null
  if (pan) { pan.pan.value = (Math.random() - 0.5) * 0.5; src.connect(g).connect(pan).connect(master) }
  else src.connect(g).connect(master)
  src.start()
}

/** Accord : les cordes pincées l'une après l'autre, comme un balayage. */
export function strum(notes = TSAMBI_NOTES, gap = 55) {
  notes.forEach((f, i) => setTimeout(() => pluck(f, 0.55), i * gap))
}

export const isSoundOn = () => enabled
export function setSound(on) {
  enabled = on
  localStorage.setItem(KEY, on ? 'on' : 'off')
  listeners.forEach((l) => l(on))
  if (on) { unlock(); setTimeout(() => strum(), 60) }
}
export function onSoundChange(fn) { listeners.add(fn); return () => listeners.delete(fn) }
