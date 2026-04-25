'use client'

import Link from 'next/link'
import type { FeedbackReport, QuestionFeedback } from '@/types/interview'

interface Props {
  report: FeedbackReport
  onStartOver: () => void
}

function scoreColor(score: number) {
  if (score >= 80) return 'text-emerald-400'
  if (score >= 60) return 'text-amber-400'
  return 'text-red-400'
}

function scoreBarColor(score: number) {
  if (score >= 80) return 'bg-emerald-500'
  if (score >= 60) return 'bg-amber-500'
  return 'bg-red-500'
}

function ScoreBar({ label, score }: { label: string; score: number }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-xs text-slate-400">{label}</span>
        <span className={`text-xs font-bold ${scoreColor(score)}`}>{score}/100</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-navy-lighter overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${scoreBarColor(score)}`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  )
}

function QuestionCard({ item, index }: { item: QuestionFeedback; index: number }) {
  return (
    <div className="card-glass rounded-xl p-6 space-y-4">
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 flex h-6 w-6 items-center justify-center rounded-full bg-gold/10 text-xs font-bold text-gold">
          {index + 1}
        </span>
        <p className="text-sm font-medium text-white leading-snug">{item.question}</p>
      </div>

      <div className="space-y-3 pl-9">
        <ScoreBar label="Content Quality" score={item.content_score} />
        <ScoreBar label="Structure" score={item.structure_score} />

        <div className="rounded-lg border border-gold/20 bg-gold/5 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold mb-1">Tip</p>
          <p className="text-xs leading-relaxed text-slate-300">{item.improvement_tip}</p>
        </div>
      </div>
    </div>
  )
}

function OverallScore({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 40
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-28 w-28">
        <svg className="rotate-[-90deg]" viewBox="0 0 100 100" width="112" height="112">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#1E3450" strokeWidth="10" />
          <circle
            cx="50" cy="50" r="40" fill="none"
            stroke={score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444'}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-3xl font-bold ${scoreColor(score)}`}>{score}</span>
          <span className="text-xs text-slate-500">/ 100</span>
        </div>
      </div>
      <p className="mt-2 text-sm font-medium text-slate-300">Overall Score</p>
    </div>
  )
}

export default function FeedbackReportView({ report, onStartOver }: Props) {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Your Feedback Report</h1>
          <p className="mt-1 text-sm text-slate-400">Here&apos;s how you performed across all 6 questions.</p>
        </div>
        <OverallScore score={report.overall_score} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="card-glass rounded-xl p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-3">Strengths</p>
          <ul className="space-y-2">
            {report.strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="mt-0.5 text-emerald-400">✓</span>
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="card-glass rounded-xl p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-3">Areas to Improve</p>
          <ul className="space-y-2">
            {report.areas_to_improve.map((a, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="mt-0.5 text-amber-400">→</span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <h2 className="text-base font-semibold text-white mb-4">Question-by-question breakdown</h2>
        <div className="space-y-4">
          {report.questions.map((item, i) => (
            <QuestionCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>

      <div className="card-glass rounded-xl p-8 text-center border-gold/20">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-2">Ready to go further?</p>
        <h3 className="text-xl font-bold text-white mb-2">Work on these areas with an expert coach</h3>
        <p className="text-sm text-slate-400 mb-6">
          Our vetted coaches have seen these exact patterns before. A 60-minute session can compress months of self-practice.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/coaches"
            className="rounded-lg bg-gold px-6 py-3 text-sm font-semibold text-navy transition-all hover:bg-gold-light"
          >
            Book a Coach to Work on These Areas
          </Link>
          <button
            onClick={onStartOver}
            className="rounded-lg border border-navy-border px-6 py-3 text-sm font-semibold text-slate-300 transition-colors hover:border-gold/40 hover:text-white"
          >
            Practice Again
          </button>
        </div>
      </div>
    </div>
  )
}
