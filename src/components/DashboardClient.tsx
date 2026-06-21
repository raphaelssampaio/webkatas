'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Exercise, Language, TRAILS } from '@/lib/types'
import { getProgress } from '@/lib/progress'
import { useI18n } from '@/lib/i18n'

interface DashboardClientProps {
  exercises: Exercise[]
}

export default function DashboardClient({ exercises }: DashboardClientProps) {
  const [language, setLanguage] = useState<Language>('en')
  const [completed, setCompleted] = useState<string[]>([])

  useEffect(() => {
    const progress = getProgress()
    setLanguage(progress.language)
    setCompleted(progress.completedExercises)
  }, [])

  const t = useI18n(language)

  const sortedExercises = [...exercises].sort((a, b) => a.order - b.order)
  const nextExercise =
    sortedExercises.find((e) => !completed.includes(e.id)) ?? sortedExercises[0]

  return (
    <div className="min-h-screen bg-background text-text px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-primary">{t.progress}</h1>
        <Link href="/" className="text-textMuted hover:text-text text-sm">
          {t.backToTrails}
        </Link>
      </div>

      {nextExercise && (
        <Link
          href={`/exercise/${nextExercise.id}`}
          className="inline-block bg-primary text-background font-semibold rounded px-5 py-3 mb-10 hover:opacity-90"
        >
          {t.continueWhere}
        </Link>
      )}

      <div className="grid gap-6 md:grid-cols-2 mb-10">
        {TRAILS.map((trail) => {
          const trailExercises = sortedExercises.filter((e) => e.trail === trail.id)
          const doneCount = trailExercises.filter((e) => completed.includes(e.id)).length
          const pct = trailExercises.length
            ? Math.round((doneCount / trailExercises.length) * 100)
            : 0

          return (
            <div key={trail.id} className="bg-surface border border-accent rounded-lg p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">{trail.emoji}</span>
                <h2 className="font-semibold" style={{ color: trail.color }}>
                  {trail.title[language]}
                </h2>
                <span className="ml-auto text-sm text-textMuted">
                  {doneCount}/{trailExercises.length}
                </span>
              </div>

              <div className="w-full h-2 bg-accent rounded overflow-hidden">
                <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
              </div>

              <ul className="mt-4 space-y-1">
                {trailExercises.map((ex) => (
                  <li key={ex.id}>
                    <Link
                      href={`/exercise/${ex.id}`}
                      className="flex items-center gap-2 text-sm text-text hover:text-primary"
                    >
                      <span>{completed.includes(ex.id) ? '✅' : '⬜'}</span>
                      <span>{ex.title[language]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>

      <div className="flex flex-col items-center gap-2">
        <span className="text-textMuted text-sm">{t.supportProject}</span>
        <a
          href="https://buymeacoffee.com/rsscode"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#FFDD00] text-black font-semibold px-5 py-3 rounded-lg hover:opacity-90"
        >
          {t.buyMeCoffee}
        </a>
      </div>
    </div>
  )
}
