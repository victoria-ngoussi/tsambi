import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LogIn } from 'lucide-react'
import toast from 'react-hot-toast'
import AuthShell from './AuthShell'
import { knownAccount, signIn } from '../lib/session'
import styles from './Auth.module.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [pwd, setPwd] = useState('')
  const [show, setShow] = useState(false)
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    if (!email || !pwd) return toast.error('Email et mot de passe requis')
    // Démo : on retrouve le compte créé sur ce navigateur, sinon on prend le début de l'email
    const known = knownAccount(email)
    const u = signIn(known || { name: email.split('@')[0], email, role: 'user' })
    toast.success(`Bon retour, ${u.name} (démo)`)
    navigate(u.role === 'artist' ? '/dashboard' : '/marketplace')
  }

  return (
    <AuthShell title="Bon retour" subtitle="Reprenez là où la musique s'est arrêtée.">
      <form className={styles.form} onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" className="input" type="email" autoComplete="email" placeholder="vous@exemple.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="pwd">Mot de passe</label>
          <div className={styles.pwd}>
            <input id="pwd" className="input" type={show ? 'text' : 'password'} autoComplete="current-password" placeholder="••••••••" value={pwd} onChange={(e) => setPwd(e.target.value)} required />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}>
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>
        <button className="btn btn-primary" type="submit"><LogIn size={17} /> Se connecter</button>
        <p className={styles.switch}>Pas encore de compte ? <Link to="/register">Rejoindre Tsambi</Link></p>
      </form>
    </AuthShell>
  )
}
