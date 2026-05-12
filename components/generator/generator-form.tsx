'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select } from '@/components/ui/select'
import { PLATFORMS, TONES } from '@/lib/constants'
import { Loader } from 'lucide-react'

interface GeneratorFormProps {
  onSubmit: (data: GeneratorFormData) => Promise<void>
  loading?: boolean
}

export interface GeneratorFormData {
  topic: string
  target_audience: string
  tone: string
  platform: string
}

export function GeneratorForm({ onSubmit, loading = false }: GeneratorFormProps) {
  const [formData, setFormData] = useState<GeneratorFormData>({
    topic: '',
    target_audience: '',
    tone: 'professional',
    platform: 'tiktok',
  })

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
      <CardHeader>
        <CardTitle>Generate Content</CardTitle>
        <CardDescription>Create AI-powered content for your audience</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="topic">Content Topic</Label>
            <Textarea
              id="topic"
              name="topic"
              placeholder="Describe what you want to create content about..."
              value={formData.topic}
              onChange={handleChange}
              required
              className="min-h-[100px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="target_audience">Target Audience</Label>
            <Input
              id="target_audience"
              name="target_audience"
              placeholder="e.g., startup founders, developers, entrepreneurs"
              value={formData.target_audience}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tone">Tone</Label>
              <Select
                id="tone"
                name="tone"
                value={formData.tone}
                onChange={handleChange}
              >
                {TONES.map((tone) => (
                  <option key={tone.value} value={tone.value}>
                    {tone.label}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="platform">Platform</Label>
              <Select
                id="platform"
                name="platform"
                value={formData.platform}
                onChange={handleChange}
              >
                {PLATFORMS.map((platform) => (
                  <option key={platform.value} value={platform.value}>
                    {platform.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading && <Loader className="h-4 w-4 mr-2 animate-spin" />}
            {loading ? 'Generating...' : 'Generate Content'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
