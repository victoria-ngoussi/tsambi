import { useSyncExternalStore } from 'react'

/**
 * Session de démo, en attendant un vrai backend.
 * On garde dans le navigateur le nom, l'email et le rôle du compte créé
 * (jamais le mot de passe), pour que le studio et la navbar affichent la bonne personne.
 */
const KEY = 'tsambi:user'
const listeners = new Set()

function read() {
  try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null }
}
let user = read()

function emit() { listeners.forEach((l) => l()) }

export function signIn({ name, email, role }) {
  user = { name: name.trim(), email: email.trim().toLowerCase(), role }
  localStorage.setItem(KEY, JSON.stringify(user))
  emit()
  return user
}

export function signOut() {
  user = null
  localStorage.removeItem(KEY)
  emit()
}

/** Compte déjà créé sur ce navigateur avec cet email, s'il existe. */
export function knownAccount(email) {
  const saved = read()
  return saved && saved.email === email.trim().toLowerCase() ? saved : null
}

export function useUser() {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => listeners.delete(fn) },
    () => user,
  )
}
