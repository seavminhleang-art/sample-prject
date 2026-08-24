import {
  collection, getDocs, addDoc, doc, updateDoc, query, orderBy, serverTimestamp, increment,
} from 'firebase/firestore'
import { isFirebaseConfigured, db } from '../firebase/config.js'
import { QUESTIONS as MOCK_QUESTIONS, ANSWERS_BY_QUESTION as MOCK_ANSWERS } from '../data/mockData.js'

// In-memory fallback "database" — lets the demo behave like a real backend
// (posts persist for the session, answers accumulate, etc.) even with zero
// Firebase setup. Swap points are marked below for when Firestore is wired up.
let localQuestions = MOCK_QUESTIONS.map((q) => ({ ...q }))
let localAnswers = Object.fromEntries(Object.entries(MOCK_ANSWERS).map(([k, v]) => [k, v.map((a) => ({ ...a }))]))
let nextQuestionId = 1000
let nextAnswerId = 5000

export async function getQuestions() {
  if (isFirebaseConfigured) {
    const snap = await getDocs(query(collection(db, 'questions'), orderBy('createdAt', 'desc')))
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
  }
  return Promise.resolve(localQuestions)
}

export async function getQuestionById(id) {
  const list = await getQuestions()
  return list.find((q) => String(q.id) === String(id)) || null
}

export async function getQuestionsByLinkedItem(itemId) {
  const list = await getQuestions()
  return list.filter((q) => String(q.linkedItemId) === String(itemId))
}

export async function addQuestion({ title, tag, body, author, linkedItemId = null }) {
  const payload = {
    title, titleKm: title, body, bodyKm: body, tag, author, linkedItemId,
    votes: 0, answerCount: 0, resolved: false, time: 'just now',
  }
  if (isFirebaseConfigured) {
    const ref = await addDoc(collection(db, 'questions'), { ...payload, createdAt: serverTimestamp() })
    return ref.id
  }
  const id = ++nextQuestionId
  localQuestions = [{ id, ...payload }, ...localQuestions]
  return id
}

export async function upvoteQuestion(questionId, delta = 1) {
  if (isFirebaseConfigured) {
    await updateDoc(doc(db, 'questions', String(questionId)), { votes: increment(delta) })
    return
  }
  localQuestions = localQuestions.map((q) => (String(q.id) === String(questionId) ? { ...q, votes: q.votes + delta } : q))
}

export async function getAnswers(questionId) {
  if (isFirebaseConfigured) {
    const snap = await getDocs(collection(db, 'questions', String(questionId), 'answers'))
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
  }
  return Promise.resolve(localAnswers[questionId] || [])
}

export async function addAnswer(questionId, { author, body }) {
  const payload = { author, body, bodyKm: body, votes: 0, accepted: false, time: 'just now' }
  if (isFirebaseConfigured) {
    const ref = await addDoc(collection(db, 'questions', String(questionId), 'answers'), { ...payload, createdAt: serverTimestamp() })
    await updateDoc(doc(db, 'questions', String(questionId)), { answerCount: increment(1) })
    return ref.id
  }
  const id = ++nextAnswerId
  const answer = { id, ...payload }
  localAnswers[questionId] = [...(localAnswers[questionId] || []), answer]
  localQuestions = localQuestions.map((q) => (String(q.id) === String(questionId) ? { ...q, answerCount: q.answerCount + 1 } : q))
  return id
}

export async function voteAnswer(questionId, answerId, delta = 1) {
  if (isFirebaseConfigured) {
    await updateDoc(doc(db, 'questions', String(questionId), 'answers', String(answerId)), { votes: increment(delta) })
    return
  }
  localAnswers[questionId] = (localAnswers[questionId] || []).map((a) => (String(a.id) === String(answerId) ? { ...a, votes: a.votes + delta } : a))
}

export async function acceptAnswer(questionId, answerId) {
  if (isFirebaseConfigured) {
    const snap = await getDocs(collection(db, 'questions', String(questionId), 'answers'))
    await Promise.all(snap.docs.map((d) => updateDoc(d.ref, { accepted: d.id === String(answerId) })))
    await updateDoc(doc(db, 'questions', String(questionId)), { resolved: true })
    return
  }
  localAnswers[questionId] = (localAnswers[questionId] || []).map((a) => ({ ...a, accepted: String(a.id) === String(answerId) }))
  localQuestions = localQuestions.map((q) => (String(q.id) === String(questionId) ? { ...q, resolved: true } : q))
}
