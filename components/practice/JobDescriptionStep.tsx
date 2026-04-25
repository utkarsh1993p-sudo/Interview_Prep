'use client'

import { INDUSTRIES, INTERVIEW_TYPES, type Industry, type InterviewType } from '@/types/interview'

interface Props {
  jobDescription: string
  industry: Industry
  interviewType: InterviewType
  loading: boolean
  onJobDescriptionChange: (v: string) => void
  onIndustryChange: (v: Industry) => void
  onInterviewTypeChange: (v: InterviewType) => void
  onSubmit: () => void
}

export default function JobDescriptionStep({
  jobDescription,
  industry,
  interviewType,
  loading,
  onJobDescriptionChange,
  onIndustryChange,
  onInterviewTypeChange,
  onSubmit,
}: Props) {
  const canSubmit = jobDescription.trim().length > 30 && !loading

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Start your mock interview</h1>
        <p className="mt-2 text-slate-400">
          Paste a job description and we&apos;ll generate 6 tailored questions in seconds.
        </p>
      </div>

      <div className="card-glass rounded-xl p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Job description or role description
          </label>
          <textarea
            rows={8}
            value={jobDescription}
            onChange={(e) => onJobDescriptionChange(e.target.value)}
            placeholder="Paste the job description here, or describe the role you're preparing for — e.g. 'VP of Corporate Banking at a large private sector bank, responsible for managing a ₹500Cr book…'"
            className="w-full rounded-lg border border-navy-border bg-navy px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30 resize-none"
          />
          <p className="mt-1 text-xs text-slate-600">
            {jobDescription.trim().length} characters{jobDescription.trim().length < 30 ? ' (minimum 30)' : ''}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Industry</label>
            <select
              value={industry}
              onChange={(e) => onIndustryChange(e.target.value as Industry)}
              className="w-full rounded-lg border border-navy-border bg-navy px-4 py-2.5 text-sm text-slate-100 focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
            >
              {INDUSTRIES.map((i) => (
                <option key={i} value={i}>{i}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Interview type</label>
            <select
              value={interviewType}
              onChange={(e) => onInterviewTypeChange(e.target.value as InterviewType)}
              className="w-full rounded-lg border border-navy-border bg-navy px-4 py-2.5 text-sm text-slate-100 focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
            >
              {INTERVIEW_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={onSubmit}
          disabled={!canSubmit}
          className="w-full rounded-lg bg-gold py-3.5 text-sm font-semibold text-navy transition-all hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Generating your interview…
            </span>
          ) : (
            'Generate My Interview'
          )}
        </button>
      </div>
    </div>
  )
}
