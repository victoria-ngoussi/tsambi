import { Link } from 'react-router-dom'
import { Pause, Play } from 'lucide-react'
import { usePlayer } from '../../context/PlayerContext'
import MiniWave from './MiniWave'
import EqBars from './EqBars'
import Sleeve, { seedFor, sleeveOf } from './Sleeve'
import styles from './BeatsTable.module.css'

/** Liste de titres, présentée comme le dos d'une pochette. */
export default function BeatsTable({ beats, showArtist = true, rankDelta, label = 'Liste de sons' }) {
  const { isPlaying, current, play, time, duration } = usePlayer()

  return (
    <div className={styles.table} role="table" aria-label={label}>
      <div className={`${styles.row} ${styles.head}`} role="row">
        <span role="columnheader">N°</span>
        <span role="columnheader">Titre</span>
        <span role="columnheader" className={styles.hideSm}>Genre</span>
        <span role="columnheader" className={styles.hideSm}>Tempo</span>
        <span role="columnheader" className={styles.hideMd}>Onde</span>
        <span role="columnheader" className={styles.hideSm}>Durée</span>
        <span role="columnheader" aria-label="Lecture" />
      </div>
      {beats.map((b, i) => {
        const on = isPlaying(b.id)
        const active = current?.id === b.id
        const d = rankDelta?.[i]
        return (
          <div key={b.id} className={`${styles.row} ${active ? styles.active : ''}`} role="row">
            <span className={styles.num} role="cell">
              {on ? <EqBars count={4} height={14} /> : i + 1}
              {rankDelta && (
                <span className={styles.delta} data-d={d > 0 ? 'up' : d < 0 ? 'down' : 'eq'} aria-label={d > 0 ? `monte de ${d}` : d < 0 ? `descend de ${-d}` : 'stable'}>
                  {d > 0 ? `+${d}` : d < 0 ? d : '='}
                </span>
              )}
            </span>
            <span className={styles.title} role="cell">
              <Sleeve seed={seedFor.beat(b)} bare className={styles.thumb} />
              <span className={styles.titleText}>
                <Link to={`/beat/${b.id}`}>{b.title}</Link>
                {showArtist && <Link to={`/artist/${b.artistId}`} className={styles.artist}>{b.artist}</Link>}
              </span>
            </span>
            <span role="cell" className={`${styles.meta} ${styles.hideSm}`}>{b.tag}</span>
            <span role="cell" className={`${styles.meta} ${styles.hideSm}`}>{b.bpm ? `${b.bpm} bpm` : ''}</span>
            <span role="cell" className={styles.hideMd}>
              <MiniWave seed={b.id * 3.7} color={sleeveOf(seedFor.beat(b)).accent} bars={40} height={24} progress={active && duration ? time / duration : 0} />
            </span>
            <span role="cell" className={`${styles.meta} ${styles.hideSm}`}>{b.dur}</span>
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
