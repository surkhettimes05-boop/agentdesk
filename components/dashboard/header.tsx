'use client'

import React from 'react'
import Link from 'next/link'
import { Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-foreground rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-background" />
            </div>
            <span className="font-bold text-lg hidden sm:inline">AgentDesk</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">Dashboard</Button>
            </Link>
            <Link href="/generator">
              <Button variant="ghost" size="sm">Generator</Button>
            </Link>
            <Link href="/library">
              <Button variant="ghost" size="sm">Library</Button>
            </Link>
            <Link href="/prompts">
              <Button variant="ghost" size="sm">Prompts</Button>
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">Account</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
