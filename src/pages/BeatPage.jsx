import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, MessageCircle, Pause, Play, ShoppingBag } from 'lucide-react'
import toast from 'react-hot-toast'
import { BEATS, artistById } from '../data/mock'
import { usePlayer } from '../context/PlayerContext'
import MiniWave from '../components/ui/MiniWave'
import BeatsTable from '../components/ui/BeatsTable'
import NotFound from './NotFound'
import styles from './BeatPage.module.css'

const LICENSES = [
  { id: 'mp3', name: 'Basic', format: 'MP3 · tag vocal', mult: 1, perks: ['Streams jusqu’à 50K', 'Usage non commercial'] },
  { id: 'wav', name: 'Premium', format: 'WAV · sans tag', mult: 2, perks: ['Streams illimités', 'Clips & concerts'] },
  { id: 'stems', name: 'Stems', format: 'Pistes séparées', mult: 4, perks: ['Mixage complet', 'Usage commercial'] },
]

export default function BeatPage() {
  const { id } = useParams()
  const beat = BEATS.find((b) => b.id === Number(id))
  const { play, isPlaying, current, time, duration, seek } = usePlayer()
  if (!beat) return <NotFound />

  const artist = artistById(beat.artistId)
  const on = isPlaying(beat.id)
  const progress = current?.id === beat.id && duration ? time / duration : 0
  const more = BEATS.filter((b) => b.id !== beat.id && (b.tag === beat.tag || b.artistId === beat.artistId)).slice(0, 4)
  const bg = beat.id % 2 ? 1 : 2

  return (
    <div className={styles.page}>
      <section className={styles.hero} style={{ '--c': beat.waveColor, backgroundImage: `linear-gradient(180deg, rgba(10,10,15,0.4), var(--black)), url(/images/beat-bg-${bg}.jpg)` }}>
        <div className="container">
          <Link to="/marketplace" className={styles.back}><ArrowLeft size={16} /> Marketplace</Link>
          <div className={styles.top}>
            <div className={styles.cover}><span>{beat.emoji}</span></div>
            <div className={styles.info}>
              <span className="tag tag-neon">{beat.tag}</span>
              <h1>{beat.title}</h1>
              <Link to={`/artist/${artist.id}`} className={styles.by}>
                <span className="avatar" style={{ width: 28, height: 28, background: artist.gradient, fontSize: '0.7rem' }}>{artist.initials}</span>
                {artist.name}
              </Link>
              <dl className={styles.specs}>
                <div><dt>BPM</dt><dd>{beat.bpm}</dd></div>
                <div><dt>Tonalité</dt><dd>{beat.key}</dd></div>
                <div><dt>Mesure</dt><dd>{beat.sig}</dd></div>
                <div><dt>Durée</dt><dd>{beat.dur}</dd></div>
                <div><dt>Écoutes</dt><dd>{beat.plays.toLocaleString('fr-FR')}</dd></div>
              </dl>
            </div>
          </div>

          <div className={styles.waveRow}>
            <button className={`play-btn ${on ? 'is-on' : ''} ${styles.bigPlay}`} onClick={() => play(beat)} aria-label={on ? 'Pause' : 'Lecture'}>
              {on ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" style={{ marginLeft: 3 }} />}
            </button>
            <div className={styles.wave} onClick={(e) => {
              if (current?.id !== beat.id) { play(beat); return }
              const r = e.currentTarget.getBoundingClientRect(); seek((e.clientX - r.left) / r.width)
            }}>
              <MiniWave seed={beat.id * 3.7} color={beat.waveColor} bars={110} height={72} progress={progress || 0.0001} />
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <h2 className={styles.h2}>Licences</h2>
        <div className={styles.licenses}>
          {LICENSES.map((l, i) => {
            const price = beat.price ? beat.price * l.mult : 0
            return (
              <article key={l.id} className={`${styles.license} ${i === 1 ? styles.pop : ''}`}>
                {i === 1 && <span className={styles.popTag}>Populaire</span>}
                <h3>{l.name}</h3>
                <p className="faint">{l.format}</p>
                <p className={styles.price}>{price ? `${price} €` : 'Gratuit'}</p>
                <ul>{l.perks.map((p) => <li key={p}><Check size={14} /> {p}</li>)}</ul>
                <button className={`btn ${i === 1 ? 'btn-primary' : 'btn-ghost'}`} onClick={() => toast.success(`Licence ${l.name} ajoutée au panier (démo)`)}>
                  <ShoppingBag size={16} /> {price ? 'Ajouter' : 'Télécharger'}
                </button>
              </article>
            )
          })}
        </div>
        <a className={styles.contact} href={`https://wa.me/${artist.whatsapp}`} target="_blank" rel="noreferrer">
          <MessageCircle size={16} /> Besoin d'une licence exclusive ? Écrire à {artist.name} sur WhatsApp
        </a>

        {more.length > 0 && (
          <>
            <h2 className={styles.h2}>Dans la même veine</h2>
            <BeatsTable beats={more} />
          </>
        )}
      </div>
    </div>
  )
}
