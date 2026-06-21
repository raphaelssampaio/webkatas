'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Exercise, LANGUAGE_NAMES, Language, TRAILS, Trail } from '@/lib/types'
import { getProgress, setLanguage as persistLanguage } from '@/lib/progress'
import { useI18n } from '@/lib/i18n'

interface OnboardingClientProps {
  exercises: Exercise[]
}

export default function OnboardingClient({ exercises }: OnboardingClientProps) {
  const [language, setLanguageState] = useState<Language>('en')

  useEffect(() => {
    setLanguageState(getProgress().language)
  }, [])

  const t = useI18n(language)

  function handleLanguageChange(lang: Language) {
    setLanguageState(lang)
    persistLanguage(lang)
  }

  function firstExerciseIdFor(trailId: Trail): string | undefined {
    return exercises
      .filter((e) => e.trail === trailId)
      .sort((a, b) => a.order - b.order)[0]?.id
  }

  return (
    <div className="min-h-screen bg-background text-text px-6 py-10">
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-3xl font-bold text-primary">{t.appName}</h1>
        <select
          value={language}
          onChange={(e) => handleLanguageChange(e.target.value as Language)}
          className="bg-surface border border-accent rounded px-3 py-2 text-text text-sm"
        >
          {Object.entries(LANGUAGE_NAMES).map(([code, name]) => (
            <option key={code} value={code}>
              {name}
            </option>
          ))}
        </select>
      </div>

      <p className="text-textMuted mb-10 max-w-2xl">{t.tagline}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TRAILS.map((trail) => {
          const count = exercises.filter((e) => e.trail === trail.id).length
          const firstId = firstExerciseIdFor(trail.id)
          return (
            <div
              key={trail.id}
              className="bg-surface border border-accent rounded-lg p-6 flex flex-col gap-3"
            >
              <div className="text-4xl">{trail.emoji}</div>
              <h2 className="text-xl font-semibold" style={{ color: trail.color }}>
                {trail.title[language]}
              </h2>
              <p className="text-textMuted flex-1">{trail.description[language]}</p>
              <span className="text-sm text-textMuted">
                {count} {t.exercises}
              </span>
              {firstId ? (
                <Link
                  href={`/exercise/${firstId}`}
                  className="bg-primary text-background font-semibold rounded px-4 py-2 text-center hover:opacity-90"
                >
                  {t.start}
                </Link>
              ) : (
                <button
                  disabled
                  className="bg-accent text-textMuted rounded px-4 py-2 cursor-not-allowed"
                >
                  {t.start}
                </button>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-10 flex flex-col items-center gap-2">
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
