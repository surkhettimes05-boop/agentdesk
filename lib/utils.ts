import { GeneratedContent } from '@/types'

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatTime(date: string): string {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function truncate(text: string, length: number): string {
  if (text.length > length) {
    return text.substring(0, length) + '...'
  }
  return text
}

export function getContentStatusColor(status: GeneratedContent['status']): string {
  switch (status) {
    case 'draft':
      return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400'
    case 'approved':
      return 'bg-green-500/10 text-green-700 dark:text-green-400'
    case 'posted':
      return 'bg-blue-500/10 text-blue-700 dark:text-blue-400'
    default:
      return 'bg-gray-500/10 text-gray-700 dark:text-gray-400'
  }
}

export function getContentStatusBadge(status: GeneratedContent['status']): string {
  switch (status) {
    case 'draft':
      return '✏️ Draft'
    case 'approved':
      return '✅ Approved'
    case 'posted':
      return '🚀 Posted'
    default:
      return 'Unknown'
  }
}
