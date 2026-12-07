import { TSAMBI_NOTES, pluck } from '../../lib/pluck'
import styles from './Logo.module.css'

/** L'arc du tsambi et ses 5 cordes, en deux encres. La corde du milieu est vermillon. */
export function LogoMark({ size = 36, bg = '#eba825', fg = '#1b1611' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="4" fill={bg} />
      <path d="M9 31 Q20 3 31 31" fill="none" stroke={fg} strokeWidth="3" strokeLinecap="square" />
      <g stroke={fg} strokeWidth="2">
        <line x1="13" y1="29" x2="13" y2="18" />
        <line x1="16.5" y1="30" x2="16.5" y2="13" />
        <line x1="23.5" y1="30" x2="23.5" y2="13" />
        <line x1="27" y1="29" x2="27" y2="18" />
      </g>
      <line x1="20" y1="30.5" x2="20" y2="11" stroke="#e2471f" strokeWidth="2.4" className={styles.center} />
    </svg>
  )
}

export default function Logo({ size = 36 }) {
  return (
    <span className={styles.logo} onPointerEnter={() => pluck(TSAMBI_NOTES[3], 0.5)}>
      <LogoMark size={size} />
      <span className={styles.word}>Tsambi</span>
    </span>
  )
}
