'use client'

import React, { useState, useEffect } from 'react'
import { GeneratorForm, GeneratorFormData } from '@/components/generator/generator-form'
import { ContentCard } from '@/components/generator/content-card'
import { GeneratedContent } from '@/types'
import { useToast } from '@/hooks/useToast'

export default function GeneratorPage() {
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent[]>([])
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()

  const handleGenerate = async (data: GeneratorFormData) => {
    setLoading(true)
    try {
      // Call the API to generate content
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) throw new Error('Failed to generate content')

      const result = await response.json()
      const newContent: GeneratedContent = {
        id: Date.now().toString(),
        content_idea_id: '',
        project_id: 'default',
        title: result.title,
        hook: result.hook,
        short_form_script: result.short_form_script,
        caption: result.caption,
        hashtags: result.hashtags,
        cta: result.cta,
        status: 'draft',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      setGeneratedContent((prev) => [newContent, ...prev])
      showToast('Content generated successfully!', 'success')
    } catch (error) {
      showToast('Failed to generate content', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = (id: string) => {
    setGeneratedContent((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'approved' as const } : item
      )
    )
    showToast('Content approved!', 'success')
  }

  const handleReject = (id: string) => {
    setGeneratedContent((prev) => prev.filter((item) => item.id !== id))
    showToast('Content rejected', 'info')
  }

  const handleDelete = (id: string) => {
    setGeneratedContent((prev) => prev.filter((item) => item.id !== id))
    showToast('Content deleted', 'info')
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    showToast('Copied to clipboard!', 'success')
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Content Generator</h1>
          <p className="text-muted-foreground mt-2">
            Create AI-powered content tailored to your audience.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-1">
            <GeneratorForm onSubmit={handleGenerate} loading={loading} />
          </div>

          {/* Generated Content */}
          <div className="lg:col-span-2">
            {generatedContent.length === 0 ? (
              <div className="border border-dashed border-border rounded-lg p-12 text-center">
                <p className="text-muted-foreground">
                  Generate your first piece of content to get started.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {generatedContent.map((content) => (
                  <ContentCard
                    key={content.id}
                    content={content}
                    onApprove={handleApprove}
                    onReject={handleReject}
                    onDelete={handleDelete}
                    onCopy={handleCopy}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
