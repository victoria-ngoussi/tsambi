import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Disc3, Headphones, Package, Pause, Play, Trash2, Upload } from 'lucide-react'
import toast from 'react-hot-toast'
import { LISTENS_30D, artistById, beatsByArtist, packsByArtist } from '../data/mock'
import { usePlayer } from '../context/PlayerContext'
import MiniWave from '../components/ui/MiniWave'
import styles from './Dashboard.module.css'

const ME = artistById(1) // artiste « connecté » (démo)

export default function Dashboard() {
  const [tracks, setTracks] = useState(() => beatsByArtist(ME.id))
  const [packs, setPacks] = useState(() => packsByArtist(ME.id))
  const totalPlays = tracks.reduce((s, t) => s + (t.plays || 0), 0)

  const remove = (setter, item, label) => {
    if (!window.confirm(`Supprimer « ${label} » ? Cette action est définitive.`)) return
    setter((list) => list.filter((x) => x.id !== item.id))
    toast.success(`« ${label} » supprimé`)
  }

  const addTrack = (file) => {
    const title = file.name.replace(/\.[^.]+$/, '')
    setTracks((l) => [{ id: Date.now(), title, artist: ME.name, artistId: ME.id, tag: 'Nouveau', dur: '0:00', emoji: '🎵', waveColor: '#00c2ff', plays: 0, src: URL.createObjectURL(file) }, ...l])
    toast.success(`« ${title} » ajouté (local, non publié)`)
  }
  const addPack = (file) => {
    const name = file.name.replace(/\.[^.]+$/, '')
    setPacks((l) => [{ id: Date.now(), name, emoji: '📦', count: 1, size: `${(file.size / 1e6).toFixed(1)} MB`, gradient: 'linear-gradient(140deg,#0a1840,#1a4adf)', free: true }, ...l])
    toast.success(`Pack « ${name} » ajouté (local, non publié)`)
  }

  return (
    <div className="page container">
      <header className={styles.head}>
        <div className={styles.me}>
          <span className="avatar" style={{ width: 56, height: 56, background: ME.gradient }}>{ME.initials}</span>
          <div>
            <span className="eyebrow">Mon studio</span>
            <h1>Salut, {ME.name.split(' ')[0]}</h1>
          </div>
        </div>
        <Link to={`/artist/${ME.id}`} className="btn btn-ghost btn-sm">Voir mon profil public</Link>
      </header>

      <div className={styles.stats}>
        <Stat icon={<Disc3 size={18} />} label="Tracks" value={tracks.length} />
        <Stat icon={<Package size={18} />} label="Packs" value={packs.length} />
        <Stat icon={<Headphones size={18} />} label="Écoutes totales" value={totalPlays.toLocaleString('fr-FR')} accent />
      </div>

      <section className={`glass ${styles.chartBox}`}>
        <div className={styles.boxHead}>
          <h2>Écoutes · 30 derniers jours</h2>
          <span className="tag tag-green">+{Math.round(((LISTENS_30D.at(-1) - LISTENS_30D[0]) / LISTENS_30D[0]) * 100)} %</span>
        </div>
        <LineChart data={LISTENS_30D} />
      </section>

      <div className={styles.cols}>
        <section className={`glass ${styles.box}`}>
          <div className={styles.boxHead}>
            <h2>Mes Tracks</h2>
            <UploadButton accept="audio/*" label="Upload" onFile={addTrack} />
          </div>
          <TrackList tracks={tracks} onRemove={(t) => remove(setTracks, t, t.title)} />
        </section>

        <section className={`glass ${styles.box}`}>
          <div className={styles.boxHead}>
            <h2>Mes Packs</h2>
            <UploadButton accept=".zip,.rar,audio/*" label="Upload" onFile={addPack} />
          </div>
          {packs.length === 0 ? <p className={styles.empty}>Aucun pack. Uploadez un .zip de samples.</p> : (
            <ul className={styles.list}>
              {packs.map((p) => (
                <li key={p.id}>
                  <span className={styles.packCover} style={{ background: p.gradient }}>{p.emoji}</span>
                  <span className={styles.itemText}><strong>{p.name}</strong><small>{p.count} fichiers · {p.size}</small></span>
                  <span className={`tag ${p.free ? 'tag-green' : 'tag-gold'}`}>{p.free ? 'Gratuit' : `${p.price} €`}</span>
                  <button className="btn btn-danger btn-icon" onClick={() => remove(setPacks, p, p.name)} aria-label={`Supprimer ${p.name}`}><Trash2 size={15} /></button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}

function Stat({ icon, label, value, accent }) {
  return (
    <div className={`glass ${styles.stat} ${accent ? styles.accent : ''}`}>
      <span className={styles.statIcon}>{icon}</span>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

function UploadButton({ accept, label, onFile }) {
  const ref = useRef(null)
  return (
    <>
      <input ref={ref} type="file" accept={accept} hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = '' }} />
      <button className="btn btn-primary btn-sm" onClick={() => ref.current.click()}><Upload size={15} /> {label}</button>
    </>
  )
}

function TrackList({ tracks, onRemove }) {
  const { play, isPlaying } = usePlayer()
  if (!tracks.length) return <p className={styles.empty}>Aucun track. Uploadez votre premier son.</p>
  return (
    <ul className={styles.list}>
      {tracks.map((t) => {
        const on = isPlaying(t.id)
        return (
          <li key={t.id}>
            <button className={`play-btn ${on ? 'is-on' : ''}`} onClick={() => (t.dur === '0:00' ? toast('Aperçu disponible après publication') : play(t))} aria-label={`Écouter ${t.title}`}>
              {on ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" style={{ marginLeft: 2 }} />}
            </button>
            <span className={styles.itemText}><strong>{t.title}</strong><small>{t.tag} · {(t.plays || 0).toLocaleString('fr-FR')} écoutes</small></span>
            <span className={styles.wave}><MiniWave seed={t.id * 3.7} color={t.waveColor} bars={24} height={22} /></span>
            <button className="btn btn-danger btn-icon" onClick={() => onRemove(t)} aria-label={`Supprimer ${t.title}`}><Trash2 size={15} /></button>
          </li>
        )
      })}
    </ul>
  )
}

/** Courbe SVG simple, sans librairie. */
function LineChart({ data }) {
  const [hover, setHover] = useState(null)
  const W = 800, H = 220, P = { t: 16, r: 12, b: 26, l: 40 }
  const max = Math.ceil(Math.max(...data) / 200) * 200
  const x = (i) => P.l + (i / (data.length - 1)) * (W - P.l - P.r)
  const y = (v) => P.t + (1 - v / max) * (H - P.t - P.b)
  const line = data.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const area = `${line} L${x(data.length - 1)},${H - P.b} L${x(0)},${H - P.b} Z`
  const ticks = [0, max / 2, max]

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const rel = ((e.clientX - r.left) / r.width) * W
    const i = Math.round(((rel - P.l) / (W - P.l - P.r)) * (data.length - 1))
    setHover(Math.max(0, Math.min(data.length - 1, i)))
  }

  return (
    <div className={styles.chart}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" onMouseMove={onMove} onMouseLeave={() => setHover(null)} role="img" aria-label={`Écoutes quotidiennes sur 30 jours, de ${data[0]} à ${data.at(-1)}`}>
        <defs>
          <linearGradient id="dash-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff7a2f" stopOpacity="0.3" />
            <stop offset="1" stopColor="#ff7a2f" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="dash-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ff5e2a" />
            <stop offset="1" stopColor="#ffb020" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} stroke="rgba(255,255,255,0.06)" />
            <text x={P.l - 8} y={y(t) + 4} textAnchor="end" fill="rgba(234,234,240,0.35)" fontSize="11">{t}</text>
          </g>
        ))}
        {[0, 9, 19, 29].map((i) => <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fill="rgba(234,234,240,0.35)" fontSize="11">J-{29 - i}</text>)}
        <path d={area} fill="url(#dash-area)" />
        <path d={line} fill="none" stroke="url(#dash-line)" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={P.t} y2={H - P.b} stroke="rgba(255,176,32,0.4)" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
            <circle cx={x(hover)} cy={y(data[hover])} r="5" fill="#0b090c" stroke="#ffb020" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </g>
        )}
      </svg>
      {hover !== null && (
        <div className={styles.tip} style={{ left: `${(x(hover) / W) * 100}%`, top: `${(y(data[hover]) / H) * 100}%` }}>
          <strong>{data[hover]}</strong> écoutes · J-{data.length - 1 - hover}
        </div>
      )}
    </div>
  )
}
