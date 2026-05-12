'use client'

import { useState, useCallback } from 'react'
import { Prompt } from '@/types'
import { supabase } from '@/lib/supabase'

export function usePrompts(projectId: string) {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchPrompts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data, error: err } = await supabase
        .from('prompts')
        .select('*')
        .eq('project_id', projectId)
        .order('created_at', { ascending: false })

      if (err) throw err
      setPrompts(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch prompts')
    } finally {
      setLoading(false)
    }
  }, [projectId])

  const createPrompt = useCallback(
    async (promptData: Omit<Prompt, 'id' | 'created_at' | 'updated_at'>) => {
      try {
        const { data, error: err } = await supabase
          .from('prompts')
          .insert([
            {
              ...promptData,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
          ])
          .select()

        if (err) throw err
        await fetchPrompts()
        return data?.[0]
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to create prompt')
      }
    },
    [fetchPrompts]
  )

  const updatePrompt = useCallback(
    async (promptId: string, updates: Partial<Prompt>) => {
      try {
        const { error: err } = await supabase
          .from('prompts')
          .update({ ...updates, updated_at: new Date().toISOString() })
          .eq('id', promptId)

        if (err) throw err
        await fetchPrompts()
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to update prompt')
      }
    },
    [fetchPrompts]
  )

  const deletePrompt = useCallback(
    async (promptId: string) => {
      try {
        const { error: err } = await supabase
          .from('prompts')
          .delete()
          .eq('id', promptId)

        if (err) throw err
        await fetchPrompts()
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to delete prompt')
      }
    },
    [fetchPrompts]
  )

  return {
    prompts,
    loading,
    error,
    fetchPrompts,
    createPrompt,
    updatePrompt,
    deletePrompt,
  }
}
