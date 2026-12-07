import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { ARTISTS } from '../data/mock'
import Sleeve, { seedFor } from '../components/ui/Sleeve'
import styles from './Artists.module.css'

const FILTERS = [
  { id: 'all', label: 'Tous' },
  { id: 'Beatmaker', label: 'Beatmakers' },
  { id: 'Chanteur', label: 'Chanteurs et chanteuses' },
]

export default function Artists() {
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')

  const list = useMemo(() => ARTISTS.filter((a) => {
    const okType = filter === 'all' || (filter === 'Beatmaker' ? a.type === 'Beatmaker' : a.type !== 'Beatmaker')
    const s = q.trim().toLowerCase()
    const okQ = !s || a.name.toLowerCase().includes(s) || a.city.toLowerCase().includes(s)
    return okType && okQ
  }), [q, filter])

  return (
    <div className="page container">
      <header className="page-head">
        <h1>Les artistes</h1>
        <p>Beatmakers et voix du continent et de la diaspora. Écoutez leurs sons, puis écrivez-leur directement.</p>
      </header>

      <div className={styles.toolbar}>
        <div className="dividers" role="radiogroup" aria-label="Type d'artiste">
          {FILTERS.map((f) => (
            <button key={f.id} role="radio" aria-checked={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
          ))}
        </div>
        <label className={styles.search}>
          <Search size={18} aria-hidden="true" />
          <input className="input" placeholder="Un nom, une ville…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Rechercher un artiste" />
        </label>
      </div>

      {list.length === 0 ? (
        <p className="empty">Aucun artiste ne correspond. Essayez un autre nom ou une autre ville.</p>
      ) : (
        <div className={styles.grid}>
          {list.map((a) => (
            <Link key={a.id} to={`/artist/${a.id}`} className={styles.item}>
              <Sleeve seed={seedFor.artist(a)} title={a.name} sub={a.city} className={styles.sleeve} />
              <span className={styles.name}>{a.name}</span>
              <span className="type muted">{a.type} · {a.city}</span>
              <span className="type faint">{a.plays} écoutes · {a.followers} abonnés</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
