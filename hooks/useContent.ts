'use client'

import { useState, useCallback } from 'react'
import { GeneratedContent, ContentIdea } from '@/types'
import { supabase } from '@/lib/supabase'

export function useContent(projectId: string) {
  const [content, setContent] = useState<GeneratedContent[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchContent = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data, error: err } = await supabase
        .from('generated_content')
        .select('*')
        .eq('project_id', projectId)
        .order('created_at', { ascending: false })

      if (err) throw err
      setContent(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch content')
    } finally {
      setLoading(false)
    }
  }, [projectId])

  const updateContent = useCallback(
    async (contentId: string, updates: Partial<GeneratedContent>) => {
      try {
        const { error: err } = await supabase
          .from('generated_content')
          .update({ ...updates, updated_at: new Date().toISOString() })
          .eq('id', contentId)

        if (err) throw err
        await fetchContent()
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to update content')
      }
    },
    [fetchContent]
  )

  const deleteContent = useCallback(
    async (contentId: string) => {
      try {
        const { error: err } = await supabase
          .from('generated_content')
          .delete()
          .eq('id', contentId)

        if (err) throw err
        await fetchContent()
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to delete content')
      }
    },
    [fetchContent]
  )

  return {
    content,
    loading,
    error,
    fetchContent,
    updateContent,
    deleteContent,
  }
}

export function useContentIdeas(projectId: string) {
  const [ideas, setIdeas] = useState<ContentIdea[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchIdeas = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data, error: err } = await supabase
        .from('content_ideas')
        .select('*')
        .eq('project_id', projectId)
        .order('created_at', { ascending: false })

      if (err) throw err
      setIdeas(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch ideas')
    } finally {
      setLoading(false)
    }
  }, [projectId])

  const createIdea = useCallback(
    async (ideaData: Omit<ContentIdea, 'id' | 'created_at' | 'updated_at'>) => {
      try {
        const { data, error: err } = await supabase
          .from('content_ideas')
          .insert([
            {
              ...ideaData,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
          ])
          .select()

        if (err) throw err
        await fetchIdeas()
        return data?.[0]
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to create idea')
      }
    },
    [fetchIdeas]
  )

  return {
    ideas,
    loading,
    error,
    fetchIdeas,
    createIdea,
  }
}
