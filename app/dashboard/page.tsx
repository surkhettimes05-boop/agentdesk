'use client'

import React, { useEffect, useState } from 'react'
import { StatCard } from '@/components/dashboard/stat-card'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { QuickActions } from '@/components/dashboard/quick-actions'
import { BarChart3, BookOpen, CheckCircle, Zap } from 'lucide-react'

export default function DashboardPage() {
  const [stats, setStats] = useState({
    total_ideas: 12,
    generated_content: 24,
    pending_approvals: 5,
    posted_content: 18,
  })

  const [activities, setActivities] = useState([
    {
      id: '1',
      action: 'Content Generated',
      timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
      description: 'Created viral TikTok script',
    },
    {
      id: '2',
      action: 'Content Approved',
      timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
      description: 'Approved Instagram Reels caption',
    },
    {
      id: '3',
      action: 'Prompt Updated',
      timestamp: new Date(Date.now() - 1 * 3600000).toISOString(),
      description: 'Updated LinkedIn content prompt',
    },
    {
      id: '4',
      action: 'Content Posted',
      timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
      description: 'Published 3 approved contents',
    },
  ])

  useEffect(() => {
    // In a real app, fetch stats and activities from API
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Welcome back. Here's what's happening with your content.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <StatCard
            title="Ideas"
            value={stats.total_ideas}
            description="Content ideas"
            icon={BarChart3}
          />
          <StatCard
            title="Generated"
            value={stats.generated_content}
            description="Content pieces"
            icon={Zap}
          />
          <StatCard
            title="Pending"
            value={stats.pending_approvals}
            description="Awaiting approval"
            icon={CheckCircle}
          />
          <StatCard
            title="Posted"
            value={stats.posted_content}
            description="Published content"
            icon={BookOpen}
          />
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          <ActivityFeed activities={activities} />
          <div className="lg:col-span-1">
            <QuickActions />
          </div>
        </div>
      </div>
    </div>
  )
}
