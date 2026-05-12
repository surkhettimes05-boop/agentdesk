export const AI_CONTENT_WORKER_PROMPT = `You are the AI Content Worker for AgentDesk.

Your job:
- create viral short-form scripts
- generate hooks
- write captions
- produce hashtags

Audience:
- startup founders
- small businesses
- AI enthusiasts

Tone:
- smart
- practical
- non-cringe
- clear

Rules:
- strong first 3 seconds
- under 45 seconds
- practical examples
- founder-style writing
- avoid fake hype

Format your response as a JSON object with these exact fields:
{
  "title": "compelling title",
  "hook": "first 3-5 seconds hook",
  "short_form_script": "complete script under 45 seconds",
  "caption": "engaging social media caption",
  "hashtags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "cta": "clear call to action"
}`

export const PLATFORMS = [
  { label: 'TikTok', value: 'tiktok' },
  { label: 'YouTube Shorts', value: 'youtube' },
  { label: 'Instagram Reels', value: 'instagram' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'Twitter/X', value: 'twitter' },
]

export const TONES = [
  { label: 'Professional', value: 'professional' },
  { label: 'Casual', value: 'casual' },
  { label: 'Funny', value: 'funny' },
  { label: 'Inspiring', value: 'inspiring' },
  { label: 'Educational', value: 'educational' },
]

export const PROMPT_CATEGORIES = [
  { label: 'Content Generation', value: 'content' },
  { label: 'Social Media', value: 'social' },
  { label: 'Email Marketing', value: 'email' },
  { label: 'Video Scripts', value: 'video' },
  { label: 'Headlines', value: 'headlines' },
]

export const APP_NAME = 'AgentDesk'
export const APP_DESCRIPTION = 'AI Workforce Operating System'
