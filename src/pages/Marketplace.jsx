import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { LayoutGrid, List, Pause, Play, RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import { ARTISTS, BEATS, CATEGORIES, KEYS, TIME_SIGS } from '../data/mock'
import { usePlayer } from '../context/PlayerContext'
import MiniWave from '../components/ui/MiniWave'
import BeatsTable from '../components/ui/BeatsTable'
import styles from './Marketplace.module.css'

const EMPTY = { category: '', genre: '', bpmFrom: '', bpmTo: '', key: '', sig: '', user: '', keywords: '' }
const GENRES_IN_DATA = [...new Set(BEATS.map((b) => b.tag))]

export default function Marketplace() {
  const [q, setQ] = useState('')
  const [f, setF] = useState(EMPTY)
  const [advanced, setAdvanced] = useState(true)
  const [view, setView] = useState('grid')
  const { play, isPlaying } = usePlayer()

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }))
  const activeCount = Object.values(f).filter(Boolean).length

  const results = useMemo(() => {
    const qq = q.trim().toLowerCase()
    const kw = f.keywords.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return BEATS.filter((b) => {
      const hay = `${b.title} ${b.artist} ${b.tag} ${b.category}`.toLowerCase()
      if (qq && !hay.includes(qq)) return false
      if (f.category && b.category !== f.category) return false
      if (f.genre && b.tag !== f.genre) return false
      if (f.bpmFrom && b.bpm < Number(f.bpmFrom)) return false
      if (f.bpmTo && b.bpm > Number(f.bpmTo)) return false
      if (f.key && b.key !== f.key) return false
      if (f.sig && b.sig !== f.sig) return false
      if (f.user && b.artistId !== Number(f.user)) return false
      if (kw.length && !kw.every((w) => hay.includes(w))) return false
      return true
    })
  }, [q, f])

  return (
    <div className="page container">
      <header className={styles.head}>
        <span className="eyebrow">Beats · samples · kits · packs</span>
        <h1>Marketplace</h1>
      </header>

      <div className={styles.searchRow}>
        <label className={styles.search}>
          <Search size={20} aria-hidden="true" />
          <input className="input" placeholder="Un titre, un artiste, un genre…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Recherche" />
        </label>
        <button className={`btn btn-ghost ${advanced ? styles.advOn : ''}`} onClick={() => setAdvanced((a) => !a)} aria-expanded={advanced} aria-controls="adv">
          <SlidersHorizontal size={16} /> Recherche avancée {activeCount > 0 && <span className={styles.badge}>{activeCount}</span>}
        </button>
      </div>

      <div className={styles.cats}>
        {['', ...CATEGORIES].map((c) => (
          <button key={c || 'all'} className={f.category === c ? styles.catOn : ''} onClick={() => setF((s) => ({ ...s, category: c }))}>
            {c || 'tout'}
          </button>
        ))}
      </div>

      {advanced && (
        <form id="adv" className={styles.adv} onSubmit={(e) => e.preventDefault()}>
          <div className={styles.advTitle}>
            <h3>Advanced Search</h3>
            <button type="button" className={styles.reset} onClick={() => setF(EMPTY)}><RotateCcw size={13} /> Réinitialiser</button>
          </div>
          <div className={styles.advGrid}>
            <Field label="Category">
              <select className="input" value={f.category} onChange={set('category')}>
                <option value="">Toutes</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Genre">
              <select className="input" value={f.genre} onChange={set('genre')}>
                <option value="">Tous</option>
                {GENRES_IN_DATA.map((g) => <option key={g}>{g}</option>)}
              </select>
            </Field>
            <Field label="BPM">
              <div className={styles.bpm}>
                <input className="input" type="number" min="40" max="220" placeholder="from" value={f.bpmFrom} onChange={set('bpmFrom')} aria-label="BPM minimum" />
                <span>—</span>
                <input className="input" type="number" min="40" max="220" placeholder="to" value={f.bpmTo} onChange={set('bpmTo')} aria-label="BPM maximum" />
              </div>
            </Field>
            <Field label="Key">
              <select className="input" value={f.key} onChange={set('key')}>
                <option value="">Toutes</option>
                {KEYS.map((k) => <option key={k}>{k}</option>)}
              </select>
            </Field>
            <Field label="Time Sig">
              <select className="input" value={f.sig} onChange={set('sig')}>
                <option value="">Toutes</option>
                {TIME_SIGS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="User">
              <select className="input" value={f.user} onChange={set('user')}>
                <option value="">Tous</option>
                {ARTISTS.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </Field>
            <Field label="Keywords" wide>
              <input className="input" placeholder="ex. dark 808 nuit" value={f.keywords} onChange={set('keywords')} />
            </Field>
          </div>
        </form>
      )}

      <div className={styles.resultsBar}>
        <p><strong>{results.length}</strong> résultat{results.length > 1 ? 's' : ''}</p>
        <div className={styles.views} role="radiogroup" aria-label="Affichage">
          <button role="radio" aria-checked={view === 'grid'} className={view === 'grid' ? styles.viewOn : ''} onClick={() => setView('grid')} aria-label="Grille"><LayoutGrid size={16} /></button>
          <button role="radio" aria-checked={view === 'list'} className={view === 'list' ? styles.viewOn : ''} onClick={() => setView('list')} aria-label="Liste"><List size={16} /></button>
        </div>
      </div>

      {results.length === 0 ? (
        <div className={styles.empty}>Aucun son ne correspond à ces filtres. <button onClick={() => { setF(EMPTY); setQ('') }}>Tout effacer</button></div>
      ) : view === 'list' ? (
        <BeatsTable beats={results} />
      ) : (
        <div className={styles.grid}>
          {results.map((b) => {
            const on = isPlaying(b.id)
            return (
              <article key={b.id} className={styles.card} style={{ '--c': b.waveColor }}>
                <div className={styles.cover}>
                  <span className={styles.emoji}>{b.emoji}</span>
                  <span className={`tag ${styles.cat}`}>{b.category}</span>
                  <button className={`play-btn ${on ? 'is-on' : ''} ${styles.play}`} onClick={() => play(b)} aria-label={on ? `Pause ${b.title}` : `Écouter ${b.title}`}>
                    {on ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" style={{ marginLeft: 2 }} />}
                  </button>
                </div>
                <div className={styles.body}>
                  <Link to={`/beat/${b.id}`} className={styles.title}>{b.title}</Link>
                  <Link to={`/artist/${b.artistId}`} className={styles.artist}>{b.artist}</Link>
                  <MiniWave seed={b.id * 3.7} color={b.waveColor} bars={36} height={24} style={{ marginTop: 12 }} />
                  <div className={styles.specs}>
                    <span>{b.bpm} BPM</span><span>{b.key}</span><span>{b.sig}</span>
                  </div>
                  <div className={styles.foot}>
                    <span className="tag">{b.tag}</span>
                    <strong className={b.price ? '' : styles.free}>{b.price ? `${b.price} €` : 'Gratuit'}</strong>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

function Field({ label, wide, children }) {
  return (
    <div className={`field ${wide ? styles.wide : ''}`}>
      <label>{label}</label>
      {children}
    </div>
  )
}
