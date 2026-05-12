import { NextRequest, NextResponse } from 'next/server'
import { AI_CONTENT_WORKER_PROMPT } from '@/lib/constants'

// Mock AI content generation - In production, integrate with OpenAI, Claude, etc.
async function generateWithAI(topic: string, audience: string, tone: string, platform: string) {
  // This is mock data for MVP
  // In production, call OpenAI API or similar
  
  const mockResponse = {
    title: `Engaging ${platform} content about ${topic}`,
    hook: `Master the art of ${topic.toLowerCase()} in 60 seconds`,
    short_form_script: `Did you know? ${audience} are looking for ${topic.toLowerCase()}. Here's what works:

1. Start with the problem
2. Show the solution
3. Prove it works
4. Call to action

That's it. Simple and effective.`,
    caption: `Transform your ${platform} strategy with these proven tactics for ${audience}.`,
    hashtags: ['#' + topic.replace(/\s+/g, ''), '#' + audience.replace(/\s+/g, ''), '#ContentCreation', '#' + tone, '#Success'],
    cta: `Ready to level up your ${platform} game?`,
  }

  return mockResponse
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topic, target_audience, tone, platform } = body

    if (!topic || !target_audience || !tone || !platform) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const generatedContent = await generateWithAI(
      topic,
      target_audience,
      tone,
      platform
    )

    return NextResponse.json(generatedContent)
  } catch (error) {
    console.error('Generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    )
  }
}
