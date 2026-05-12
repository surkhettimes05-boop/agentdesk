'use client'

import React from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Lightbulb, Sparkles, BookOpen } from 'lucide-react'

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Get started with your content workflow</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Link href="/generator">
            <Button className="w-full justify-start gap-2" variant="outline">
              <Sparkles className="h-4 w-4" />
              Generate Content
            </Button>
          </Link>
          <Link href="/generator?tab=idea">
            <Button className="w-full justify-start gap-2" variant="outline">
              <Lightbulb className="h-4 w-4" />
              New Idea
            </Button>
          </Link>
          <Link href="/library">
            <Button className="w-full justify-start gap-2" variant="outline">
              <BookOpen className="h-4 w-4" />
              View Library
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
