import styles from './Sleeve.module.css'

/**
 * Pochette générée, dans l'esprit des vinyles africains des années 70 :
 * deux ou trois encres en à-plat, un motif géométrique, le titre en capitales condensées.
 * Tout est déterminé par `seed` : un même son garde toujours la même pochette.
 */

const INK = '#1b1611', PAPER = '#ede3cd', VER = '#e2471f', MUS = '#eba825', FOR = '#22784a', COB = '#2c51a8', ROSE = '#ec8ca5'

export const PALETTES = [
  { bg: MUS, a: VER, b: INK, fg: INK },
  { bg: VER, a: MUS, b: INK, fg: PAPER },
  { bg: FOR, a: MUS, b: VER, fg: PAPER },
  { bg: COB, a: ROSE, b: MUS, fg: PAPER },
  { bg: PAPER, a: VER, b: COB, fg: INK },
  { bg: ROSE, a: FOR, b: VER, fg: INK },
  { bg: INK, a: MUS, b: VER, fg: PAPER },
]

/** Palette et motif d'une pochette. `accent` est la couleur à utiliser sur le fond du site. */
export function sleeveOf(seed) {
  const palette = PALETTES[seed % PALETTES.length]
  const motif = (seed * 5 + 2) % 6
  const accent = palette.bg === INK || palette.bg === PAPER ? palette.a : palette.bg
  return { palette, motif, accent }
}

// Seeds par type d'objet, pour que chaque artiste, son ou pack ait sa pochette
export const seedFor = {
  beat: (b) => b.id,
  artist: (a) => 100 + a.id,
  pack: (p) => 200 + p.id,
}

function Motif({ m, c }) {
  switch (m) {
    case 0: { // soleil rayonnant
      const rays = []
      for (let i = 0; i < 16; i++) {
        const a1 = Math.PI + (i / 16) * Math.PI, a2 = a1 + Math.PI / 32
        rays.push(`M50 108 L${50 + 170 * Math.cos(a1)} ${108 + 170 * Math.sin(a1)} L${50 + 170 * Math.cos(a2)} ${108 + 170 * Math.sin(a2)} Z`)
      }
      return <><path d={rays.join(' ')} fill={c.a} /><circle cx="50" cy="108" r="22" fill={c.b} /></>
    }
    case 1: // sillons concentriques
      return (
        <g>
          {[64, 54, 44, 34, 24].map((r, i) => <circle key={r} cx="74" cy="30" r={r} fill={i % 2 ? c.bg : c.a} />)}
          <circle cx="74" cy="30" r="11" fill={c.b} />
        </g>
      )
    case 2: // bandes horizontales
      return (
        <g>
          <circle cx="70" cy="40" r="20" fill={c.b} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x="0" y={66 + i * 8.5} width="100" height="5.5" fill={i % 2 ? c.b : c.a} />)}
        </g>
      )
    case 3: // soleil levant tranché
      return (
        <g>
          <circle cx="50" cy="78" r="38" fill={c.a} />
          {[52, 59, 65, 70, 74].map((y, i) => <rect key={y} x="0" y={y} width="100" height={1.4 + i * 0.5} fill={c.bg} />)}
          <rect x="0" y="78" width="100" height="22" fill={c.b} />
        </g>
      )
    case 4: // diagonale et disque
      return <><path d="M0 100 L100 34 L100 100 Z" fill={c.a} /><circle cx="30" cy="66" r="15" fill={c.b} /></>
    default: // les cordes du tsambi
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={14 + i * 15.5} y="0" width="8" height={[58, 74, 88, 74, 58][i]} fill={i === 2 ? c.b : c.a} />
          ))}
        </g>
      )
  }
}

// Les motifs 0, 2, 3, 5 laissent le haut libre pour le titre ; 1 et 4 le bas
const TITLE_TOP = [true, false, true, true, false, true]

export default function Sleeve({ seed = 1, title, sub, cat = true, bare = false, className = '', style, palette, motif, children }) {
  const s = sleeveOf(seed)
  const c = palette || s.palette
  const m = motif ?? s.motif
  const words = (title || '').toUpperCase().split(/\s+/).filter(Boolean)
  const longest = Math.max(1, ...words.map((w) => w.length))
  const fs = Math.min(21, 88 / (longest * 0.47))
  const top = TITLE_TOP[m]
  const y0 = top ? 8 + fs * 0.8 : 92 - (words.length - 1) * fs * 0.9 - (sub ? 7 : 0)

  return (
    <div className={`${styles.sleeve} ${className}`} style={{ background: c.bg, ...style }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Motif m={m} c={c} />
        {!bare && words.length > 0 && (
          <g className={styles.title} fontSize={fs}>
            {/* léger décalage de repérage, comme une impression offset un peu ratée */}
            {words.map((w, i) => <text key={`o${i}`} x="7.6" y={y0 + i * fs * 0.9 + 0.6} fill={c.a === c.fg ? c.b : c.a} opacity="0.85">{w}</text>)}
            {words.map((w, i) => <text key={i} x="7" y={y0 + i * fs * 0.9} fill={c.fg}>{w}</text>)}
          </g>
        )}
        {!bare && sub && (
          <text className={styles.sub} x="7" y={top ? y0 + (words.length - 1) * fs * 0.9 + 8 : 93} fill={c.fg}>{sub}</text>
        )}
        {!bare && cat && (
          <text className={styles.cat} x={top ? 7 : 93} y={top ? 95 : 8} textAnchor={top ? 'start' : 'end'} fill={c.fg}>TSB-{String(seed).padStart(3, '0')}</text>
        )}
      </svg>
      {children}
    </div>
  )
}
