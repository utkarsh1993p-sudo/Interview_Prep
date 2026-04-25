'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import JobDescriptionStep from '@/components/practice/JobDescriptionStep'
import InterviewSession from '@/components/practice/InterviewSession'
import FeedbackReportView from '@/components/practice/FeedbackReport'
import { supabase } from '@/lib/supabase'
import type { Industry, InterviewType, FeedbackReport } from '@/types/interview'

type Step = 'input' | 'loading-questions' | 'interview' | 'loading-feedback' | 'feedback'

const INITIAL_STATE = {
  jobDescription: '',
  industry: 'Finance/Banking' as Industry,
  interviewType: 'Behavioural' as InterviewType,
  questions: [] as string[],
  answers: [] as string[],
  report: null as FeedbackReport | null,
  error: '',
}

export default function PracticePage() {
  const [step, setStep] = useState<Step>('input')
  const [state, setState] = useState(INITIAL_STATE)

  const setField = <K extends keyof typeof INITIAL_STATE>(key: K, value: (typeof INITIAL_STATE)[K]) =>
    setState((s) => ({ ...s, [key]: value }))

  const handleGenerate = async () => {
    setField('error', '')
    setStep('loading-questions')

    try {
      const res = await fetch('/api/interview/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job_description: state.jobDescription,
          industry: state.industry,
          interview_type: state.interviewType,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)

      setField('questions', data.questions)
      setStep('interview')
    } catch (err) {
      setField('error', err instanceof Error ? err.message : 'Something went wrong')
      setStep('input')
    }
  }

  const handleInterviewComplete = async (answers: string[]) => {
    setField('answers', answers)
    setStep('loading-feedback')

    try {
      const res = await fetch('/api/interview/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questions: state.questions,
          answers,
          job_description: state.jobDescription,
          industry: state.industry,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)

      const report: FeedbackReport = data.feedback
      setField('report', report)
      setStep('feedback')

      // Save session if user is authenticated (no-op without auth)
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        await supabase.from('sessions').insert({
          user_id: user.id,
          job_description: state.jobDescription,
          questions: state.questions,
          answers,
          feedback: report.questions as unknown as Record<string, unknown>[],
          scores: { overall: report.overall_score },
        })
      }
    } catch (err) {
      setField('error', err instanceof Error ? err.message : 'Something went wrong')
      setStep('interview')
    }
  }

  const handleStartOver = () => {
    setState(INITIAL_STATE)
    setStep('input')
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-navy pt-24 pb-20 px-6">
        {state.error && (
          <div className="mx-auto max-w-2xl mb-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {state.error}
          </div>
        )}

        {(step === 'input' || step === 'loading-questions') && (
          <JobDescriptionStep
            jobDescription={state.jobDescription}
            industry={state.industry}
            interviewType={state.interviewType}
            loading={step === 'loading-questions'}
            onJobDescriptionChange={(v) => setField('jobDescription', v)}
            onIndustryChange={(v) => setField('industry', v)}
            onInterviewTypeChange={(v) => setField('interviewType', v)}
            onSubmit={handleGenerate}
          />
        )}

        {step === 'interview' && (
          <InterviewSession
            questions={state.questions}
            onComplete={handleInterviewComplete}
          />
        )}

        {step === 'loading-feedback' && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <svg className="h-10 w-10 animate-spin text-gold" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            <p className="text-slate-400 text-sm">Analysing your answers…</p>
          </div>
        )}

        {step === 'feedback' && state.report && (
          <FeedbackReportView report={state.report} onStartOver={handleStartOver} />
        )}
      </main>
    </>
  )
}
