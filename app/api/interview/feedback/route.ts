import { NextRequest, NextResponse } from 'next/server'
import { anthropic } from '@/lib/anthropic'
import type { FeedbackRequest, FeedbackReport } from '@/types/interview'

const SYSTEM_PROMPT = `You are an expert interview coach specializing in senior-level interviews across finance, banking, consulting, and technology. You provide calibrated, precise scoring and actionable feedback that a candidate can immediately act on.

Evaluate each answer against the question asked and the seniority level implied by the job description.

Scoring rubrics:
- Content Score (0–100): Relevance to the question, specificity of examples, depth of insight, appropriate seniority of perspective. 90+ = exceptional. 70–89 = solid. 50–69 = adequate but weak. <50 = misses the mark.
- Structure Score (0–100): Use of STAR/CARL/PARADE framework, logical flow, conciseness, absence of rambling. 90+ = textbook structure. 70–89 = mostly structured. 50–69 = some structure. <50 = unstructured.

Return ONLY valid JSON matching this exact schema. No markdown fences, no extra text, no commentary:
{
  "overall_score": <integer 0-100, weighted average across all questions>,
  "questions": [
    {
      "question": "<the exact question>",
      "content_score": <integer 0-100>,
      "structure_score": <integer 0-100>,
      "improvement_tip": "<one specific, concrete, actionable tip for this answer — reference the answer directly>"
    }
  ],
  "strengths": [
    "<specific strength observed across multiple answers — be precise, not generic>",
    "<second specific strength>"
  ],
  "areas_to_improve": [
    "<specific pattern of weakness with context from their answers>",
    "<second area with context>"
  ]
}`

function parseFeedback(raw: string): FeedbackReport {
  const cleaned = raw.trim().replace(/^```json\s*/i, '').replace(/```$/, '').trim()
  return JSON.parse(cleaned) as FeedbackReport
}

export async function POST(req: NextRequest) {
  try {
    const body: FeedbackRequest = await req.json()
    const { questions, answers, job_description, industry } = body

    if (!questions?.length || !answers?.length || !job_description) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const qa = questions
      .map((q, i) => `Q${i + 1}: ${q}\nA${i + 1}: ${answers[i]?.trim() || '(no answer provided)'}`)
      .join('\n\n')

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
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

Job Description:
${job_description.trim()}

Interview Q&A:
${qa}

Provide structured scoring and feedback.`,
        },
      ],
    })

    const raw = message.content[0].type === 'text' ? message.content[0].text : '{}'
    const feedback = parseFeedback(raw)

    return NextResponse.json({ feedback })
  } catch (error) {
    console.error('[feedback] error:', error)
    return NextResponse.json({ error: 'Failed to generate feedback. Please try again.' }, { status: 500 })
  }
}
