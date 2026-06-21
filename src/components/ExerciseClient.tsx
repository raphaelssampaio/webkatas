'use client'

import { ReactNode, useEffect, useState } from 'react'
import Link from 'next/link'
import CodeEditor from './CodeEditor'
import PreviewPanel from './PreviewPanel'
import { Exercise, LANGUAGE_NAMES, Language, TRAILS } from '@/lib/types'
import { getProgress, markComplete, setLanguage as persistLanguage } from '@/lib/progress'
import { runTests, TestResult } from '@/lib/runner'
import { useI18n } from '@/lib/i18n'

interface ExerciseClientProps {
  exercise: Exercise
  prevId: string | null
  nextId: string | null
}

const SHOW_SOLUTION_THRESHOLD = 3

function renderInline(line: string): ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="bg-accent text-primary px-1 py-0.5 rounded text-xs">
          {part.slice(1, -1)}
        </code>
      )
    }
    return <span key={i}>{part}</span>
  })
}

function renderMarkdown(text: string): ReactNode {
  const lines = text.split('\n')
  return lines.map((line, i) => (
    <span key={i}>
      {renderInline(line)}
      {i < lines.length - 1 && <br />}
    </span>
  ))
}

export default function ExerciseClient({ exercise, prevId, nextId }: ExerciseClientProps) {
  const [language, setLanguageState] = useState<Language>('en')
  const [code, setCode] = useState(exercise.starter)
  const [results, setResults] = useState<TestResult[] | null>(null)
  const [running, setRunning] = useState(false)
  const [failedAttempts, setFailedAttempts] = useState(0)

  useEffect(() => {
    setLanguageState(getProgress().language)
  }, [])

  useEffect(() => {
    setCode(exercise.starter)
    setResults(null)
    setFailedAttempts(0)
  }, [exercise.id, exercise.starter])

  const t = useI18n(language)

  function handleLanguageChange(lang: Language) {
    setLanguageState(lang)
    persistLanguage(lang)
  }

  const trailInfo = TRAILS.find((tr) => tr.id === exercise.trail)

  async function handleRun() {
    setRunning(true)
    try {
      const testResults = await runTests(code, exercise.tests, exercise.trail)
      setResults(testResults)
      const allPassed = testResults.every((r) => r.passed)
      if (allPassed) {
        markComplete(exercise.id)
        setFailedAttempts(0)
      } else {
        setFailedAttempts((prev) => prev + 1)
      }
    } catch {
      setResults([{ passed: false, message: t.testTimeout }])
      setFailedAttempts((prev) => prev + 1)
    } finally {
      setRunning(false)
    }
  }

  function handleShowSolution() {
    setCode(exercise.solution)
  }

  const allPassed = !!results && results.length > 0 && results.every((r) => r.passed)
  const someFailed = !!results && results.length > 0 && !allPassed

  return (
    <div className="min-h-screen bg-background text-text flex flex-col">
      <header className="flex items-center justify-between px-6 py-4 border-b border-accent">
        <Link href="/dashboard" className="text-textMuted hover:text-text text-sm">
          ← {t.backToDashboard}
        </Link>
        <select
          value={language}
          onChange={(e) => handleLanguageChange(e.target.value as Language)}
          className="bg-surface border border-accent rounded px-3 py-1 text-sm text-text"
        >
          {Object.entries(LANGUAGE_NAMES).map(([code2, name]) => (
            <option key={code2} value={code2}>
              {name}
            </option>
          ))}
        </select>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[30%_35%_35%] gap-4 p-4">
        <section className="bg-surface border border-accent rounded-lg p-5 overflow-y-auto">
          {trailInfo && (
            <span
              className="inline-block text-xs font-semibold px-2 py-1 rounded mb-3"
              style={{ backgroundColor: trailInfo.color, color: '#0f172a' }}
            >
              {trailInfo.emoji} {trailInfo.title[language]}
            </span>
          )}
          <h1 className="text-xl font-bold mb-4">{exercise.title[language]}</h1>

          <h2 className="text-sm font-semibold text-primary mb-1">{t.theory}</h2>
          <p className="text-textMuted text-sm mb-4 leading-relaxed">
            {renderMarkdown(exercise.theory[language])}
          </p>

          <h2 className="text-sm font-semibold text-primary mb-1">{t.instructions}</h2>
          <p className="text-text text-sm leading-relaxed">
            {renderMarkdown(exercise.instructions[language])}
          </p>

          <div className="flex justify-between mt-6">
            {prevId ? (
              <Link
                href={`/exercise/${prevId}`}
                className="text-sm text-textMuted hover:text-primary"
              >
                ← {t.prevExercise}
              </Link>
            ) : (
              <span />
            )}
            {nextId ? (
              <Link
                href={`/exercise/${nextId}`}
                className="text-sm text-textMuted hover:text-primary"
              >
                {t.nextExercise} →
              </Link>
            ) : (
              <span />
            )}
          </div>
        </section>

        <section className="bg-surface border border-accent rounded-lg p-3 flex flex-col">
          <CodeEditor value={code} onChange={setCode} trail={exercise.trail} height="500px" />
          <div className="flex gap-3 mt-3">
            <button
              onClick={handleRun}
              disabled={running}
              className="bg-primary text-background font-semibold rounded px-4 py-2 disabled:opacity-60"
            >
              {running ? t.running : t.run}
            </button>
            {failedAttempts >= SHOW_SOLUTION_THRESHOLD && (
              <button
                onClick={handleShowSolution}
                className="bg-accent text-text rounded px-4 py-2"
              >
                {t.showSolution}
              </button>
            )}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <PreviewPanel code={code} trail={exercise.trail} />
          <div className="bg-surface border border-accent rounded-lg p-4 flex-1 overflow-y-auto">
            <h2 className="text-sm font-semibold text-primary mb-2">{t.testResults}</h2>
            {results === null && <p className="text-textMuted text-sm">{t.runToSeeResults}</p>}
            {results && (
              <ul className="space-y-1">
                {results.map((r, i) => (
                  <li
                    key={i}
                    className={`text-sm ${r.passed ? 'text-green-400' : 'text-red-400'}`}
                  >
                    {r.passed ? '✅' : '❌'} {r.message}
                  </li>
                ))}
              </ul>
            )}
            {allPassed && (
              <p className="text-green-400 font-semibold mt-3">{t.allPassed}</p>
            )}
            {someFailed && (
              <p className="text-red-400 font-semibold mt-3">{t.testsFailed}</p>
            )}
          </div>
        </section>
      </div>

      <footer className="flex flex-col items-center gap-2 py-6">
        <span className="text-textMuted text-sm">{t.supportProject}</span>
        <a
          href="https://buymeacoffee.com/rsscode"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#FFDD00] text-black font-semibold px-5 py-3 rounded-lg hover:opacity-90"
        >
          {t.buyMeCoffee}
        </a>
      </footer>
    </div>
  )
}
