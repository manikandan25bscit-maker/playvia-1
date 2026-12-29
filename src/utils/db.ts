import { QUIZ_QUESTIONS } from '../data/quizzes'
import type { QuizQuestion } from '../types'

const DB_NAME = 'playvia_civic_db'
const DB_VERSION = 1

export type StoreName = 'users' | 'questions' | 'scores' | 'achievements' | 'progress'

export interface DBUser {
  id: string
  name: string
  email: string
  createdAt: string
}

export interface DBScore {
  id: string
  userId: string
  topic: string
  score: number
  total: number
  percentage: number
  date: string
}

export interface DBAchievement {
  id: string
  userId: string
  badgeId: string
  unlockedAt: string
}

export interface DBProgress {
  userId: string
  xp: number
  streak: number
  completedModules: string[]
  completedScenarios: string[]
  updatedAt: string
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains('users')) {
        db.createObjectStore('users', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains('questions')) {
        db.createObjectStore('questions', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains('scores')) {
        db.createObjectStore('scores', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains('achievements')) {
        db.createObjectStore('achievements', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains('progress')) {
        db.createObjectStore('progress', { keyPath: 'userId' })
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function putRecord<T>(storeName: StoreName, value: T): Promise<void> {
  const db = await openDatabase()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite')
    tx.objectStore(storeName).put(value)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function getAllRecords<T>(storeName: StoreName): Promise<T[]> {
  const db = await openDatabase()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly')
    const req = tx.objectStore(storeName).getAll()
    req.onsuccess = () => resolve((req.result as T[]) ?? [])
    req.onerror = () => reject(req.error)
  })
}

export async function seedQuestionsIfEmpty(): Promise<number> {
  const existing = await getAllRecords<QuizQuestion>('questions')
  if (existing.length > 0) return existing.length

  const db = await openDatabase()
  return new Promise((resolve, reject) => {
    const tx = db.transaction('questions', 'readwrite')
    const store = tx.objectStore('questions')
    for (const q of QUIZ_QUESTIONS) {
      store.put(q)
    }
    tx.oncomplete = () => resolve(QUIZ_QUESTIONS.length)
    tx.onerror = () => reject(tx.error)
  })
}

export async function getDatabaseStats(): Promise<Record<StoreName, number>> {
  const [users, questions, scores, achievements, progress] = await Promise.all([
    getAllRecords('users'),
    getAllRecords('questions'),
    getAllRecords('scores'),
    getAllRecords('achievements'),
    getAllRecords('progress'),
  ])
  return {
    users: users.length,
    questions: questions.length,
    scores: scores.length,
    achievements: achievements.length,
    progress: progress.length,
  }
}
