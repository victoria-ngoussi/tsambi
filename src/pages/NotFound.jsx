import { Link } from 'react-router-dom'
import Strings from '../components/ui/Strings'

export default function NotFound() {
  return (
    <div className="page container" style={{ paddingBottom: 40 }}>
      <header className="page-head">
        <h1>Page introuvable</h1>
        <p>Cette page n'existe pas, ou plus. Une corde a dû casser en route.</p>
      </header>
      <div style={{ maxWidth: 360, margin: '28px 0' }}><Strings /></div>
      <Link to="/" className="btn btn-primary">Retour à l'accueil</Link>
    </div>
  )
}
