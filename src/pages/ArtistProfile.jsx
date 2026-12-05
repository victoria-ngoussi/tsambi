import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MapPin, MessageCircle, Play, UserPlus } from 'lucide-react'
import toast from 'react-hot-toast'
import { artistById, beatsByArtist, packsByArtist } from '../data/mock'
import { usePlayer } from '../context/PlayerContext'
import BeatsTable from '../components/ui/BeatsTable'
import PackCard from '../components/ui/PackCard'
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
    <div className={styles.page}>
      <div className={styles.banner} style={{ '--g': artist.gradient, backgroundImage: `linear-gradient(180deg, transparent 30%, var(--black)), url(/images/cover-${coverIdx}.jpg), ${artist.gradient}` }}>
        <div className={styles.bannerStrings} aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="container"><Link to="/artists" className={styles.back}><ArrowLeft size={16} /> Artistes</Link></div>
      </div>

      <div className="container">

        <header className={styles.head}>
          <span className={`avatar ${styles.avatar}`} style={{ background: artist.gradient }}>{artist.initials}</span>
          <div className={styles.id}>
            <span className={`tag ${artist.type === 'Beatmaker' ? 'tag-neon' : 'tag-gold'}`}>{artist.type}</span>
            <h1>{artist.name}</h1>
            <p className={styles.city}><MapPin size={14} /> {artist.city}</p>
          </div>
          <div className={styles.actions}>
            {tracks[0] && <button className="btn btn-ghost" onClick={() => play(tracks[0])}><Play size={16} fill="currentColor" /> Écouter</button>}
            <button className="btn btn-ghost" onClick={() => toast.success(`Vous suivez ${artist.name} (démo)`)}><UserPlus size={16} /> Suivre</button>
            <a href={wa} target="_blank" rel="noreferrer" className={`btn ${styles.wa}`}><MessageCircle size={17} /> WhatsApp</a>
          </div>
        </header>

        <div className={styles.layout}>
          <aside className={styles.side}>
            <div className={`glass ${styles.box}`}>
              <h4>Bio</h4>
              <p>{artist.bio}</p>
            </div>
            <div className={`glass ${styles.box} ${styles.statsBox}`}>
              <div><strong>{artist.plays}</strong><span>écoutes</span></div>
              <div><strong>{artist.followers}</strong><span>abonnés</span></div>
              <div><strong>{tracks.length}</strong><span>tracks</span></div>
            </div>
          </aside>

          <div>
            <section>
              <h2 className={styles.h2}>Tracks</h2>
              {tracks.length ? <BeatsTable beats={tracks} showArtist={false} /> : <p className="muted">Pas encore de tracks publiés.</p>}
            </section>
            <section style={{ marginTop: 56 }}>
              <h2 className={styles.h2}>Packs disponibles</h2>
              {packs.length ? (
                <div className={styles.packs}>{packs.map((p) => <PackCard key={p.id} pack={p} />)}</div>
              ) : (
                <p className="muted">{artist.name} n'a pas encore publié de pack.</p>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
