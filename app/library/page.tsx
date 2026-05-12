'use client'

import React, { useState, useMemo } from 'react'
import { ContentCard } from '@/components/generator/content-card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { GeneratedContent } from '@/types'
import { Search } from 'lucide-react'

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  // Mock data - in production, fetch from API
  const [allContent] = useState<GeneratedContent[]>([
    {
      id: '1',
      content_idea_id: 'idea1',
      project_id: 'default',
      title: 'The Future of AI in Business',
      hook: 'AI is not replacing jobs—it\'s replacing tasks',
      short_form_script:
        'Today, businesses that ignore AI will be left behind. Those that embrace it? They\'re already 10 steps ahead.',
      caption: 'The AI revolution is here. Are you ready?',
      hashtags: ['#AI', '#Business', '#Future', '#Tech', '#Innovation'],
      cta: 'Learn more in our guide',
      status: 'approved',
      created_at: new Date(Date.now() - 7 * 24 * 3600000).toISOString(),
      updated_at: new Date(Date.now() - 7 * 24 * 3600000).toISOString(),
    },
    {
      id: '2',
      content_idea_id: 'idea2',
      project_id: 'default',
      title: 'Startup Funding Mistakes',
      hook: '5 mistakes that sink 90% of startup pitches',
      short_form_script:
        'Most founders think it\'s about the idea. It\'s not. It\'s about traction.',
      caption: 'Pitching to investors? Avoid these common mistakes.',
      hashtags: ['#Startups', '#Funding', '#Pitch', '#Entrepreneurship', '#VC'],
      cta: 'Read the full breakdown',
      status: 'draft',
      created_at: new Date(Date.now() - 3 * 24 * 3600000).toISOString(),
      updated_at: new Date(Date.now() - 3 * 24 * 3600000).toISOString(),
    },
    {
      id: '3',
      content_idea_id: 'idea3',
      project_id: 'default',
      title: 'No Code Automation',
      hook: 'Build like a developer without writing code',
      short_form_script:
        'No-code tools let you automate 80% of repetitive tasks. Here\'s how.',
      caption: 'The no-code revolution is democratizing software.',
      hashtags: ['#NoCode', '#Automation', '#ProductivityHacks', '#Tech', '#Startup'],
      cta: 'Try no-code tools today',
      status: 'posted',
      created_at: new Date(Date.now() - 14 * 24 * 3600000).toISOString(),
      updated_at: new Date(Date.now() - 14 * 24 * 3600000).toISOString(),
    },
  ])

  const filteredContent = useMemo(() => {
    let result = allContent

    // Filter by status
    if (activeTab !== 'all') {
      result = result.filter((item) => item.status === activeTab)
    }

    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.hook.toLowerCase().includes(query) ||
          item.caption.toLowerCase().includes(query)
      )
    }

    return result
  }, [activeTab, searchQuery])

  const stats = {
    all: allContent.length,
    draft: allContent.filter((c) => c.status === 'draft').length,
    approved: allContent.filter((c) => c.status === 'approved').length,
    posted: allContent.filter((c) => c.status === 'posted').length,
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Content Library</h1>
          <p className="text-muted-foreground mt-2">
            Browse and manage all your generated content.
          </p>
        </div>

        {/* Search and Tabs */}
        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All ({stats.all})</TabsTrigger>
              <TabsTrigger value="draft">Draft ({stats.draft})</TabsTrigger>
              <TabsTrigger value="approved">Approved ({stats.approved})</TabsTrigger>
              <TabsTrigger value="posted">Posted ({stats.posted})</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Content Grid */}
        {filteredContent.length === 0 ? (
          <div className="border border-dashed border-border rounded-lg p-12 text-center">
            <p className="text-muted-foreground">
              {searchQuery ? 'No content found matching your search.' : 'No content yet. Start generating!'}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContent.map((content) => (
              <ContentCard key={content.id} content={content} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
