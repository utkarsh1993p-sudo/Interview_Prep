'use client'

import { useState, useEffect, useCallback } from 'react'

interface Props {
  questions: string[]
  onComplete: (answers: string[]) => void
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export default function InterviewSession({ questions, onComplete }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<string[]>(Array(questions.length).fill(''))
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    setElapsed(0)
    const interval = setInterval(() => setElapsed((s) => s + 1), 1000)
    return () => clearInterval(interval)
  }, [currentIndex])

  const currentAnswer = answers[currentIndex] ?? ''
  const isLast = currentIndex === questions.length - 1
  const progress = ((currentIndex + 1) / questions.length) * 100

  const handleAnswerChange = useCallback(
    (value: string) => {
      setAnswers((prev) => {
        const next = [...prev]
        next[currentIndex] = value
        return next
      })
    },
    [currentIndex]
  )

  const handleNext = () => {
    if (isLast) {
      onComplete(answers)
    } else {
      setCurrentIndex((i) => i + 1)
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-400">
          Question {currentIndex + 1} of {questions.length}
        </span>
        <span className="flex items-center gap-1.5 rounded-full border border-navy-border bg-navy-light px-3 py-1 text-xs font-mono text-gold">
          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          {formatTime(elapsed)}
        </span>
      </div>

      <div className="mb-6 h-1.5 w-full rounded-full bg-navy-lighter overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="card-glass rounded-xl p-8 space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-3">
            Question {currentIndex + 1}
          </p>
          <p className="text-lg font-medium leading-relaxed text-white">
            {questions[currentIndex]}
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2">Your answer</label>
          <textarea
            rows={10}
            value={currentAnswer}
            onChange={(e) => handleAnswerChange(e.target.value)}
            placeholder="Take your time. Use the STAR method — Situation, Task, Action, Result — to structure your answer…"
            className="w-full rounded-lg border border-navy-border bg-navy px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30 resize-none"
            autoFocus
          />
          <p className="mt-1 text-xs text-slate-600">{currentAnswer.trim().split(/\s+/).filter(Boolean).length} words</p>
        </div>

        <div className="flex items-center justify-between pt-2">
          {currentIndex > 0 ? (
            <button
              onClick={() => setCurrentIndex((i) => i - 1)}
              className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
            >
              ← Previous
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={handleNext}
            className="rounded-lg bg-gold px-6 py-2.5 text-sm font-semibold text-navy transition-all hover:bg-gold-light"
          >
            {isLast ? 'Get My Feedback →' : 'Next Question →'}
          </button>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-slate-600">
        You can go back and edit previous answers before submitting.
      </p>
    </div>
  )
}
