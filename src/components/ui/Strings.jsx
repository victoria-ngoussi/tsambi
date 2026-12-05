import { useRef } from 'react'
import { TSAMBI_NOTES, pluck } from '../../lib/pluck'
import styles from './Strings.module.css'

/**
 * Les 5 cordes du tsambi. Chaque corde vibre et sonne quand on la frôle :
 * on peut littéralement « jouer » en passant la souris dessus.
 */
export default function Strings({ className = '' }) {
  const lines = useRef([])

  const play = (i) => {
    const el = lines.current[i]
    if (!el) return
    el.classList.remove(styles.hit)
    void el.offsetWidth // relance l'animation
    el.classList.add(styles.hit)
    pluck(TSAMBI_NOTES[4 - i])
  }

  return (
    <div className={`${styles.strings} ${className}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className={styles.zone} onPointerEnter={() => play(i)} onPointerDown={() => play(i)}>
          <span ref={(el) => (lines.current[i] = el)} className={`${styles.line} ${i === 2 ? styles.center : ''}`} />
        </span>
      ))}
    </div>
  )
}
