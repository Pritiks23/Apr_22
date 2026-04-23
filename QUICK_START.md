# KV Cognition MVP - Developer Quick Reference

## 🚀 Getting Started in 3 Steps

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

## 📁 Key Files at a Glance

### If you want to...

#### Add a new metric to the dashboard
👉 Edit: `components/MetricsGrid.tsx`
- Add to metrics array
- Define color and icon
- Component auto-updates

#### Create a new chart/visualization
👉 Create: `components/YourChart.tsx`
- Import from `recharts`
- Add to `components/Dashboard.tsx`
- Follow the template in CONTRIBUTING.md

#### Connect to your backend API
👉 Edit: `lib/api.ts`
- Replace mock fetch functions
- Set `NEXT_PUBLIC_API_BASE_URL` in `.env.local`
- See: API_INTEGRATION.md

#### Import real data in a component
👉 Pattern:
```typescript
import { useFetch } from '@/lib/hooks'
import { fetchMetrics } from '@/lib/api'

const { data, loading, error } = useFetch(fetchMetrics, { interval: 3000 })
```

#### Style a component
👉 Use: Tailwind CSS classes
- Dark theme: `bg-slate-900`, `text-white`
- Accent: `bg-gradient-to-br from-cyan-500 to-blue-600`
- Cards: `bg-slate-900 rounded-xl p-6 border border-slate-700`

#### Deploy to production
👉 Choose platform:
- **Vercel** (easiest): See DEPLOYMENT.md
- **Docker**: `docker build -t kv-cognition . && docker run -p 3000:3000 kv-cognition`
- **Cloud**: AWS ECS, GCP Run, or Kubernetes

## 🎨 Component Tree

```
Dashboard (main container)
├── Header
├── MetricsGrid
  ├── MetricCard (x4)
├── RequestRoutingVisualization
├── GPUSchedulingChart
├── KVCacheReuse
├── ModelSelection
├── BatchFormation
└── PerformanceTimeline
```

## 📊 Data Flow

1. **Component mounts** → imports data (mock or API)
2. **useFetch hook** → handles loading/error/refresh
3. **Data updates** → component re-renders
4. **Charts update** → Recharts handles animation

## 🔑 Important Scripts

```bash
# Development
npm run dev              # Start dev server at http://localhost:3000

# Production
npm run build           # Build optimized bundle
npm start               # Start production server

# Quality
npm run lint            # Check code style
npm run lint -- --fix   # Auto-fix style issues

# Docker
docker build -t kv .    # Build image
docker run -p 3000 .    # Run container
```

## 🌍 Environment Variables

Create `.env.local`:

```env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
NEXT_PUBLIC_API_KEY=your_api_key

# Features
NEXT_PUBLIC_ENABLE_REAL_TIME_UPDATES=true
NEXT_PUBLIC_UPDATE_INTERVAL_MS=3000
```

## 🎯 Common Tasks

### Change update frequency
Edit component:
```typescript
const { data } = useFetch(fetchMetrics, { interval: 5000 }) // 5 seconds
```

### Change chart colors
Edit: `tailwind.config.js`
```javascript
colors: {
  brand: {
    500: '#your-color-code',
  }
}
```

### Add new metric type
1. Add to `lib/types.ts`
2. Create component
3. Add to Dashboard.tsx
4. Import styling from Tailwind

### Add error boundary
```typescript
'use client'
import { ReactNode } from 'react'

export function ErrorBoundary({ children }: { children: ReactNode }) {
  return <div className="error">{children}</div>
}
```

## 🐛 Debugging

```bash
# Enable debug mode
DEBUG=* npm run dev

# Check TypeScript errors
npm run build

# View production build
npm run build && npm start

# Analyze bundle
npm install -D @next/bundle-analyzer
# Configure in next.config.js
```

## 📚 Documentation Map

| Document | Purpose |
|----------|---------|
| README.md | Project overview |
| OVERVIEW.md | Complete feature list |
| DEPLOYMENT.md | Production deployment |
| CONTRIBUTING.md | Development standards |
| API_INTEGRATION.md | Backend API setup |
| PROJECT_STRUCTURE.md | File organization |
| CHANGELOG.md | Version history |
| This file | Quick reference |

## 🔗 File Import Paths

```typescript
// Components
import Component from '@/components/ComponentName'

// Utilities
import { fetchData } from '@/lib/api'
import { useFetch } from '@/lib/hooks'
import type { MyType } from '@/lib/types'

// Mock data
import { generateMetrics } from '@/lib/mock-data'
```

## 🎨 Design Tokens

```typescript
// Colors
Primary: #06b6d4 (cyan)
Secondary: #3b82f6 (blue)
Success: #10b981 (green)
Warning: #f59e0b (orange)
Error: #ef4444 (red)
Background: #0f172a (slate-900)

// Spacing (Tailwind base unit = 4px)
xs: 2px
sm: 4px
md: 8px
lg: 16px
xl: 32px

// Borders
Subtle: 1px solid #334155
Card: 1px solid #475569
```

## 🚦 Component Status

- ✅ Header - Production ready
- ✅ MetricsGrid - Production ready
- ✅ RequestRoutingVisualization - Production ready
- ✅ GPUSchedulingChart - Production ready
- ✅ KVCacheReuse - Production ready
- ✅ ModelSelection - Production ready
- ✅ BatchFormation - Production ready
- ✅ PerformanceTimeline - Production ready

## 🔄 Real-time Updates

### Option 1: Polling (Current)
```typescript
const { data } = useFetch(fetchMetrics, { interval: 3000 })
```

### Option 2: WebSocket
See API_INTEGRATION.md for WebSocket setup

### Option 3: Server-Sent Events
See API_INTEGRATION.md for SSE setup

## 📈 Performance Tips

1. **Memoize expensive renders**
   ```typescript
   const MemoComponent = React.memo(Component)
   ```

2. **Lazy load heavy components**
   ```typescript
   const HeavyComponent = dynamic(() => import('./Heavy'))
   ```

3. **Throttle rapid updates**
   ```typescript
   const { data } = useFetch(fn, { interval: 5000 })
   ```

4. **Use images efficiently**
   ```typescript
   import Image from 'next/image'
   ```

## 🆘 Troubleshooting

### Issue: Port 3000 already in use
```bash
# Use different port
PORT=3001 npm run dev
```

### Issue: Tailwind classes not working
```bash
# Restart dev server
npm run dev
```

### Issue: TypeScript errors
```bash
# Check all errors
npm run build

# Fix auto-fixable errors
npm run lint -- --fix
```

### Issue: Module not found
```bash
# Check path is correct (relative to @/ root)
# Clear cache and restart
rm -rf .next node_modules
npm install
npm run dev
```

## 📞 Need Help?

1. Check README.md for overview
2. Read relevant documentation
3. Search component files for examples
4. Check CONTRIBUTING.md for standards
5. Open GitHub issue if needed

---

**Pro Tips:**
- Use TypeScript for type safety
- Follow Tailwind first for consistency
- Check existing components as templates
- Commit frequently with descriptive messages
- Test locally before deploying

Happy coding! 🎉
