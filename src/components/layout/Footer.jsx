import { Link } from 'react-router-dom'
import Logo from '../ui/Logo'
import Strings from '../ui/Strings'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <Logo size={34} />
            <p className={styles.tag}>Toutes les cordes de l'Afrique.</p>
            <Strings className={styles.strings} />
          </div>
          <nav className={styles.cols} aria-label="Liens de pied de page">
            <div>
              <h4>Écouter</h4>
              <Link to="/artists">Artistes</Link>
              <Link to="/marketplace">Marketplace</Link>
              <Link to="/charts">Charts</Link>
            </div>
            <div>
              <h4>Créer</h4>
              <Link to="/register">Devenir artiste</Link>
              <Link to="/dashboard">Mon studio</Link>
              <Link to="/marketplace">Packs gratuits</Link>
            </div>
          </nav>
        </div>
        <p className={styles.copy}>© 2025 Tsambi · Dashmoonmadeit · Né au Gabon, fait pour le monde 🌍</p>
      </div>
    </footer>
  )
}
