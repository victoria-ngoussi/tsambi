import { Link } from 'react-router-dom'
import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react'
import { usePlayer } from '../../context/PlayerContext'
import { fmtTime } from '../../data/mock'
import EqBars from '../ui/EqBars'
import styles from './GlobalPlayer.module.css'

export default function GlobalPlayer() {
  const { current, playing, time, duration, volume, setVolume, play, next, prev, seek } = usePlayer()
  if (!current) return null
  const pct = duration ? (time / duration) * 100 : 0

  const onSeek = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    seek((e.clientX - r.left) / r.width)
  }
  const onSeekKey = (e) => {
    if (e.key === 'ArrowRight') seek((time + 5) / duration)
    if (e.key === 'ArrowLeft') seek((time - 5) / duration)
  }

  return (
    <div className={`${styles.player} ${playing ? styles.playing : ''}`} role="region" aria-label="Lecteur audio">
      <div className={styles.glow} style={{ width: `${pct}%` }} />

      <Link to={`/beat/${current.id}`} className={styles.info}>
        <span className={styles.cover} style={{ '--c': current.waveColor }}>
          {playing ? <EqBars count={4} height={16} color="#fff" /> : current.emoji}
        </span>
        <span className={styles.meta}>
          <strong>{current.title}</strong>
          <span>{current.artist}</span>
        </span>
      </Link>

      <div className={styles.controls}>
        <button onClick={prev} aria-label="Précédent"><SkipBack size={18} /></button>
        <button className={styles.main} onClick={() => play()} aria-label={playing ? 'Pause' : 'Lecture'}>
          {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />}
        </button>
        <button onClick={next} aria-label="Suivant"><SkipForward size={18} /></button>
      </div>

      <div className={styles.progress}>
        <div
          className={styles.bar}
          onClick={onSeek}
          onKeyDown={onSeekKey}
          role="slider" tabIndex={0}
          aria-label="Position de lecture"
          aria-valuemin={0} aria-valuemax={Math.round(duration)} aria-valuenow={Math.round(time)}
          aria-valuetext={`${fmtTime(time)} sur ${current.dur}`}
        >
          <div className={styles.fill} style={{ width: `${pct}%` }} />
          <div className={styles.knob} style={{ left: `${pct}%` }} />
        </div>
        <span className={styles.time}>{fmtTime(time)} / {current.dur}</span>
      </div>

      <div className={styles.volume}>
        <button onClick={() => setVolume(volume > 0 ? 0 : 0.8)} aria-label={volume > 0 ? 'Couper le son' : 'Activer le son'}>
          {volume > 0 ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
        <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(e) => setVolume(Number(e.target.value))} aria-label="Volume" style={{ '--v': `${volume * 100}%` }} />
      </div>
    </div>
  )
}
