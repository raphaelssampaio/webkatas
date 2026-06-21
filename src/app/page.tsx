import { getAllExercises } from '@/lib/exercises'
import OnboardingClient from '@/components/OnboardingClient'

export default function Home() {
  const exercises = getAllExercises()
  return <OnboardingClient exercises={exercises} />
}
