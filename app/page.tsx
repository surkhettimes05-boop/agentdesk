'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Zap, Sparkles, Zap as ZapIcon } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="py-20 md:py-32 flex flex-col items-center justify-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card mb-6 hover:shadow-md transition-shadow">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-medium">AI-Powered Content Creation</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 max-w-3xl">
            AI Workforce Operating System
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
            Create, manage, and approve AI-generated content at scale. Built for founders and small teams.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                <Sparkles className="w-5 h-5" />
                Get Started
              </Button>
            </Link>
            <Link href="/generator">
              <Button size="lg" variant="outline">
                Try Generator
              </Button>
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 w-full mt-16">
            <div className="p-6 rounded-lg border border-border bg-card/50 hover:bg-card transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Content Generation</h3>
              <p className="text-sm text-muted-foreground">
                Generate viral scripts, hooks, and captions instantly
              </p>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card/50 hover:bg-card transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <ZapIcon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Smart Organization</h3>
              <p className="text-sm text-muted-foreground">
                Manage drafts, approvals, and posted content effortlessly
              </p>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card/50 hover:bg-card transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Custom Prompts</h3>
              <p className="text-sm text-muted-foreground">
                Create reusable prompts tailored to your brand
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
