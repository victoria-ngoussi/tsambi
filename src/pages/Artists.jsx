import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { ARTISTS } from '../data/mock'
import MiniWave from '../components/ui/MiniWave'
import styles from './Artists.module.css'

const FILTERS = [
  { id: 'all', label: 'Tous' },
  { id: 'Beatmaker', label: 'Beatmakers' },
  { id: 'Chanteur', label: 'Chanteurs·euses' },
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
      <header className={styles.head}>
        <span className="eyebrow">Annuaire</span>
        <h1>Les artistes</h1>
        <p className="muted">Beatmakers et voix du continent et de la diaspora. Écoutez, puis écrivez-leur directement.</p>
      </header>

      <div className={styles.toolbar}>
        <label className={styles.search}>
          <Search size={18} aria-hidden="true" />
          <input className="input" placeholder="Rechercher un artiste, une ville…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Rechercher un artiste" />
        </label>
        <div className={styles.filters} role="radiogroup" aria-label="Type d'artiste">
          {FILTERS.map((f) => (
            <button key={f.id} role="radio" aria-checked={filter === f.id} className={filter === f.id ? styles.on : ''} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className={styles.count}>{list.length} artiste{list.length > 1 ? 's' : ''}</p>

      {list.length === 0 ? (
        <div className={styles.empty}>Aucun artiste ne correspond. Essayez un autre nom ou une autre ville.</div>
      ) : (
        <div className={styles.grid}>
          {list.map((a, i) => (
            <Link key={a.id} to={`/artist/${a.id}`} className={styles.card} style={{ '--g': a.gradient, animationDelay: `${i * 60}ms` }}>
              <span className="avatar" style={{ width: 72, height: 72, background: a.gradient, fontSize: '1.4rem' }}>{a.initials}</span>
              <h3>{a.name}</h3>
              <span className={`tag ${a.type === 'Beatmaker' ? 'tag-neon' : 'tag-gold'}`}>{a.type}</span>
              <p className="faint">{a.city}</p>
              <MiniWave seed={a.id * 5.1} color={a.waveColor} bars={30} height={26} />
              <div className={styles.meta}><span><strong>{a.plays}</strong> écoutes</span><span><strong>{a.followers}</strong> abonnés</span></div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
