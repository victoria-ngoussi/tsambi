import { useEffect, useState } from 'react'
import { isSoundOn, onSoundChange, setSound } from '../../lib/pluck'
import styles from './SoundToggle.module.css'

/** Active / coupe le son des cordes. L'icône : 3 cordes qui vibrent ou se taisent. */
export default function SoundToggle() {
  const [on, setOn] = useState(isSoundOn)
  useEffect(() => onSoundChange(setOn), [])

  return (
    <button
      className={`${styles.toggle} ${on ? styles.on : ''}`}
      onClick={() => setSound(!on)}
      aria-pressed={on}
      aria-label={on ? 'Couper le son des cordes' : 'Activer le son des cordes'}
      title={on ? 'Son des cordes : activé' : 'Son des cordes : coupé'}
    >
      <span /><span /><span />
    </button>
  )
}
