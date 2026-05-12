# AgentDesk - Quick Start Guide

Get AgentDesk running in 5 minutes.

## Prerequisites

- Node.js 18+ installed
- Supabase account (free at supabase.com)

## Step 1: Clone Repository

```bash
cd agentdesk
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Wait for it to initialize

## Step 4: Set Up Database

1. Go to Supabase Dashboard
2. Click "SQL Editor" → "New Query"
3. Open `supabase/schema.sql` from the project
4. Copy all the SQL code
5. Paste into Supabase SQL Editor
6. Click "Run"

## Step 5: Configure Environment

1. Copy `.env.local.example` to `.env.local`
2. Get your Supabase URL and Anon Key from:
   - Supabase Dashboard → Settings → API → URLs
3. Update `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
```

## Step 6: Start Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## What You Can Do

### 📊 Dashboard
- View content metrics
- See recent activity
- Quick access to main features

### ✨ Content Generator
- Input content topic
- Select target audience
- Choose tone and platform
- Get AI-generated content
- Approve or reject

### 📚 Content Library
- Browse all content
- Filter by status (Draft, Approved, Posted)
- Search by title or content
- Manage content lifecycle

### 🎯 Prompt Manager
- Create custom AI prompts
- Organize by category
- Edit existing prompts
- Reuse across projects

## Next Steps

### For Development
```bash
# Build for production
npm run build

# Run production build
npm start

# Run linter
npm run lint
```

### For Deployment
See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel deployment instructions.

### For Architecture Details
See [ARCHITECTURE.md](./ARCHITECTURE.md) for system design details.

### For Full Documentation
See [README.md](./README.md) for comprehensive documentation.

## Project Structure

```
├── app/                  # Next.js pages and API routes
├── components/           # React components
├── hooks/               # Custom React hooks
├── lib/                 # Utilities and configuration
├── types/               # TypeScript types
├── supabase/            # Database schema
└── [config files]       # Next.js, Tailwind, TypeScript config
```

## Common Issues

### Database Connection Failed
- Check Supabase URL and key in `.env.local`
- Verify database schema was created (run SQL again)
- Make sure Supabase project is active

### Styles Not Loading
- Clear `.next` folder: `rm -rf .next`
- Restart dev server: `npm run dev`

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

## Need Help?

1. Check [README.md](./README.md) for full documentation
2. Review [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment help
3. Check [ARCHITECTURE.md](./ARCHITECTURE.md) for design details
4. Review comments in the source code

## Features Implemented ✅

- ✅ Beautiful, modern dashboard
- ✅ Content generation interface
- ✅ Content library with filtering
- ✅ Prompt manager
- ✅ Responsive design
- ✅ Dark mode
- ✅ TypeScript throughout
- ✅ Supabase integration ready
- ✅ Vercel deployment ready
- ✅ Comprehensive documentation

## Ready to Deploy?

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy!

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed steps.

---

**You're all set! Start building with AgentDesk.** 🚀
