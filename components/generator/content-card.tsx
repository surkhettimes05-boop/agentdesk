'use client'

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { GeneratedContent } from '@/types'
import { formatDate, truncate, getContentStatusBadge } from '@/lib/utils'
import { Copy, Trash2, Check, X } from 'lucide-react'

interface ContentCardProps {
  content: GeneratedContent
  onApprove?: (id: string) => void
  onReject?: (id: string) => void
  onDelete?: (id: string) => void
  onCopy?: (text: string) => void
}

export function ContentCard({
  content,
  onApprove,
  onReject,
  onDelete,
  onCopy,
}: ContentCardProps) {
  return (
    <Card className="hover:shadow-lg transition-all hover:border-foreground/20">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg truncate">{content.title}</CardTitle>
            <CardDescription className="line-clamp-2 mt-1">{content.hook}</CardDescription>
          </div>
          <Badge variant="outline">{getContentStatusBadge(content.status)}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {content.short_form_script && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-1">SCRIPT</p>
              <p className="text-sm line-clamp-2">{truncate(content.short_form_script, 100)}</p>
            </div>
          )}

          {content.caption && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-1">CAPTION</p>
              <p className="text-sm line-clamp-2">{truncate(content.caption, 100)}</p>
            </div>
          )}

          {content.hashtags && content.hashtags.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-1">HASHTAGS</p>
              <p className="text-sm">{content.hashtags.slice(0, 3).join(' ')}</p>
            </div>
          )}
        </div>

        <div className="pt-2 border-t border-border flex items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">{formatDate(content.created_at)}</p>
          <div className="flex gap-1">
            {onCopy && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onCopy(JSON.stringify(content, null, 2))}
              >
                <Copy className="h-4 w-4" />
              </Button>
            )}
            {content.status === 'draft' && onApprove && (
              <Button size="sm" variant="ghost" onClick={() => onApprove(content.id)}>
                <Check className="h-4 w-4 text-green-600" />
              </Button>
            )}
            {content.status === 'draft' && onReject && (
              <Button size="sm" variant="ghost" onClick={() => onReject(content.id)}>
                <X className="h-4 w-4 text-red-600" />
              </Button>
            )}
            {onDelete && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onDelete(content.id)}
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
