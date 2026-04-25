export const INDUSTRIES = ['Finance/Banking', 'Consulting', 'Tech', 'General'] as const
export const INTERVIEW_TYPES = ['Behavioural', 'Technical', 'Case Study', 'Mixed'] as const

export type Industry = (typeof INDUSTRIES)[number]
export type InterviewType = (typeof INTERVIEW_TYPES)[number]

export interface QuestionFeedback {
  question: string
  content_score: number
  structure_score: number
  improvement_tip: string
}

export interface FeedbackReport {
  overall_score: number
  questions: QuestionFeedback[]
  strengths: string[]
  areas_to_improve: string[]
}

export interface GenerateRequest {
  job_description: string
  industry: Industry
  interview_type: InterviewType
}

export interface FeedbackRequest {
  questions: string[]
  answers: string[]
  job_description: string
  industry: Industry
}
