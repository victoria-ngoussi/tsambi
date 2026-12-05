import { LogoMark } from '../components/ui/Logo'
import EqBars from '../components/ui/EqBars'
import styles from './Auth.module.css'

/** Mise en page partagée Login / Register. */
export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className={`page ${styles.wrap}`}>
      <div className={styles.card}>
        <div className={styles.side} aria-hidden="true">
          <LogoMark size={56} />
          <p className={styles.quote}>Chaque corde a sa voix. Ensemble, elles font l'Afrique.</p>
          <span className="faint" style={{ fontSize: '0.78rem' }}>Le tsambi, instrument à cordes du peuple Lumbu</span>
          <div className={styles.sideStrings}><i /><i /><i /><i /><i /></div>
          <EqBars height={22} />
        </div>
        <div className={styles.main}>
          <h1>{title}</h1>
          <p className="muted">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  )
}
