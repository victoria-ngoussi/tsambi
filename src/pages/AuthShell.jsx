import Sleeve from '../components/ui/Sleeve'
import Strings from '../components/ui/Strings'
import styles from './Auth.module.css'

/** Mise en page partagée Login / Register : la pochette Tsambi à gauche, le formulaire à droite. */
export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className={`page container ${styles.wrap}`}>
      <aside className={styles.side}>
        <Sleeve seed={7} motif={0} title="Tsambi" sub="Chaque corde a sa voix" cat={false} className={styles.sleeve} />
        <p className="type muted">Ensemble, elles font l'Afrique. Le tsambi est un instrument à cordes du peuple Lumbu, au Gabon.</p>
        <Strings />
      </aside>
      <div className={styles.main}>
        <h1>{title}</h1>
        <p className="muted">{subtitle}</p>
        {children}
      </div>
    </div>
  )
}
