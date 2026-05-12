'use client'

import React, { useState } from 'react'
import { PromptForm, PromptFormData } from '@/components/prompts/prompt-form'
import { PromptCard } from '@/components/prompts/prompt-card'
import { Button } from '@/components/ui/button'
import { Prompt } from '@/types'
import { Plus } from 'lucide-react'
import { useToast } from '@/hooks/useToast'

export default function PromptsPage() {
  const [prompts, setPrompts] = useState<Prompt[]>([
    {
      id: '1',
      project_id: 'default',
      name: 'LinkedIn B2B Sales',
      category: 'social',
      text: 'Create a compelling LinkedIn post about B2B SaaS sales strategies. Focus on practical tips, real examples, and actionable insights. Use professional but accessible language.',
      created_at: new Date(Date.now() - 7 * 24 * 3600000).toISOString(),
      updated_at: new Date(Date.now() - 7 * 24 * 3600000).toISOString(),
    },
    {
      id: '2',
      project_id: 'default',
      name: 'Product Launch Script',
      category: 'video',
      text: 'Write a 30-second TikTok/Reels script for a new product launch. Include a strong hook, benefit statement, and CTA. Make it snappy and engaging for Gen Z audience.',
      created_at: new Date(Date.now() - 3 * 24 * 3600000).toISOString(),
      updated_at: new Date(Date.now() - 3 * 24 * 3600000).toISOString(),
    },
    {
      id: '3',
      project_id: 'default',
      name: 'Email Newsletter Template',
      category: 'email',
      text: 'Create a weekly newsletter email. Include: compelling subject line, opening hook, 3 main insights, and a clear CTA. Keep tone friendly but professional.',
      created_at: new Date(Date.now() - 1 * 24 * 3600000).toISOString(),
      updated_at: new Date(Date.now() - 1 * 24 * 3600000).toISOString(),
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [editingPrompt, setEditingPrompt] = useState<Prompt | undefined>()
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()

  const handleCreateOrUpdate = async (data: PromptFormData) => {
    setLoading(true)
    try {
      if (editingPrompt) {
        // Update
        setPrompts((prev) =>
          prev.map((p) =>
            p.id === editingPrompt.id
              ? {
                  ...p,
                  ...data,
                  updated_at: new Date().toISOString(),
                }
              : p
          )
        )
        showToast('Prompt updated successfully!', 'success')
      } else {
        // Create
        const newPrompt: Prompt = {
          id: Date.now().toString(),
          project_id: 'default',
          ...data,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }
        setPrompts((prev) => [newPrompt, ...prev])
        showToast('Prompt created successfully!', 'success')
      }

      setShowForm(false)
      setEditingPrompt(undefined)
    } catch (error) {
      showToast('Failed to save prompt', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (prompt: Prompt) => {
    setEditingPrompt(prompt)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    setPrompts((prev) => prev.filter((p) => p.id !== id))
    showToast('Prompt deleted', 'info')
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    showToast('Copied to clipboard!', 'success')
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Prompt Manager</h1>
            <p className="text-muted-foreground mt-2">
              Create and manage reusable AI prompts for your team.
            </p>
          </div>
          {!showForm && (
            <Button onClick={() => setShowForm(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              New Prompt
            </Button>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Form */}
          {showForm && (
            <div className="lg:col-span-1">
              <PromptForm
                prompt={editingPrompt}
                onSubmit={handleCreateOrUpdate}
                onCancel={() => {
                  setShowForm(false)
                  setEditingPrompt(undefined)
                }}
                loading={loading}
              />
            </div>
          )}

          {/* Prompts Grid */}
          <div className={showForm ? 'lg:col-span-2' : 'lg:col-span-3'}>
            {prompts.length === 0 ? (
              <div className="border border-dashed border-border rounded-lg p-12 text-center">
                <p className="text-muted-foreground">
                  Create your first prompt to get started.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {prompts.map((prompt) => (
                  <PromptCard
                    key={prompt.id}
                    prompt={prompt}
                    onEdit={handleEdit}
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
