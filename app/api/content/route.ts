import { NextRequest, NextResponse } from 'next/server'

// Mock content storage - In production, use Supabase
const contentStore: Map<string, any> = new Map()

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get('status')
    
    const allContent = Array.from(contentStore.values())
    
    if (status) {
      const filtered = allContent.filter((c) => c.status === status)
      return NextResponse.json(filtered)
    }
    
    return NextResponse.json(allContent)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch content' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const id = Date.now().toString()
    
    const content = {
      id,
      ...body,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    
    contentStore.set(id, content)
    return NextResponse.json(content)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create content' },
      { status: 500 }
    )
  }
}
