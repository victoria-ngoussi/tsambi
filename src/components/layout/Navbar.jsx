import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from '../ui/Logo'
import SoundToggle from '../ui/SoundToggle'
import { signOut, useUser } from '../../lib/session'
import styles from './Navbar.module.css'

const LINKS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/artists', label: 'Artistes' },
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/charts', label: 'Charts' },
  { to: '/dashboard', label: 'Studio' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const user = useUser()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" aria-label="Tsambi, accueil"><Logo size={34} /></Link>

        <nav className={`${styles.links} ${open ? styles.open : ''}`} aria-label="Navigation principale">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
              {l.label}
            </NavLink>
          ))}
          {user ? (
            <button className={`${styles.link} ${styles.mobileOnly}`} onClick={signOut}>Déconnexion</button>
          ) : (
            <>
              <Link to="/login" className={`${styles.link} ${styles.mobileOnly}`}>Connexion</Link>
              <Link to="/register" className={`${styles.link} ${styles.mobileOnly}`}>Rejoindre</Link>
            </>
          )}
        </nav>

        <div className={styles.actions}>
          <SoundToggle />
          {user ? (
            <>
              <Link to="/dashboard" className={styles.me} title="Mon studio">{user.name}</Link>
              <button className={styles.login} onClick={signOut}>Déconnexion</button>
            </>
          ) : (
            <>
              <Link to="/login" className={styles.login}>Connexion</Link>
              <Link to="/register" className={`btn btn-primary btn-sm ${styles.join}`}>Rejoindre</Link>
            </>
          )}
          <button className={styles.burger} onClick={() => setOpen((o) => !o)} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}
