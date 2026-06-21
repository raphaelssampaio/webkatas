import { UserProgress, Language } from './types'

const STORAGE_KEY = 'webkatas_progress'

export function getProgress(): UserProgress {
  if (typeof window === 'undefined') return { completedExercises: [], language: 'en' }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : { completedExercises: [], language: 'en' }
  } catch {
    return { completedExercises: [], language: 'en' }
  }
}

export function markComplete(id: string): void {
  const progress = getProgress()
  if (!progress.completedExercises.includes(id)) {
    progress.completedExercises.push(id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }
}

export function setLanguage(lang: Language): void {
  const progress = getProgress()
  progress.language = lang
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

export function isComplete(id: string): boolean {
  return getProgress().completedExercises.includes(id)
}
