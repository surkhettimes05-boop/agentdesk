'use client'

import { useCallback } from 'react'

type ToastType = 'success' | 'error' | 'info' | 'warning'

export function useToast() {
  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    // For now, use browser's simple notification
    // In production, you'd use a toast library like react-hot-toast or sonner
    console.log(`[${type.toUpperCase()}] ${message}`)
    
    // Simple browser alert for MVP
    if (type === 'error') {
      console.error(message)
    } else if (type === 'success') {
      console.log('✓', message)
    }
  }, [])

  return { showToast }
}
