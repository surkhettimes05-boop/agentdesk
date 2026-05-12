import { NextRequest, NextResponse } from 'next/server'

// Mock prompts storage - In production, use Supabase
const promptsStore: Map<string, any> = new Map()

export async function GET(request: NextRequest) {
  try {
    const allPrompts = Array.from(promptsStore.values())
    return NextResponse.json(allPrompts)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch prompts' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const id = Date.now().toString()
    
    const prompt = {
      id,
      ...body,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    
    promptsStore.set(id, prompt)
    return NextResponse.json(prompt)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create prompt' },
      { status: 500 }
    )
  }
}
