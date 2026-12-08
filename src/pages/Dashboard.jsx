import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pause, Play, Trash2, Upload } from 'lucide-react'
import toast from 'react-hot-toast'
import { LISTENS_30D, artistById, beatsByArtist, packsByArtist } from '../data/mock'
import { usePlayer } from '../context/PlayerContext'
import MiniWave from '../components/ui/MiniWave'
import Sleeve, { seedFor, sleeveOf } from '../components/ui/Sleeve'
import { useUser } from '../lib/session'
import styles from './Dashboard.module.css'

const ME = artistById(1) // artiste « connecté » (démo)

export default function Dashboard() {
  const user = useUser()
  // Un studio neuf par compte ; sans compte, on montre le studio de démo de Koffi Beats
  return <Studio key={user?.email || 'demo'} user={user} />
}

function Studio({ user }) {
  const demo = !user
  const name = demo ? ME.name : user.name
  const [tracks, setTracks] = useState(() => (demo ? beatsByArtist(ME.id) : []))
  const [packs, setPacks] = useState(() => (demo ? packsByArtist(ME.id) : []))
  const totalPlays = tracks.reduce((s, t) => s + (t.plays || 0), 0)
  const listens = demo ? LISTENS_30D : null
  const growth = listens ? Math.round(((listens.at(-1) - listens[0]) / listens[0]) * 100) : null

  const remove = (setter, item, label) => {
    if (!window.confirm(`Supprimer « ${label} » ? Cette action est définitive.`)) return
    setter((list) => list.filter((x) => x.id !== item.id))
    toast.success(`« ${label} » supprimé`)
  }

  const addTrack = (file) => {
    const title = file.name.replace(/\.[^.]+$/, '')
    setTracks((l) => [{ id: Date.now(), title, artist: name, artistId: demo ? ME.id : 0, tag: 'Nouveau', dur: '0:00', plays: 0, src: URL.createObjectURL(file) }, ...l])
    toast.success(`« ${title} » ajouté (local, non publié)`)
  }
  const addPack = (file) => {
    const name = file.name.replace(/\.[^.]+$/, '')
    setPacks((l) => [{ id: Date.now(), name, count: 1, size: `${(file.size / 1e6).toFixed(1)} MB`, free: true }, ...l])
    toast.success(`Pack « ${name} » ajouté (local, non publié)`)
  }

  return (
    <div className="page container">
      <header className="page-head">
        <h1>Salut, {demo ? name.split(' ')[0] : name}</h1>
        {demo
          ? <Link to="/register" className="btn btn-primary btn-sm">Créer mon compte</Link>
          : <span className="type muted">{user.role === 'artist' ? 'Compte artiste' : 'Compte utilisateur'} · {user.email}</span>}
      </header>
      {demo && <p className={`type ${styles.demo}`}>Ceci est un studio de démonstration, celui de {name}. Créez un compte pour avoir le vôtre.</p>}

      {/* Les chiffres sur une seule ligne, séparés par des filets */}
      <dl className={styles.stats}>
        <div><dt>Titres</dt><dd>{tracks.length}</dd></div>
        <div><dt>Packs</dt><dd>{packs.length}</dd></div>
        <div><dt>Écoutes au total</dt><dd>{totalPlays.toLocaleString('fr-FR')}</dd></div>
        <div><dt>Sur 30 jours</dt><dd className={growth ? styles.up : ''}>{growth ? `+${growth} %` : '0'}</dd></div>
      </dl>

      <section className="section">
        <div className="shelf-head"><h2>Écoutes, 30 derniers jours</h2></div>
        {listens ? <LineChart data={listens} /> : <p className="empty">Pas encore d'écoutes. Ajoutez un premier son pour que vos auditeurs le trouvent.</p>}
      </section>

      <div className={styles.cols}>
        <section className="section">
          <div className="shelf-head">
            <h2>Mes titres</h2>
            <UploadButton accept="audio/*" label="Ajouter" onFile={addTrack} />
          </div>
          <TrackList tracks={tracks} onRemove={(t) => remove(setTracks, t, t.title)} />
        </section>

        <section className="section">
          <div className="shelf-head">
            <h2>Mes packs</h2>
            <UploadButton accept=".zip,.rar,audio/*" label="Ajouter" onFile={addPack} />
          </div>
          {packs.length === 0 ? <p className="empty">Aucun pack. Ajoutez un .zip de samples.</p> : (
            <ul className={styles.list}>
              {packs.map((p) => (
                <li key={p.id}>
                  <Sleeve seed={seedFor.pack(p)} bare className={styles.thumb} />
                  <span className={styles.itemText}><strong>{p.name}</strong><small>{p.count} fichiers · {p.size}</small></span>
                  <span className={`type ${p.free ? styles.free : ''}`}>{p.free ? 'Gratuit' : `${p.price} €`}</span>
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
  if (!tracks.length) return <p className="empty">Aucun titre. Ajoutez votre premier son.</p>
  return (
    <ul className={styles.list}>
      {tracks.map((t) => {
        const on = isPlaying(t.id)
        return (
          <li key={t.id}>
            <button className={`play-btn ${on ? 'is-on' : ''}`} onClick={() => (t.dur === '0:00' ? toast('Aperçu disponible après publication') : play(t))} aria-label={`Écouter ${t.title}`}>
              {on ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" style={{ marginLeft: 2 }} />}
            </button>
            <Sleeve seed={seedFor.beat(t)} bare className={styles.thumb} />
            <span className={styles.itemText}><strong>{t.title}</strong><small>{t.tag} · {(t.plays || 0).toLocaleString('fr-FR')} écoutes</small></span>
            <span className={styles.wave}><MiniWave seed={t.id * 3.7} color={sleeveOf(seedFor.beat(t)).accent} bars={24} height={22} /></span>
            <button className="btn btn-danger btn-icon" onClick={() => onRemove(t)} aria-label={`Supprimer ${t.title}`}><Trash2 size={15} /></button>
          </li>
        )
      })}
    </ul>
  )
}

/** Courbe SVG à plat, sans librairie. */
function LineChart({ data }) {
  const [hover, setHover] = useState(null)
  const W = 800, H = 220, P = { t: 16, r: 12, b: 26, l: 40 }
  const max = Math.ceil(Math.max(...data) / 200) * 200
  const x = (i) => P.l + (i / (data.length - 1)) * (W - P.l - P.r)
  const y = (v) => P.t + (1 - v / max) * (H - P.t - P.b)
  const line = data.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const area = `${line} L${x(data.length - 1)},${H - P.b} L${x(0)},${H - P.b} Z`
  const ticks = [0, max / 2, max]
  const label = { fill: 'rgba(237,227,205,0.45)', fontSize: 11, fontFamily: 'Courier Prime, monospace' }

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const rel = ((e.clientX - r.left) / r.width) * W
    const i = Math.round(((rel - P.l) / (W - P.l - P.r)) * (data.length - 1))
    setHover(Math.max(0, Math.min(data.length - 1, i)))
  }

  return (
    <div className={styles.chart}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" onMouseMove={onMove} onMouseLeave={() => setHover(null)} role="img" aria-label={`Écoutes quotidiennes sur 30 jours, de ${data[0]} à ${data.at(-1)}`}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} stroke="rgba(237,227,205,0.12)" />
            <text x={P.l - 8} y={y(t) + 4} textAnchor="end" {...label}>{t}</text>
          </g>
        ))}
        {[0, 9, 19, 29].map((i) => <text key={i} x={x(i)} y={H - 6} textAnchor="middle" {...label}>J-{29 - i}</text>)}
        <path d={area} fill="#eba825" fillOpacity="0.14" />
        <path d={line} fill="none" stroke="#eba825" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={P.t} y2={H - P.b} stroke="rgba(237,227,205,0.4)" vectorEffect="non-scaling-stroke" />
            <circle cx={x(hover)} cy={y(data[hover])} r="5" fill="#1b1611" stroke="#eba825" strokeWidth="2" vectorEffect="non-scaling-stroke" />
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
