# AgentDesk Architecture

## Overview

AgentDesk is built using a modern, scalable architecture designed for rapid development and easy deployment. This document explains the key architectural decisions and patterns used throughout the application.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────┐
│                   Vercel (Hosting)                   │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌──────────────────────────────────────────────┐  │
│  │         Next.js Application                 │  │
│  │  ┌────────────────────────────────────────┐ │  │
│  │  │     App Router (Pages & Layouts)       │ │  │
│  │  ├────────────────────────────────────────┤ │  │
│  │  │  /dashboard    /generator              │ │  │
│  │  │  /library      /prompts                │ │  │
│  │  └────────────────────────────────────────┘ │  │
│  │  ┌────────────────────────────────────────┐ │  │
│  │  │        React Components Layer          │ │  │
│  │  │  • UI Components (shadcn/ui)           │ │  │
│  │  │  • Dashboard Components                │ │  │
│  │  │  • Generator Components                │ │  │
│  │  │  • Content Management Components       │ │  │
│  │  └────────────────────────────────────────┘ │  │
│  │  ┌────────────────────────────────────────┐ │  │
│  │  │      Business Logic & Hooks            │ │  │
│  │  │  • useContent()                        │ │  │
│  │  │  • usePrompts()                        │ │  │
│  │  │  • useToast()                          │ │  │
│  │  └────────────────────────────────────────┘ │  │
│  │  ┌────────────────────────────────────────┐ │  │
│  │  │       API Routes (Backend)             │ │  │
│  │  │  • /api/generate                       │ │  │
│  │  │  • /api/content                        │ │  │
│  │  │  • /api/prompts                        │ │  │
│  │  └────────────────────────────────────────┘ │  │
│  │  ┌────────────────────────────────────────┐ │  │
│  │  │    Utilities & Constants               │ │  │
│  │  │  • Supabase Client                     │ │  │
│  │  │  • Type Definitions                    │ │  │
│  │  │  • Constants & Prompts                 │ │  │
│  │  └────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────┘  │
│                                                     │
└─────────────────────────────────────────────────────┘
          │
          │ HTTPS Requests
          │
┌─────────────────────────────────────────────────────┐
│          Supabase Backend                           │
├─────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────┐  │
│  │   PostgreSQL Database                        │  │
│  │  • projects                                  │  │
│  │  • content_ideas                             │  │
│  │  • generated_content                         │  │
│  │  • prompts                                   │  │
│  │  • activity_logs                             │  │
│  └──────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────┐  │
│  │   Supabase Auth                              │  │
│  │  • User authentication                       │  │
│  │  • Row Level Security (RLS)                  │  │
│  └──────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────┐  │
│  │   Supabase Storage                           │  │
│  │  • File storage (optional)                   │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

## Key Design Decisions

### 1. Full-Stack Next.js

**Why**: Single language (TypeScript), unified deployment, optimal DX

- API routes in `/app/api` co-located with frontend
- Automatic route handling
- Server and client components
- Built-in optimizations (image, font, etc.)

### 2. Supabase for Backend

**Why**: Quick setup, managed database, authentication, RLS built-in

- PostgreSQL for relational data
- Real-time capabilities (can be added)
- Authentication out of the box
- Row Level Security for data isolation
- Reasonable free tier

### 3. React Hooks Over Redux

**Why**: Simplicity for MVP, reduced boilerplate

- `useContent()` and `usePrompts()` for state management
- Local state with `useState`
- No need for complex state machine
- Easy to scale to Context API or Redux later

### 4. Tailwind CSS + shadcn/ui

**Why**: Fast development, consistent design, accessibility built-in

- Utility-first CSS approach
- Headless components from Radix UI
- Pre-built component library
- Dark mode support

### 5. TypeScript Throughout

**Why**: Type safety, better DX, fewer runtime errors

- Strict mode enabled
- Type definitions for all models
- Self-documenting code
- IDE autocomplete support

## Component Architecture

### UI Components (`/components/ui`)

Base components built with shadcn/ui patterns:
- Fully typed with TypeScript
- Reusable across features
- Minimal styling in component files
- Styling via Tailwind classes

```typescript
// Example: Button component pattern
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(...)} {...props} />
  )
)
```

### Feature Components

Organized by feature:
- `/components/dashboard` - Dashboard-specific components
- `/components/generator` - Content generation components
- `/components/prompts` - Prompt management components

Each feature component:
- Handles its own local state
- Uses custom hooks for business logic
- Calls API endpoints for data persistence
- Maintains single responsibility

### Custom Hooks

Business logic extracted to hooks:

```typescript
// useContent hook pattern
export function useContent(projectId: string) {
  const [content, setContent] = useState<GeneratedContent[]>([])
  const [loading, setLoading] = useState(false)
  
  const fetchContent = useCallback(async () => {
    // implementation
  }, [])
  
  return { content, loading, fetchContent, ... }
}
```

Benefits:
- Logic reusability
- Easier testing
- Separation of concerns
- Clear dependencies

## Data Flow

### Content Generation Flow

```
User Input (GeneratorForm)
         │
         ▼
handleGenerate()
         │
         ▼
POST /api/generate
         │
         ▼
Mock AI or OpenAI API
         │
         ▼
JSON Response
         │
         ▼
setGeneratedContent()
         │
         ▼
ContentCard Component
         │
         ▼
User sees generated content
```

### Content Approval Flow

```
ContentCard (Draft Status)
         │
         ▼
User clicks "Approve"
         │
         ▼
handleApprove(id)
         │
         ▼
Update local state to 'approved'
         │
         ▼
POST /api/content/{id} (async)
         │
         ▼
Show success toast
```

## State Management Pattern

### Local Component State

```typescript
const [content, setContent] = useState<GeneratedContent[]>([])
```

Best for:
- UI state (isOpen, activeTab, etc.)
- Form data
- Temporary data

### Custom Hook State

```typescript
const { content, loading, error, fetchContent } = useContent(projectId)
```

Best for:
- Data fetching
- Side effects
- Reusable logic

### Future: Context API

When needed across multiple pages:
```typescript
const { user, project } = useProject()
```

### Future: Server State (SWR/React Query)

For optimization:
```typescript
const { data, isLoading } = useSWR('/api/content', fetcher)
```

## Error Handling

### API Error Pattern

```typescript
try {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Failed')
  return await response.json()
} catch (error) {
  setError(error.message)
  showToast(error.message, 'error')
}
```

### Component Error Boundary (Optional)

Can be added for production:
```typescript
<ErrorBoundary>
  <GeneratorPage />
</ErrorBoundary>
```

## Performance Optimizations

### Current Implementation

1. **Component Code Splitting**: Next.js App Router automatic
2. **CSS Optimization**: Tailwind CSS purge
3. **Image Optimization**: Next.js Image component (when added)
4. **Font Optimization**: System fonts + next/font (when added)

### Future Optimizations

1. **React.memo** for expensive components
2. **useCallback** for event handlers
3. **useMemo** for computed values
4. **SWR/React Query** for caching
5. **Virtualization** for long lists
6. **Database query optimization** and indexing

## Security Considerations

### Row Level Security (RLS)

Every table uses Supabase RLS:
```sql
CREATE POLICY projects_select ON projects
  FOR SELECT USING (auth.uid() = user_id);
```

Benefits:
- Data isolation at database level
- No possibility of data leakage
- Secure by default

### API Security

1. Environment variables never exposed
2. API routes validate input
3. Supabase client handles auth
4. CORS configured properly

### Data Validation

```typescript
if (!topic || !target_audience || !tone || !platform) {
  return NextResponse.json(
    { error: 'Missing required fields' },
    { status: 400 }
  )
}
```

## Scalability Patterns

### Horizontal Scaling

- ✅ Vercel handles load balancing
- ✅ CDN distributes static assets
- ✅ Supabase manages database replication

### Vertical Scaling

Ready for:
- Adding more API routes
- Implementing caching layer (Redis)
- Database query optimization
- Background jobs (Bull, Resque)

### Adding Authentication

```typescript
// In hooks
const { user } = useAuth()
const { content } = useContent(user?.id)

// Automatic RLS filtering
```

### Adding Real-time Updates

```typescript
// Supabase Realtime
supabase
  .from('generated_content')
  .on('*', payload => {
    // Update UI
  })
  .subscribe()
```

## Testing Strategy

### Unit Tests (Jest)

```typescript
test('formatDate returns correct format', () => {
  expect(formatDate('2024-01-01')).toBe('Jan 1, 2024')
})
```

### Component Tests (React Testing Library)

```typescript
test('Button renders with correct text', () => {
  render(<Button>Click me</Button>)
  expect(screen.getByText('Click me')).toBeInTheDocument()
})
```

### Integration Tests

Test API routes and component interactions

### E2E Tests (Playwright)

Test complete user workflows

## Deployment Architecture

### Build Process

```
git push → Vercel → npm install → next build → Deployment
```

### Runtime Environment

- Node.js 18+ runtime
- Edge Functions (optional)
- Serverless Functions (API routes)

### Environment Strategy

```
.env.local (local dev)
    ↓
vercel.json (deployment config)
    ↓
.env.production (Vercel dashboard)
```

## Monitoring & Observability

### Current

- Vercel Analytics (built-in)
- Browser console errors

### Future

- **Sentry** for error tracking
- **LogRocket** for session replay
- **Datadog** for performance monitoring
- **Mixpanel** for user analytics

## Tech Debt & Future Refactoring

### Short Term

- [ ] Add error boundaries
- [ ] Implement loading skeletons
- [ ] Add input validation
- [ ] Add E2E tests

### Medium Term

- [ ] Migrate to Context API
- [ ] Add SWR/React Query
- [ ] Implement real-time updates
- [ ] Add image optimization

### Long Term

- [ ] GraphQL layer (optional)
- [ ] Microservices (if needed)
- [ ] Mobile app (React Native)
- [ ] Desktop app (Electron)

## Best Practices Applied

✅ TypeScript strict mode
✅ Responsive design mobile-first
✅ Accessibility (WCAG 2.1 AA target)
✅ Environmental variables
✅ Component composition
✅ Single Responsibility Principle
✅ DRY (Don't Repeat Yourself)
✅ Convention over Configuration
✅ Git-friendly code

## Conclusion

AgentDesk's architecture prioritizes:
1. **Developer Experience** - Fast iteration, clear patterns
2. **User Experience** - Responsive, performant, accessible
3. **Maintainability** - Well-organized, typed, documented
4. **Scalability** - Ready to grow without major refactors

The codebase is optimized for an MVP that can evolve into a full-featured product as requirements grow.
