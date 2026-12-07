import { Download, ShoppingBag } from 'lucide-react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { artistById } from '../../data/mock'
import Sleeve, { seedFor } from './Sleeve'
import styles from './PackCard.module.css'

/** Un pack se présente comme un double album : deux pochettes l'une derrière l'autre. */
export default function PackCard({ pack, className = '' }) {
  const artist = artistById(pack.artistId)
  const onClick = () =>
    toast.success(pack.free ? `Téléchargement de « ${pack.name} » lancé (démo)` : `« ${pack.name} » ajouté au panier (démo)`)

  return (
    <article className={`${styles.pack} ${className}`}>
      <div className={styles.stack}>
        <Sleeve seed={seedFor.pack(pack) + 3} bare className={styles.back} />
        <Sleeve seed={seedFor.pack(pack)} title={pack.name} sub={`${pack.count} sons`} className={styles.front} />
      </div>
      <div className={styles.body}>
        <h3>{pack.name}</h3>
        {artist && <p className={styles.by}>par <Link to={`/artist/${artist.id}`}>{artist.name}</Link></p>}
        <p className={styles.desc}>{pack.desc}</p>
        <div className={styles.foot}>
          <strong className={pack.free ? styles.free : ''}>{pack.free ? 'Gratuit' : `${pack.price} €`}</strong>
          <span className="faint type">{pack.size}</span>
          <button className="btn btn-line btn-sm" onClick={onClick}>
            {pack.free ? <><Download size={15} /> Télécharger</> : <><ShoppingBag size={15} /> Acheter</>}
          </button>
        </div>
      </div>
    </article>
  )
}
