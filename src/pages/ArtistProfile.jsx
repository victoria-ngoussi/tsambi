import { Link, useParams } from 'react-router-dom'
import { MessageCircle, Play, UserPlus } from 'lucide-react'
import toast from 'react-hot-toast'
import { artistById, beatsByArtist, packsByArtist } from '../data/mock'
import { usePlayer } from '../context/PlayerContext'
import BeatsTable from '../components/ui/BeatsTable'
import PackCard from '../components/ui/PackCard'
import Sleeve, { seedFor } from '../components/ui/Sleeve'
import NotFound from './NotFound'
import styles from './ArtistProfile.module.css'

export default function ArtistProfile() {
  const { id } = useParams()
  const artist = artistById(id)
  const { play } = usePlayer()
  if (!artist) return <NotFound />

  const tracks = beatsByArtist(artist.id)
  const packs = packsByArtist(artist.id)
  const wa = `https://wa.me/${artist.whatsapp}?text=${encodeURIComponent(`Salut ${artist.name}, je t'ai découvert sur Tsambi !`)}`
  const coverIdx = ((artist.id - 1) % 4) + 1

  return (
    <div className="page container">
      <Link to="/artists" className={styles.back}>Tous les artistes</Link>

      <header className={styles.head}>
        {/* Si /images/cover-N.jpg existe, la photo est imprimée sur la pochette ; sinon la pochette reste graphique */}
        <Sleeve seed={seedFor.artist(artist)} title={artist.name} sub={artist.city} className={styles.sleeve}>
          <img src={`/images/cover-${coverIdx}.jpg`} alt="" onError={(e) => { e.currentTarget.style.display = 'none' }} />
        </Sleeve>

        <div className={styles.id}>
          <p className="type muted">{artist.type} · {artist.city}</p>
          <h1>{artist.name}</h1>
          <p className={styles.bio}>{artist.bio}</p>
          <p className="type faint">{artist.plays} écoutes · {artist.followers} abonnés · {tracks.length} titre{tracks.length > 1 ? 's' : ''}</p>
          <div className={styles.actions}>
            {tracks[0] && <button className="btn btn-primary" onClick={() => play(tracks[0])}><Play size={16} fill="currentColor" /> Écouter</button>}
            <button className="btn btn-line" onClick={() => toast.success(`Vous suivez ${artist.name} (démo)`)}><UserPlus size={16} /> Suivre</button>
            <a href={wa} target="_blank" rel="noreferrer" className={`btn ${styles.wa}`}><MessageCircle size={17} /> WhatsApp</a>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="shelf-head"><h2>Titres</h2></div>
        {tracks.length ? <BeatsTable beats={tracks} showArtist={false} label={`Titres de ${artist.name}`} /> : <p className="empty">Pas encore de titre publié.</p>}
      </section>

      <section className="section">
        <div className="shelf-head"><h2>Packs</h2></div>
        {packs.length ? (
          <div className={styles.packs}>{packs.map((p) => <PackCard key={p.id} pack={p} />)}</div>
        ) : (
          <p className="empty">{artist.name} n'a pas encore publié de pack.</p>
        )}
      </section>
    </div>
  )
}
