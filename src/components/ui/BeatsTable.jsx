import { Link } from 'react-router-dom'
import { Pause, Play } from 'lucide-react'
import { usePlayer } from '../../context/PlayerContext'
import MiniWave from './MiniWave'
import EqBars from './EqBars'
import styles from './BeatsTable.module.css'

/** Tableau de beats : # | Titre+artiste | Genre | Durée | Waveform | ▶ */
export default function BeatsTable({ beats, showArtist = true, rankDelta }) {
  const { isPlaying, current, play, time, duration } = usePlayer()

  return (
    <div className={styles.table} role="table" aria-label="Liste de sons">
      <div className={`${styles.row} ${styles.head}`} role="row">
        <span role="columnheader">#</span>
        <span role="columnheader">Titre</span>
        <span role="columnheader" className={styles.hideSm}>Genre</span>
        <span role="columnheader" className={styles.hideSm}>Durée</span>
        <span role="columnheader" className={styles.hideMd}>Onde</span>
        <span role="columnheader" aria-label="Lecture" />
      </div>
      {beats.map((b, i) => {
        const on = isPlaying(b.id)
        const active = current?.id === b.id
        return (
          <div key={b.id} className={`${styles.row} ${active ? styles.active : ''}`} role="row">
            <span className={styles.num} role="cell">
              {on ? <EqBars count={4} height={14} /> : String(i + 1).padStart(2, '0')}
              {rankDelta && <span className={styles.delta} data-d={rankDelta[i] > 0 ? 'up' : rankDelta[i] < 0 ? 'down' : 'eq'}>{rankDelta[i] > 0 ? `▲${rankDelta[i]}` : rankDelta[i] < 0 ? `▼${-rankDelta[i]}` : '—'}</span>}
            </span>
            <span className={styles.title} role="cell">
              <span className={styles.cover} style={{ '--c': b.waveColor }}>{b.emoji}</span>
              <span className={styles.titleText}>
                <Link to={`/beat/${b.id}`}>{b.title}</Link>
                {showArtist && <Link to={`/artist/${b.artistId}`} className={styles.artist}>{b.artist}</Link>}
              </span>
            </span>
            <span role="cell" className={styles.hideSm}><span className="tag">{b.tag}</span></span>
            <span role="cell" className={`${styles.dur} ${styles.hideSm}`}>{b.dur}</span>
            <span role="cell" className={styles.hideMd}>
              <MiniWave seed={b.id * 3.7} color={b.waveColor} bars={46} height={28} progress={active && duration ? time / duration : 0} />
            </span>
            <span role="cell">
              <button className={`play-btn ${on ? 'is-on' : ''}`} onClick={() => play(b)} aria-label={on ? `Pause ${b.title}` : `Écouter ${b.title}`}>
                {on ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" style={{ marginLeft: 2 }} />}
              </button>
            </span>
          </div>
        )
      })}
    </div>
  )
}
