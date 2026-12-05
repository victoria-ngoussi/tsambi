import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import toast from 'react-hot-toast'
import AuthShell from './AuthShell'
import styles from './Auth.module.css'

const ROLES = [
  { id: 'artist', emoji: '🎤', title: 'Artiste', desc: 'Je publie mes beats, voix et packs.', back: 'Dashboard, uploads, stats d’écoute, contact WhatsApp.' },
  { id: 'user', emoji: '👤', title: 'Utilisateur', desc: 'J’écoute, je télécharge, je découvre.', back: 'Playlists, packs gratuits, suivre vos artistes.' },
]

export default function Register() {
  const [email, setEmail] = useState('')
  const [pwd, setPwd] = useState('')
  const [role, setRole] = useState('artist')
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    if (!email || pwd.length < 8) return toast.error('Email requis et mot de passe de 8 caractères minimum')
    toast.success(`Compte ${role === 'artist' ? 'artiste' : 'utilisateur'} créé (démo)`)
    navigate(role === 'artist' ? '/dashboard' : '/marketplace')
  }

  return (
    <AuthShell title="Rejoindre Tsambi" subtitle="Une corde de plus à l'instrument.">
      <form className={styles.form} onSubmit={submit} noValidate>
        <fieldset className={styles.roles}>
          <legend>Je suis…</legend>
          {ROLES.map((r) => (
            <label key={r.id} className={`${styles.role} ${role === r.id ? styles.roleOn : ''}`}>
              <input type="radio" name="role" value={r.id} checked={role === r.id} onChange={() => setRole(r.id)} />
              <span className={styles.flip}>
                <span className={styles.front}>
                  <span className={styles.emoji}>{r.emoji}</span>
                  <strong>{r.title}</strong>
                  <small>{r.desc}</small>
                </span>
                <span className={styles.back}>
                  <strong>{r.title}</strong>
                  <small>{r.back}</small>
                </span>
              </span>
            </label>
          ))}
        </fieldset>
        <div className="field">
          <label htmlFor="r-email">Email</label>
          <input id="r-email" className="input" type="email" autoComplete="email" placeholder="vous@exemple.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="r-pwd">Mot de passe</label>
          <input id="r-pwd" className="input" type="password" autoComplete="new-password" placeholder="8 caractères minimum" value={pwd} onChange={(e) => setPwd(e.target.value)} required minLength={8} />
          <div className={styles.meter} aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => <i key={i} className={pwd.length >= (i + 1) * 3 ? styles.meterOn : ''} />)}
          </div>
        </div>
        <button className="btn btn-primary" type="submit"><UserPlus size={17} /> Créer mon compte</button>
        <p className={styles.switch}>Déjà membre ? <Link to="/login">Se connecter</Link></p>
      </form>
    </AuthShell>
  )
}
