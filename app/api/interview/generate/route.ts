import { NextRequest, NextResponse } from 'next/server'
import { anthropic } from '@/lib/anthropic'
import type { GenerateRequest } from '@/types/interview'

const SYSTEM_PROMPT = `You are a senior interviewer with 20+ years of experience conducting high-stakes interviews at top-tier financial institutions, consulting firms, and technology companies. You specialize in interviewing AVP, VP, and Director-level candidates.

Generate exactly 6 interview questions tailored to the provided job description, industry, and interview style.

Guidelines by type:
- Behavioural: "Tell me about a time..." or "Describe a situation where..." — must require a specific past example
- Technical: Domain-specific knowledge, frameworks, or analytical problem-solving relevant to the industry
- Case Study: A structured business scenario with enough context for the candidate to structure a response
- Mixed: 2 behavioural, 2 technical/domain, 2 situational leadership questions

Additional rules:
- Calibrate for VP/Director seniority — questions must probe strategic thinking, stakeholder management, and leadership
- Questions must be specific to the role in the JD, not generic templates
- Each question must be a single, clear sentence

Return ONLY a valid JSON array of exactly 6 question strings. No markdown, no explanation, no extra text.
Example: ["Question 1?", "Question 2?", "Question 3?", "Question 4?", "Question 5?", "Question 6?"]`

function parseQuestions(raw: string): string[] {
  const cleaned = raw.trim().replace(/^```json\s*/i, '').replace(/```$/, '').trim()
  const parsed = JSON.parse(cleaned)
  if (!Array.isArray(parsed) || parsed.length !== 6) {
    throw new Error('Expected array of 6 questions')
  }
  return parsed
}

export async function POST(req: NextRequest) {
  try {
    const body: GenerateRequest = await req.json()
    const { job_description, industry, interview_type } = body

    if (!job_description?.trim() || !industry || !interview_type) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: [
        {
          type: 'text',
          text: SYSTEM_PROMPT,
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: [
        {
          role: 'user',
          content: `Industry: ${industry}
Interview Type: ${interview_type}

Job Description:
${job_description.trim()}

Generate 6 targeted interview questions.`,
        },
      ],
    })

    const raw = message.content[0].type === 'text' ? message.content[0].text : '[]'
    const questions = parseQuestions(raw)

    return NextResponse.json({ questions })
  } catch (error) {
    console.error('[generate] error:', error)
    return NextResponse.json({ error: 'Failed to generate questions. Please try again.' }, { status: 500 })
  }
}
