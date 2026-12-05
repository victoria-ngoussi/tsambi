import { Link } from 'react-router-dom'
import { ArrowRight, Headphones, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'
import { ARTISTS, BEATS, GENRES, PACKS, STATS, beatsByArtist, fmtTime } from '../data/mock'
import MiniWave from '../components/ui/MiniWave'
import EqBars from '../components/ui/EqBars'
import Strings from '../components/ui/Strings'
import BeatsTable from '../components/ui/BeatsTable'
import PackCard from '../components/ui/PackCard'
import styles from './Home.module.css'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ArtistsBento />
      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Fraîchement pressés</span>
            <h2>Beats de la semaine</h2>
          </div>
          <Link to="/marketplace" className="btn btn-ghost btn-sm">Tout le marketplace <ArrowRight size={15} /></Link>
        </div>
        <BeatsTable beats={BEATS.slice(0, 6)} />
      </section>
      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Gratuit pour les créateurs</span>
            <h2>Packs &amp; kits</h2>
          </div>
          <p>Samples, boucles et percussions enregistrés à travers le continent. Téléchargez, créez, créditez.</p>
        </div>
        <div className={styles.packs}>
          {PACKS.slice(0, 3).map((p) => <PackCard key={p.id} pack={p} />)}
        </div>
      </section>
    </>
  )
}

/* ---------------- Hero ---------------- */
function Hero() {
  const { current, playing, time, duration, play, next, prev, seek } = usePlayer()
  const pct = duration ? time / duration : 0

  return (
    <section className={`container ${styles.hero}`}>
      <div className={styles.heroText}>
        <span className="eyebrow">Né au Gabon · fait pour le monde</span>
        <h1>
          Toutes les <span className={styles.ember}>cordes</span><br />
          de <span className={styles.accent}>l'Afrique</span>
        </h1>
        <p className={styles.lead}>
          Tsambi connecte beatmakers, artistes et mélomanes — de Libreville à Lagos, de Dakar à la diaspora.
          Écoutez, collaborez, téléchargez des packs gratuits.
        </p>
        <div className={styles.ctas}>
          <Link to="/marketplace" className="btn btn-primary"><Headphones size={17} /> Explorer les sons</Link>
          <Link to="/register" className="btn btn-ghost">Je suis artiste <ArrowRight size={16} /></Link>
        </div>
        <Strings className={styles.heroStrings} />
        <dl className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={styles.nowWrap}>
        <div className={styles.nowCard}>
          <div className={styles.nowTop}>
            <span className={styles.live}><i /> En écoute</span>
            <EqBars count={5} height={14} paused={!playing} />
          </div>
          <div className={styles.nowCover} style={{ '--c': current.waveColor }}>
            <span>{current.emoji}</span>
            <div className={styles.rings} aria-hidden="true"><i /><i /><i /></div>
          </div>
          <div className={styles.nowMeta}>
            <h3>{current.title}</h3>
            <Link to={`/artist/${current.artistId}`}>{current.artist}</Link>
          </div>
          <div
            className={styles.nowWave}
            onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); seek((e.clientX - r.left) / r.width) }}
          >
            <MiniWave seed={current.id * 3.7} color={current.waveColor === '#1f6fff' ? '#00c2ff' : current.waveColor} bars={52} height={38} progress={pct || 0.001} />
          </div>
          <div className={styles.nowTime}><span>{fmtTime(time)}</span><span>{current.dur}</span></div>
          <div className={styles.nowCtrl}>
            <button onClick={prev} aria-label="Précédent"><SkipBack size={18} /></button>
            <button className={styles.nowPlay} onClick={() => play()} aria-label={playing ? 'Pause' : 'Lecture'}>
              {playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" style={{ marginLeft: 3 }} />}
            </button>
            <button onClick={next} aria-label="Suivant"><SkipForward size={18} /></button>
          </div>
        </div>
        <div className={styles.floatTag}><span className="tag tag-neon">{current.tag}</span><span className="faint">{current.bpm} BPM · {current.key}</span></div>
      </div>
    </section>
  )
}

/* ---------------- Marquee ---------------- */
function Marquee() {
  const items = [...GENRES, ...GENRES]
  return (
    <div className={styles.marquee} aria-label="Genres africains">
      <div className={styles.marqueeTrack}>
        {items.map((g, i) => (
          <span key={i} aria-hidden={i >= GENRES.length}>{g}<b>·</b></span>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Artists bento ---------------- */
function ArtistsBento() {
  const { play, isPlaying } = usePlayer()
  const list = ARTISTS.slice(0, 4)

  return (
    <section className="section container">
      <div className="section-head">
        <div>
          <span className="eyebrow">Les voix du moment</span>
          <h2>Artistes à suivre</h2>
        </div>
        <Link to="/artists" className="btn btn-ghost btn-sm">Tous les artistes <ArrowRight size={15} /></Link>
      </div>

      <div className={styles.bento}>
        {list.map((a) => {
          const tracks = beatsByArtist(a.id)
          return (
            <article key={a.id} className={`${styles.artist} ${a.featured ? styles.featured : ''}`} style={{ '--g': a.gradient }}>
              <div className={styles.artistHead}>
                <span className="avatar" style={{ width: a.featured ? 64 : 48, height: a.featured ? 64 : 48, background: a.gradient, fontSize: a.featured ? '1.3rem' : '1rem' }}>{a.initials}</span>
                <span className={`tag ${a.type === 'Beatmaker' ? 'tag-neon' : 'tag-gold'}`}>{a.type}</span>
              </div>
              <div>
                <h3><Link to={`/artist/${a.id}`}>{a.name}</Link></h3>
                <p className="faint" style={{ fontSize: '0.82rem' }}>{a.city}</p>
              </div>
              <MiniWave seed={a.id * 5.1} color={a.waveColor} bars={a.featured ? 60 : 34} height={a.featured ? 54 : 30} />
              {a.featured && <p className={styles.bio}>{a.bio}</p>}
              <ul className={styles.tracks}>
                {tracks.slice(0, a.featured ? 3 : 1).map((t) => (
                  <li key={t.id}>
                    <button onClick={() => play(t)} aria-label={`Écouter ${t.title}`} className={isPlaying(t.id) ? styles.on : ''}>
                      {isPlaying(t.id) ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
                    </button>
                    <span>{t.title}</span>
                    <span className="faint">{t.dur}</span>
                  </li>
                ))}
              </ul>
              <div className={styles.artistFoot}>
                <span><strong>{a.plays}</strong> écoutes</span>
                <Link to={`/artist/${a.id}`} aria-label={`Profil de ${a.name}`}><ArrowRight size={16} /></Link>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
