import { Link, useParams } from 'react-router-dom'
import { MessageCircle, Pause, Play, ShoppingBag } from 'lucide-react'
import toast from 'react-hot-toast'
import { BEATS, artistById } from '../data/mock'
import { usePlayer } from '../context/PlayerContext'
import MiniWave from '../components/ui/MiniWave'
import BeatsTable from '../components/ui/BeatsTable'
import Sleeve, { seedFor, sleeveOf } from '../components/ui/Sleeve'
import NotFound from './NotFound'
import styles from './BeatPage.module.css'

const LICENSES = [
  { id: 'mp3', name: 'Basic', format: 'MP3 avec tag vocal', mult: 1, perks: 'Jusqu’à 50 000 streams, usage non commercial' },
  { id: 'wav', name: 'Premium', format: 'WAV sans tag', mult: 2, perks: 'Streams illimités, clips et concerts' },
  { id: 'stems', name: 'Stems', format: 'Pistes séparées', mult: 4, perks: 'Mixage complet, usage commercial' },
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
  const { accent } = sleeveOf(seedFor.beat(beat))

  return (
    <div className="page container">
      <Link to="/marketplace" className={styles.back}>Retour au marketplace</Link>

      <section className={styles.top}>
        {/* /images/beat-bg-N.jpg, s'il existe, est imprimé sur la pochette */}
        <Sleeve seed={seedFor.beat(beat)} title={beat.title} sub={artist.name} className={styles.sleeve}>
          <img src={`/images/beat-bg-${bg}.jpg`} alt="" onError={(e) => { e.currentTarget.style.display = 'none' }} />
        </Sleeve>

        <div className={styles.info}>
          <p className="type muted">{beat.tag} · {beat.category}</p>
          <h1>{beat.title}</h1>
          <Link to={`/artist/${artist.id}`} className={styles.by}>{artist.name}</Link>

          <dl className={styles.specs}>
            <div><dt>Tempo</dt><dd>{beat.bpm} bpm</dd></div>
            <div><dt>Tonalité</dt><dd>{beat.key}</dd></div>
            <div><dt>Mesure</dt><dd>{beat.sig}</dd></div>
            <div><dt>Durée</dt><dd>{beat.dur}</dd></div>
            <div><dt>Écoutes</dt><dd>{beat.plays.toLocaleString('fr-FR')}</dd></div>
          </dl>

          <div className={styles.waveRow}>
            <button className={`play-btn ${on ? 'is-on' : ''} ${styles.bigPlay}`} onClick={() => play(beat)} aria-label={on ? 'Pause' : 'Lecture'}>
              {on ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" style={{ marginLeft: 3 }} />}
            </button>
            <div className={styles.wave} onClick={(e) => {
              if (current?.id !== beat.id) { play(beat); return }
              const r = e.currentTarget.getBoundingClientRect(); seek((e.clientX - r.left) / r.width)
            }}>
              <MiniWave seed={beat.id * 3.7} color={accent} bars={90} height={64} progress={progress || 0.0001} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shelf-head"><h2>Licences</h2></div>
        <table className={styles.prices}>
          <caption className="sr-only">Licences disponibles pour {beat.title}</caption>
          <tbody>
            {LICENSES.map((l) => {
              const price = beat.price ? beat.price * l.mult : 0
              return (
                <tr key={l.id}>
                  <th scope="row">{l.name}</th>
                  <td className="type">{l.format}</td>
                  <td className={styles.perks}>{l.perks}</td>
                  <td className={styles.price}>{price ? `${price} €` : 'Gratuit'}</td>
                  <td className={styles.buy}>
                    <button className="btn btn-primary btn-sm" onClick={() => toast.success(`Licence ${l.name} ${price ? 'ajoutée au panier' : 'téléchargée'} (démo)`)}>
                      <ShoppingBag size={15} /> {price ? 'Ajouter' : 'Télécharger'}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <a className={styles.contact} href={`https://wa.me/${artist.whatsapp}`} target="_blank" rel="noreferrer">
          <MessageCircle size={16} /> Besoin d'une licence exclusive ? Écrivez à {artist.name} sur WhatsApp.
        </a>
      </section>

      {more.length > 0 && (
        <section className="section">
          <div className="shelf-head"><h2>Dans la même veine</h2></div>
          <BeatsTable beats={more} />
        </section>
      )}
    </div>
  )
}
