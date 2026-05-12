# AgentDesk - AI Workforce Operating System

> The modern dashboard for founders to manage AI-generated content at scale.

## Overview

AgentDesk is a production-ready MVP that enables founders and small business owners to:

- ✨ Generate AI-powered content (scripts, hooks, captions, hashtags)
- 📋 Manage content through a clear workflow (Draft → Approved → Posted)
- 📚 Organize and search all generated content
- 🎯 Create and manage reusable AI prompts
- 📊 Track content metrics and activity
- 🎨 Experience a modern, minimal, premium interface

## Tech Stack

- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes
- **Database**: Supabase PostgreSQL
- **Auth**: Supabase Auth
- **Deployment**: Vercel-ready
- **State Management**: React Hooks

## Quick Start

### Prerequisites

- Node.js 18+ or higher
- npm or yarn
- Supabase account (free tier available at [supabase.com](https://supabase.com))

### Installation

1. **Clone and navigate to the project**:
```bash
cd agentdesk
```

2. **Install dependencies**:
```bash
npm install
```

3. **Set up environment variables**:
   - Copy `.env.local.example` to `.env.local`
   - Fill in your Supabase credentials:
     ```bash
     NEXT_PUBLIC_SUPABASE_URL=your_project_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
     ```

4. **Set up the database**:
   - Go to Supabase dashboard
   - Navigate to SQL Editor
   - Copy and paste the entire contents of `supabase/schema.sql`
   - Execute the SQL

5. **Run the development server**:
```bash
npm run dev
```

6. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## Project Structure

```
agentdesk/
├── app/                          # Next.js app directory
│   ├── api/                      # API routes
│   │   ├── generate/            # Content generation endpoint
│   │   ├── content/             # Content CRUD operations
│   │   └── prompts/             # Prompt CRUD operations
│   ├── dashboard/               # Dashboard page
│   ├── generator/               # Content generator page
│   ├── library/                 # Content library page
│   ├── prompts/                 # Prompt manager page
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles
├── components/
│   ├── ui/                      # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── textarea.tsx
│   │   ├── badge.tsx
│   │   ├── select.tsx
│   │   └── tabs.tsx
│   ├── dashboard/               # Dashboard components
│   │   ├── header.tsx
│   │   ├── stat-card.tsx
│   │   ├── activity-feed.tsx
│   │   └── quick-actions.tsx
│   ├── generator/               # Generator components
│   │   ├── generator-form.tsx
│   │   └── content-card.tsx
│   ├── prompts/                 # Prompt components
│   │   ├── prompt-form.tsx
│   │   └── prompt-card.tsx
│   └── theme-provider.tsx       # Theme provider
├── hooks/                        # Custom React hooks
│   ├── useContent.ts            # Content management hook
│   ├── usePrompts.ts            # Prompts management hook
│   └── useToast.ts              # Toast notifications hook
├── lib/
│   ├── supabase.ts              # Supabase client initialization
│   ├── utils.ts                 # Utility functions
│   └── constants.ts             # App constants and prompts
├── types/
│   └── index.ts                 # TypeScript type definitions
├── supabase/
│   └── schema.sql               # Database schema
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
├── postcss.config.js
└── .env.local.example           # Environment variables template
```

## Features

### 1. Dashboard
- **Stats Overview**: Total ideas, generated content, pending approvals, posted content
- **Activity Feed**: Real-time updates on content workflow
- **Quick Actions**: Fast access to generate, create ideas, or view library

### 2. Content Generator
- **Smart Form**: Input topic, audience, tone, platform
- **AI Generation**: Generates title, hook, script, caption, hashtags, CTA
- **Live Preview**: Editable content cards with full content display
- **Bulk Actions**: Approve, reject, or delete generated content

### 3. Content Library
- **Organized View**: Filter by Draft, Approved, Posted status
- **Search**: Find content by title, hook, or caption
- **Status Management**: Track and manage content workflow
- **Bulk Operations**: Copy, approve, or delete from library

### 4. Prompt Manager
- **Create Reusable Prompts**: Build custom AI prompts
- **Categories**: Organize prompts by type (Content, Social, Email, Video, Headlines)
- **Edit & Delete**: Full lifecycle management
- **Copy to Clipboard**: Quick prompt sharing

## AI Content Worker Prompt

The system uses this core prompt for content generation:

```
You are the AI Content Worker for AgentDesk.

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
```

## Database Schema

### Tables

**projects**
- Stores user projects
- Fields: id, user_id, name, description, created_at, updated_at

**content_ideas**
- Stores content ideas
- Fields: id, project_id, title, description, target_audience, tone, platform, created_at, updated_at

**generated_content**
- Stores generated content pieces
- Fields: id, content_idea_id, project_id, title, hook, short_form_script, caption, hashtags, cta, status, created_at, updated_at
- Status: draft, approved, posted

**prompts**
- Stores custom AI prompts
- Fields: id, project_id, name, category, text, created_at, updated_at

**activity_logs**
- Stores activity history
- Fields: id, project_id, action, metadata, timestamp

## API Endpoints

### Content Generation
- `POST /api/generate` - Generate new content
  ```json
  {
    "topic": "string",
    "target_audience": "string",
    "tone": "string",
    "platform": "string"
  }
  ```

### Content Management
- `GET /api/content` - Fetch all content
- `GET /api/content?status=draft` - Filter by status
- `POST /api/content` - Create content
- `PUT /api/content/[id]` - Update content
- `DELETE /api/content/[id]` - Delete content

### Prompt Management
- `GET /api/prompts` - Fetch all prompts
- `POST /api/prompts` - Create prompt
- `PUT /api/prompts/[id]` - Update prompt
- `DELETE /api/prompts/[id]` - Delete prompt

## Styling

AgentDesk uses Tailwind CSS with a custom dark mode theme inspired by:
- Linear
- Notion
- Vercel
- Modern AI startup dashboards

Features:
- Dark mode by default
- Smooth animations and transitions
- Glassmorphism effects
- Responsive design
- Premium card styling

## Authentication

To add authentication:

1. **Enable Supabase Auth**:
   - Go to Supabase dashboard → Authentication
   - Configure your provider (Email, Google, GitHub, etc.)

2. **Add auth to your app**:
   ```typescript
   // In your components
   import { useSupabaseClient } from '@supabase/auth-helpers-react'
   
   const supabase = useSupabaseClient()
   await supabase.auth.signOut()
   ```

3. **Protect routes** using middleware (optional)

## Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**:
```bash
git add .
git commit -m "Initial AgentDesk setup"
git push origin main
```

2. **Import on Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Connect your GitHub repo
   - Add environment variables
   - Deploy

### Environment Variables on Vercel
```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
```

## Scaling Considerations

### Next Steps for Production

1. **AI Integration**:
   - Integrate with OpenAI, Claude, or Cohere API
   - Add streaming responses for better UX
   - Implement prompt caching

2. **Authentication**:
   - Add social auth (Google, GitHub)
   - Implement email verification
   - Add 2FA support

3. **Content Management**:
   - Add batch operations
   - Implement scheduling
   - Add version history

4. **Analytics**:
   - Track content performance
   - Monitor generation metrics
   - User engagement tracking

5. **Advanced Features**:
   - Content templates
   - Collaboration features
   - API rate limiting
   - Content moderation

## Performance Tips

- Use `useCallback` and `useMemo` for expensive operations
- Implement pagination for large content lists
- Cache API responses with SWR or React Query
- Optimize images with Next.js Image component
- Use Code Splitting for route-based components

## Security Best Practices

- ✅ Use Supabase RLS (Row Level Security) policies
- ✅ Never expose sensitive keys in the browser
- ✅ Validate all user inputs server-side
- ✅ Use HTTPS only
- ✅ Enable CORS properly
- ✅ Keep dependencies updated

## Troubleshooting

### Supabase Connection Issues
```bash
# Check your environment variables
cat .env.local

# Verify Supabase is running
# Go to: https://app.supabase.com/projects
```

### Database Schema Not Applied
```bash
# Copy the entire schema.sql content
# Paste into Supabase SQL Editor
# Execute all statements
```

### Styles Not Loading
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall Tailwind
npm install -D tailwindcss@latest

# Run dev server again
npm run dev
```

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Format code
npm run format
```

## Contributing

This is an MVP. Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - feel free to use this for your projects

## Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review the code comments

## Roadmap

- [ ] Real AI integration (OpenAI/Claude)
- [ ] Team collaboration
- [ ] Content scheduling
- [ ] Performance analytics
- [ ] Mobile app
- [ ] Browser extensions
- [ ] API for third-party integration
- [ ] Batch content generation
- [ ] Content templates library
- [ ] Advanced user roles

---

**Built with ❤️ for founders and content creators.**

Questions? Let's build something great together.
