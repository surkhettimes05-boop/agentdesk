export interface ContentIdea {
  id: string
  project_id: string
  title: string
  description: string
  target_audience: string
  tone: string
  platform: string
  created_at: string
  updated_at: string
}

export interface GeneratedContent {
  id: string
  content_idea_id: string
  project_id: string
  title: string
  hook: string
  short_form_script: string
  caption: string
  hashtags: string[]
  cta: string
  status: 'draft' | 'approved' | 'posted'
  created_at: string
  updated_at: string
}

export interface Prompt {
  id: string
  project_id: string
  name: string
  category: string
  text: string
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  user_id: string
  name: string
  description: string
  created_at: string
  updated_at: string
}

export interface ContentStats {
  total_ideas: number
  generated_content: number
  pending_approvals: number
  posted_content: number
}

export interface ActivityLog {
  id: string
  project_id: string
  action: string
  timestamp: string
  metadata?: Record<string, any>
}
