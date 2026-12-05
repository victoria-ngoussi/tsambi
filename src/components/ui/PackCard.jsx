import { Download, ShoppingBag } from 'lucide-react'
import toast from 'react-hot-toast'
import { artistById } from '../../data/mock'
import styles from './PackCard.module.css'

export default function PackCard({ pack, className = '', style }) {
  const artist = artistById(pack.artistId)
  const onClick = () =>
    toast.success(pack.free ? `Téléchargement de « ${pack.name} » lancé (démo)` : `« ${pack.name} » ajouté au panier (démo)`)

  return (
    <article className={`${styles.card} ${className}`} style={style}>
      <div className={styles.cover} style={{ background: pack.gradient }}>
        <span className={styles.emoji} aria-hidden="true">{pack.emoji}</span>
        <span className={`tag ${pack.free ? 'tag-green' : 'tag-gold'} ${styles.price}`}>{pack.free ? 'Gratuit' : `${pack.price} €`}</span>
        <div className={styles.lines} aria-hidden="true"><i /><i /><i /><i /><i /></div>
      </div>
      <div className={styles.body}>
        <h3>{pack.name}</h3>
        <p className={styles.by}>par {artist?.name}</p>
        <p className={styles.desc}>{pack.desc}</p>
        <div className={styles.foot}>
          <span className="faint">{pack.count} fichiers · {pack.size}</span>
          <button className="btn btn-ghost btn-sm" onClick={onClick}>
            {pack.free ? <><Download size={15} /> Télécharger</> : <><ShoppingBag size={15} /> Acheter</>}
          </button>
        </div>
      </div>
    </article>
  )
}
