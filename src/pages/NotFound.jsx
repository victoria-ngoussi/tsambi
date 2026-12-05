import { Link } from 'react-router-dom'
import Strings from '../components/ui/Strings'

export default function NotFound() {
  return (
    <div className="page container" style={{ textAlign: 'center', paddingBottom: 40 }}>
      <span className="eyebrow">404</span>
      <h1 style={{ fontSize: 'clamp(2.4rem,6vw,4.5rem)', margin: '18px 0' }}>Corde cassée</h1>
      <p className="muted">Cette page n'existe pas — ou plus.</p>
      <div style={{ maxWidth: 360, margin: '24px auto' }}><Strings /></div>
      <Link to="/" className="btn btn-primary">Retour à l'accueil</Link>
    </div>
  )
}
