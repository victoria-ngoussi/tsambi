import { useId } from 'react'
import { TSAMBI_NOTES, pluck } from '../../lib/pluck'
import styles from './Logo.module.css'

/** Arc de tsambi + 5 cordes ; la corde centrale brille. */
export function LogoMark({ size = 38 }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className={styles.mark}>
      <defs>
        <linearGradient id={`bg${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0a1840" />
          <stop offset=".55" stopColor="#1a4adf" />
          <stop offset="1" stopColor="#00c2ff" />
        </linearGradient>
        <filter id={`glow${uid}`} x="-200%" y="-50%" width="500%" height="200%">
          <feGaussianBlur stdDeviation="1.4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect width="40" height="40" rx="10" fill={`url(#bg${uid})`} />
      <path d="M9 30 Q20 4 31 30" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      <g stroke="#fff" strokeLinecap="round">
        <line x1="13" y1="28" x2="13" y2="17" strokeOpacity=".5" />
        <line x1="16.5" y1="29" x2="16.5" y2="12.5" strokeOpacity=".72" />
        <line x1="20" y1="29.5" x2="20" y2="11" stroke="#bff3ff" strokeWidth="1.7" filter={`url(#glow${uid})`} className={styles.center} />
        <line x1="23.5" y1="29" x2="23.5" y2="12.5" strokeOpacity=".72" />
        <line x1="27" y1="28" x2="27" y2="17" strokeOpacity=".5" />
      </g>
    </svg>
  )
}

export default function Logo({ size = 38 }) {
  return (
    <span className={styles.logo} onPointerEnter={() => pluck(TSAMBI_NOTES[3], 0.5)}>
      <LogoMark size={size} />
      <span className={styles.word}>Tsa<span className="grad-text">mbi</span></span>
    </span>
  )
}
