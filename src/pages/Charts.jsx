import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Play, Trophy } from 'lucide-react'
import { BEATS, artistById } from '../data/mock'
import { usePlayer } from '../context/PlayerContext'
import BeatsTable from '../components/ui/BeatsTable'
import styles from './Charts.module.css'

const TABS = ['Tous', ...new Set(BEATS.map((b) => b.tag))]
// Évolution simulée vs semaine précédente
const delta = (id) => [2, -1, 0, 3, -2, 1, 4, 0, -3][id % 9]

function weekLabel() {
  const d = new Date()
  const monday = new Date(d); monday.setDate(d.getDate() - ((d.getDay() + 6) % 7))
  const sunday = new Date(monday); sunday.setDate(monday.getDate() + 6)
  const f = (x) => x.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
  return `${f(monday)} → ${f(sunday)}`
}

export default function Charts() {
  const [tab, setTab] = useState('Tous')
  const { play } = usePlayer()

  const ranked = useMemo(
    () => BEATS.filter((b) => tab === 'Tous' || b.tag === tab).sort((a, b) => b.plays - a.plays),
    [tab],
  )
  const top = ranked[0]
  const topArtist = top && artistById(top.artistId)

  return (
    <div className="page container">
      <header className={styles.head}>
        <div>
          <span className="eyebrow">Classement hebdomadaire</span>
          <h1>Charts</h1>
        </div>
        <span className={styles.week}>{weekLabel()}</span>
      </header>

      <div className={styles.tabs} role="tablist" aria-label="Genres">
        {TABS.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? styles.on : ''} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>

      {top && (
        <section className={styles.top} style={{ '--c': top.waveColor }}>
          <span className={styles.rank}>#1</span>
          <div className={styles.topCover}>{top.emoji}</div>
          <div className={styles.topInfo}>
            <span className="tag tag-gold"><Trophy size={12} style={{ marginRight: 5 }} /> N°1 {tab === 'Tous' ? 'toutes catégories' : tab}</span>
            <h2>{top.title}</h2>
            <Link to={`/artist/${topArtist.id}`}>{topArtist.name}</Link>
            <p className="faint">{top.plays.toLocaleString('fr-FR')} écoutes cette semaine</p>
          </div>
          <button className="btn btn-primary" onClick={() => play(top)}><Play size={16} fill="currentColor" /> Écouter</button>
        </section>
      )}

      <BeatsTable key={tab} beats={ranked} rankDelta={ranked.map((b) => delta(b.id))} />
    </div>
  )
}
