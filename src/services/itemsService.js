import { collection, getDocs, addDoc, query, orderBy, serverTimestamp, updateDoc, doc } from 'firebase/firestore'
import { isFirebaseConfigured, db } from '../firebase/config.js'
import { ITEMS as MOCK_ITEMS, COMMENTS_BY_ITEM as MOCK_COMMENTS } from '../data/mockData.js'

let localItems = MOCK_ITEMS.map((i) => ({ ...i }))
let localComments = Object.fromEntries(Object.entries(MOCK_COMMENTS).map(([k, v]) => [k, v.map((c) => ({ ...c }))]))
let nextItemId = 2000
let nextCommentId = 8000

export async function getItems() {
  if (isFirebaseConfigured) {
    const snap = await getDocs(query(collection(db, 'items'), orderBy('createdAt', 'desc')))
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
  }
  return Promise.resolve(localItems)
}

export async function getItemById(id) {
  const list = await getItems()
  return list.find((i) => String(i.id) === String(id)) || null
}

export async function addItem({ title, type, cat, loc, desc }) {
  const payload = { title, type, cat, loc, desc, time: 'just now', match: null, status: type === 'lost' ? 'Searching' : 'Unclaimed' }
  if (isFirebaseConfigured) {
    const ref = await addDoc(collection(db, 'items'), { ...payload, createdAt: serverTimestamp() })
    return ref.id
  }
  const id = ++nextItemId
  localItems = [{ id, ...payload }, ...localItems]
  return id
}

// ===================== Item discussion (AskKh-powered) =====================
// This is what actually ties AskKh (Q&A) to IFoundIt (Lost & Found): every
// item gets its own comment thread so the community can ask the
// finder/owner questions directly on the post — same interaction model as
// the forum, applied to a specific item instead of a general question.

export async function getItemComments(itemId) {
  if (isFirebaseConfigured) {
    const snap = await getDocs(collection(db, 'items', String(itemId), 'comments'))
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
  }
  return Promise.resolve(localComments[itemId] || [])
}

export async function addItemComment(itemId, { author, body }) {
  const payload = { author, body, time: 'just now' }
  if (isFirebaseConfigured) {
    const ref = await addDoc(collection(db, 'items', String(itemId), 'comments'), { ...payload, createdAt: serverTimestamp() })
    await updateDoc(doc(db, 'items', String(itemId)), { commentCount: (localComments[itemId]?.length || 0) + 1 })
    return ref.id
  }
  const id = ++nextCommentId
  const comment = { id, ...payload }
  localComments[itemId] = [...(localComments[itemId] || []), comment]
  return id
}
