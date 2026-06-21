import fs from 'fs'
import path from 'path'
import { Exercise, Trail } from './types'

export function getAllExercises(): Exercise[] {
  const dir = path.join(process.cwd(), 'src/data/exercises')
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort()
  return files.map(file => {
    const content = fs.readFileSync(path.join(dir, file), 'utf-8')
    return JSON.parse(content) as Exercise
  })
}

export function getExerciseById(id: string): Exercise | undefined {
  return getAllExercises().find(e => e.id === id)
}

export function getExercisesByTrail(trail: Trail): Exercise[] {
  return getAllExercises().filter(e => e.trail === trail).sort((a, b) => a.order - b.order)
}
