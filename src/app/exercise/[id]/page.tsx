import { redirect } from 'next/navigation'
import { getAllExercises, getExerciseById } from '@/lib/exercises'
import ExerciseClient from '@/components/ExerciseClient'

interface ExercisePageProps {
  params: { id: string }
}

export default function ExercisePage({ params }: ExercisePageProps) {
  const exercise = getExerciseById(params.id)

  if (!exercise) {
    redirect('/')
  }

  const trailExercises = getAllExercises()
    .filter((e) => e.trail === exercise.trail)
    .sort((a, b) => a.order - b.order)
  const currentIndex = trailExercises.findIndex((e) => e.id === exercise.id)
  const prevId = currentIndex > 0 ? trailExercises[currentIndex - 1].id : null
  const nextId =
    currentIndex >= 0 && currentIndex < trailExercises.length - 1
      ? trailExercises[currentIndex + 1].id
      : null

  return <ExerciseClient exercise={exercise} prevId={prevId} nextId={nextId} />
}
