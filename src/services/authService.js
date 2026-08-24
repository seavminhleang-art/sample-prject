import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth, isFirebaseConfigured } from '../firebase/config.js'

export async function signIn(email, password) {
  if (isFirebaseConfigured) {
    const cred = await signInWithEmailAndPassword(auth, email, password)
    return cred.user
  }
  // Demo fallback — no backend, just simulate a network round-trip.
  await new Promise((r) => setTimeout(r, 400))
  return { email, uid: 'demo-user' }
}

export async function register(email, password) {
  if (isFirebaseConfigured) {
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    return cred.user
  }
  await new Promise((r) => setTimeout(r, 400))
  return { email, uid: 'demo-user' }
}

export async function signOutUser() {
  if (isFirebaseConfigured) {
    await signOut(auth)
    return
  }
  await new Promise((r) => setTimeout(r, 150))
}

// Spec section 20: ISTAD email accounts auto-receive "Verified ISTAD Member";
// everyone else registers as "Unverified Public User".
export function isIstadEmail(email) {
  return /@istad\.edu\.kh$/i.test((email || '').trim())
}
