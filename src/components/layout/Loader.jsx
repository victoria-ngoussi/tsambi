import { useEffect, useState } from 'react'
import { LogoMark } from '../ui/Logo'
import styles from './Loader.module.css'

const DURATION = 2500
const STRINGS = 5
const STEP = 380 // une corde s'accorde toutes les 380 ms

/** Écran d'accueil : les 5 cordes s'accordent l'une après l'autre. */
export default function Loader({ onDone }) {
  const [tuned, setTuned] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const timers = []
    for (let i = 1; i <= STRINGS; i++) timers.push(setTimeout(() => setTuned(i), 260 + i * STEP))
    timers.push(setTimeout(() => setLeaving(true), DURATION))
    timers.push(setTimeout(() => onDone?.(), DURATION + 700))
    return () => timers.forEach(clearTimeout)
  }, [onDone])

  return (
    <div className={`${styles.loader} ${leaving ? styles.out : ''}`} role="status" aria-label="Chargement de Tsambi">
      <div className={styles.inner}>
        <LogoMark size={64} />
        <p className={styles.word}>Tsa<span className="grad-text">mbi</span></p>
        <div className={styles.strings} aria-hidden="true">
          {Array.from({ length: STRINGS }, (_, i) => (
            <span key={i} className={`${styles.string} ${i < tuned ? styles.tuned : ''} ${i === 2 ? styles.center : ''}`}>
              <i style={{ animationDelay: `${i * 0.07}s` }} />
            </span>
          ))}
        </div>
        <p className={styles.hint}>
          {tuned < STRINGS ? `Accordage des cordes · ${tuned}/${STRINGS}` : 'Toutes les cordes de l’Afrique'}
        </p>
      </div>
    </div>
  )
}
