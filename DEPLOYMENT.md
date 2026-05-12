# AgentDesk Deployment Guide

## Local Development Setup

### 1. Clone the Repository
```bash
cd agentdesk
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Create a new project (free tier is sufficient)
4. Wait for the project to be created

### 4. Configure Environment Variables
```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your Supabase credentials:
```
NEXT_PUBLIC_SUPABASE_URL=https://[project-id].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Get these values from:
- Settings → API → Project Settings in Supabase dashboard

### 5. Set Up Database Schema
1. Go to Supabase dashboard → SQL Editor
2. Create new query
3. Copy entire contents of `supabase/schema.sql`
4. Paste into the editor
5. Click "Run" to execute all statements

### 6. Start Development Server
```bash
npm run dev
```

Navigate to [http://localhost:3000](http://localhost:3000)

## Deployment to Vercel

### Prerequisites
- GitHub account with the code repository
- Vercel account

### Steps

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial AgentDesk setup"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Select "Import Git Repository"
   - Choose your GitHub repository
   - Click "Import"

3. **Configure Environment Variables**
   - In Vercel dashboard, go to "Settings" → "Environment Variables"
   - Add:
     ```
     NEXT_PUBLIC_SUPABASE_URL
     NEXT_PUBLIC_SUPABASE_ANON_KEY
     ```
   - Click "Save"

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Your app is now live!

## Post-Deployment Checklist

- [ ] Test authentication flow
- [ ] Verify database connectivity
- [ ] Test content generation
- [ ] Check responsive design on mobile
- [ ] Verify API endpoints work
- [ ] Test content library filtering
- [ ] Enable CDN caching for static assets
- [ ] Set up error monitoring (Sentry recommended)
- [ ] Configure custom domain (if needed)

## Monitoring & Maintenance

### Enable Sentry (Error Tracking)
```bash
npm install @sentry/nextjs
```

Add to `next.config.js`:
```javascript
const withSentry = require("@sentry/nextjs/withSentry");

const nextConfig = {
  // your config
};

module.exports = withSentry(nextConfig, {
  org: "your-org",
  project: "your-project",
});
```

### Database Backups
- Supabase automatically backs up daily
- Access backups in: Settings → Backups

### Performance Monitoring
- Use Vercel Analytics (built-in)
- Check Next.js performance dashboard

## Scaling Considerations

### Database Optimization
- Add more indexes for frequently queried columns
- Consider connection pooling for high traffic
- Implement caching for frequently accessed data

### CDN Configuration
- Vercel includes global CDN by default
- Configure cache headers in `next.config.js`

### Load Testing
```bash
# Simple load test with Apache Bench
ab -n 1000 -c 10 https://your-app.vercel.app/
```

## Troubleshooting

### 502 Bad Gateway
- Check database connection
- Verify environment variables are set
- Review logs in Vercel dashboard

### CORS Errors
- Check Supabase CORS settings
- Verify API endpoint URLs

### Slow Performance
- Check database query performance
- Review Vercel analytics
- Consider implementing caching

### Database Connection Issues
```bash
# Test connection locally
npm run dev

# Check logs
tail -f ~/.pm2/logs/
```

## Rollback Procedure

### Rollback to Previous Version
```bash
# In Vercel dashboard
# Go to Deployments
# Click on previous deployment
# Click "Redeploy"
```

## Support

For deployment issues:
1. Check Vercel status page
2. Review Supabase status
3. Check browser console for errors
4. Review server logs in Vercel dashboard

---

**Need help? Refer to:**
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
