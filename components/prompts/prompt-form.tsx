'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select } from '@/components/ui/select'
import { PROMPT_CATEGORIES } from '@/lib/constants'
import { Loader, X } from 'lucide-react'
import { Prompt } from '@/types'

interface PromptFormProps {
  prompt?: Prompt
  onSubmit: (data: PromptFormData) => Promise<void>
  onCancel?: () => void
  loading?: boolean
}

export interface PromptFormData {
  name: string
  category: string
  text: string
}

export function PromptForm({ prompt, onSubmit, onCancel, loading = false }: PromptFormProps) {
  const [formData, setFormData] = useState<PromptFormData>({
    name: '',
    category: 'content',
    text: '',
  })

  useEffect(() => {
    if (prompt) {
      setFormData({
        name: prompt.name,
        category: prompt.category,
        text: prompt.text,
      })
    }
  }, [prompt])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onSubmit(formData)
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>{prompt ? 'Edit Prompt' : 'Create New Prompt'}</CardTitle>
          <CardDescription>Customize your reusable AI prompts</CardDescription>
        </div>
        {onCancel && (
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">Prompt Name</Label>
            <Input
              id="name"
              name="name"
              placeholder="e.g., Product Launch Script"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              {PROMPT_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="text">Prompt Text</Label>
            <Textarea
              id="text"
              name="text"
              placeholder="Enter your custom prompt here..."
              value={formData.text}
              onChange={handleChange}
              required
              className="min-h-[200px] font-mono text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button type="submit" disabled={loading} className="flex-1">
              {loading && <Loader className="h-4 w-4 mr-2 animate-spin" />}
              {loading ? 'Saving...' : prompt ? 'Update Prompt' : 'Create Prompt'}
            </Button>
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
