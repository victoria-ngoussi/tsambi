import { Link } from 'react-router-dom'
import { Headphones, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'
import { ARTISTS, BEATS, PACKS, beatsByArtist } from '../data/mock'
import Strings from '../components/ui/Strings'
import PackCard from '../components/ui/PackCard'
import Sleeve, { seedFor } from '../components/ui/Sleeve'
import Vinyl from '../components/ui/Vinyl'
import styles from './Home.module.css'

export default function Home() {
  return (
    <>
      <Hero />
      <NewReleases />
      <ArtistsShelf />
      <section className="section container">
        <div className="shelf-head">
          <h2>Packs &amp; kits</h2>
          <Link to="/marketplace">Tout le marketplace</Link>
        </div>
        <div className={styles.packs}>
          {PACKS.map((p) => <PackCard key={p.id} pack={p} />)}
        </div>
      </section>
    </>
  )
}

/* La pochette de Tsambi, et le disque qui sort quand on lance la lecture */
function Hero() {
  const { current, playing, play, next, prev } = usePlayer()

  return (
    <section className={`container ${styles.hero}`}>
      <div className={styles.stage}>
        <button
          className={`${styles.record} ${playing ? styles.out : ''}`}
          onClick={() => play()}
          aria-label={playing ? `Pause : ${current.title}` : `Écouter ${current.title}`}
        >
          <Vinyl seed={seedFor.beat(current)} spinning={playing} label={current.title} />
        </button>
        <div className={styles.cover}>
          <svg className={styles.sun} viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <Rays />
            <circle cx="50" cy="104" r="20" fill="#1b1611" />
          </svg>
          <h1>Toutes<br />les cordes<br />de l'Afrique</h1>
          <span className={styles.coverCat}>TSB-001 · Libreville</span>
        </div>
      </div>

      <div className={styles.side}>
        <p className={styles.lead}>
          Tsambi réunit beatmakers, chanteurs et mélomanes, de Libreville à Lagos, de Dakar à la diaspora.
          Écoutez des sons, téléchargez des packs gratuits, écrivez directement aux artistes.
        </p>
        <div className={styles.ctas}>
          <Link to="/marketplace" className="btn btn-primary"><Headphones size={18} /> Explorer les sons</Link>
          <Link to="/register" className="btn btn-line">Je suis artiste</Link>
        </div>

        <div className={styles.deck}>
          <p className="type faint">Sur la platine</p>
          <Link to={`/beat/${current.id}`} className={styles.deckTitle}>{current.title}</Link>
          <p className="type muted">
            <Link to={`/artist/${current.artistId}`}>{current.artist}</Link> · {current.bpm} bpm · {current.key}
          </p>
          <div className={styles.deckCtrl}>
            <button onClick={prev} aria-label="Précédent"><SkipBack size={18} /></button>
            <button className={styles.deckPlay} onClick={() => play()} aria-label={playing ? 'Pause' : 'Lecture'}>
              {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" style={{ marginLeft: 3 }} />}
            </button>
            <button onClick={next} aria-label="Suivant"><SkipForward size={18} /></button>
          </div>
        </div>

        <div className={styles.strings}>
          <Strings />
          <p className="type faint">Passez la souris sur les cordes du tsambi pour les entendre.</p>
        </div>
      </div>
    </section>
  )
}

function Rays() {
  const d = []
  for (let i = 0; i < 18; i++) {
    const a1 = Math.PI + (i / 18) * Math.PI, a2 = a1 + Math.PI / 36
    d.push(`M50 104 L${50 + 180 * Math.cos(a1)} ${104 + 180 * Math.sin(a1)} L${50 + 180 * Math.cos(a2)} ${104 + 180 * Math.sin(a2)} Z`)
  }
  return <path d={d.join(' ')} fill="#e2471f" />
}

/* Un bac de disques : on feuillette les pochettes */
function NewReleases() {
  const { play, isPlaying } = usePlayer()
  return (
    <section className="section container">
      <div className="shelf-head">
        <h2>Nouveautés</h2>
        <Link to="/marketplace">Tout le marketplace</Link>
      </div>
      <div className={styles.crate}>
        {BEATS.slice(0, 6).map((b) => {
          const on = isPlaying(b.id)
          return (
            <article key={b.id} className={styles.item}>
              <div className={styles.itemSleeve}>
                <Sleeve seed={seedFor.beat(b)} title={b.title} sub={b.artist} />
                <button className={`play-btn ${on ? 'is-on' : ''} ${styles.itemPlay}`} onClick={() => play(b)} aria-label={on ? `Pause ${b.title}` : `Écouter ${b.title}`}>
                  {on ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" style={{ marginLeft: 2 }} />}
                </button>
              </div>
              <Link to={`/beat/${b.id}`} className={styles.itemTitle}>{b.title}</Link>
              <p className="type muted">{b.artist}</p>
              <p className="type faint">{b.tag} · {b.bpm} bpm</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function ArtistsShelf() {
  const { play, isPlaying } = usePlayer()
  const [star, ...others] = ARTISTS.slice(0, 4)
  const starTracks = beatsByArtist(star.id)

  return (
    <section className="section container">
      <div className="shelf-head">
        <h2>Artistes à suivre</h2>
        <Link to="/artists">Tous les artistes</Link>
      </div>
      <div className={styles.artists}>
        <article className={styles.star}>
          <Link to={`/artist/${star.id}`} className={styles.starSleeve} aria-label={`Profil de ${star.name}`}>
            <Sleeve seed={seedFor.artist(star)} title={star.name} sub={star.city} />
          </Link>
          <div className={styles.starText}>
            <p className="type muted">{star.type} · {star.city}</p>
            <h3><Link to={`/artist/${star.id}`}>{star.name}</Link></h3>
            <p className={styles.bio}>{star.bio}</p>
            <ol className={styles.tracks}>
              {starTracks.map((t) => (
                <li key={t.id}>
                  <button onClick={() => play(t)} className={isPlaying(t.id) ? styles.on : ''} aria-label={isPlaying(t.id) ? `Pause ${t.title}` : `Écouter ${t.title}`}>
                    {isPlaying(t.id) ? <Pause size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}
                  </button>
                  <span>{t.title}</span>
                  <span className="type faint">{t.dur}</span>
                </li>
              ))}
            </ol>
          </div>
        </article>

        <ul className={styles.others}>
          {others.map((a) => {
            const first = beatsByArtist(a.id)[0]
            const on = first && isPlaying(first.id)
            return (
              <li key={a.id}>
                <Link to={`/artist/${a.id}`} className={styles.otherSleeve} aria-label={`Profil de ${a.name}`}>
                  <Sleeve seed={seedFor.artist(a)} bare />
                </Link>
                <div>
                  <Link to={`/artist/${a.id}`} className={styles.otherName}>{a.name}</Link>
                  <p className="type muted">{a.type} · {a.city}</p>
                </div>
                {first && (
                  <button className={`play-btn ${on ? 'is-on' : ''}`} onClick={() => play(first)} aria-label={on ? `Pause ${first.title}` : `Écouter ${first.title}`}>
                    {on ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" style={{ marginLeft: 2 }} />}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
