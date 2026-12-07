import { sleeveOf } from './Sleeve'
import styles from './Vinyl.module.css'

/** Un 33 tours : sillons, étiquette aux couleurs de la pochette. Il tourne pendant la lecture. */
export default function Vinyl({ seed = 1, spinning = false, label, className = '', style }) {
  const { palette } = sleeveOf(seed)
  return (
    <div className={`${styles.vinyl} ${spinning ? styles.spin : ''} ${className}`} style={style} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="49.5" fill="#0d0b09" />
        {[46, 42, 38.5, 35, 31.5, 28].map((r) => (
          <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#2a241e" strokeWidth="0.35" />
        ))}
        {/* reflet fixe sur les sillons */}
        <path d="M50 4 A46 46 0 0 1 92 32" fill="none" stroke="#3b332b" strokeWidth="5" opacity="0.6" />
        <circle cx="50" cy="50" r="17" fill={palette.bg === '#1b1611' ? palette.a : palette.bg} />
        <circle cx="50" cy="50" r="17" fill="none" stroke={palette.b} strokeWidth="0.8" />
        {label && (
          <text x="50" y="45" textAnchor="middle" className={styles.label} fill={palette.fg === '#ede3cd' && palette.bg !== '#1b1611' ? palette.fg : '#1b1611'}>
            {label.toUpperCase().slice(0, 16)}
          </text>
        )}
        <circle cx="50" cy="50" r="1.6" fill="#0d0b09" />
      </svg>
    </div>
  )
}
