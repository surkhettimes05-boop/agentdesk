'use client'

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Prompt } from '@/types'
import { truncate, formatDate } from '@/lib/utils'
import { Copy, Edit, Trash2 } from 'lucide-react'

interface PromptCardProps {
  prompt: Prompt
  onEdit?: (prompt: Prompt) => void
  onDelete?: (id: string) => void
  onCopy?: (text: string) => void
}

export function PromptCard({ prompt, onEdit, onDelete, onCopy }: PromptCardProps) {
  return (
    <Card className="hover:shadow-lg transition-all hover:border-foreground/20">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <CardTitle className="truncate">{prompt.name}</CardTitle>
            <CardDescription className="mt-1">{prompt.category}</CardDescription>
          </div>
          <Badge variant="secondary">{prompt.category}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm line-clamp-3 text-muted-foreground">{truncate(prompt.text, 150)}</p>
        </div>

        <div className="pt-2 border-t border-border flex items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">{formatDate(prompt.created_at)}</p>
          <div className="flex gap-1">
            {onCopy && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onCopy(prompt.text)}
              >
                <Copy className="h-4 w-4" />
              </Button>
            )}
            {onEdit && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onEdit(prompt)}
              >
                <Edit className="h-4 w-4" />
              </Button>
            )}
            {onDelete && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onDelete(prompt.id)}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
