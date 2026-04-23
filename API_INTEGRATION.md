# API Integration Guide

## Overview

The KV Cognition dashboard currently uses mock data for demonstration. This guide explains how to integrate with a real backend API.

## Quick Start

### 1. Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_BASE_URL=https://api.kv-cognition.com
NEXT_PUBLIC_API_KEY=your_api_key_here
```

### 2. Enable API Mode

Replace mock data imports with API calls in components:

```typescript
// Before (mock data)
import { generateMetrics } from '@/lib/mock-data'

// After (real API)
import { fetchMetrics } from '@/lib/api'
import { useFetch } from '@/lib/hooks'
```

### 3. Update Components

#### MetricsGrid Example

**Before (mock):**
```typescript
const [metrics, setMetrics] = useState<Metric[]>([...])

useEffect(() => {
  const interval = setInterval(() => {
    setMetrics((prev) =>
      prev.map((metric) => ({
        ...metric,
        value: Math.max(1, metric.value + (Math.random() - 0.5) * 20),
      }))
    )
  }, 3000)
  return () => clearInterval(interval)
}, [])
```

**After (API):**
```typescript
const { data: metrics, loading, error } = useFetch(
  fetchMetrics,
  { interval: 3000 }
)

if (loading) return <LoadingSpinner />
if (error) return <ErrorMessage error={error} />
```

#### RequestRoutingVisualization Example

**Before (mock):**
```typescript
const data = [
  { name: 'Cluster A', value: 4200, fill: '#06b6d4' },
  // ...
]
```

**After (API):**
```typescript
const { data: routingData } = useFetch(fetchRequestRouting, { interval: 5000 })

return (
  <BarChart data={routingData || []}>
    {/* Chart configuration */}
  </BarChart>
)
```

## API Endpoints

Expected backend API structure:

### GET /api/metrics
Returns current system metrics.

```typescript
{
  "metrics": [
    {
      "label": "Tokens/GPU/s",
      "value": 8420,
      "unit": "",
      "change": 12.5
    },
    // ...
  ]
}
```

### GET /api/routing
Returns request routing distribution.

```typescript
{
  "routes": [
    {
      "name": "Cluster A",
      "value": 4200,
      "fill": "#06b6d4",
      "cost": 0.45,
      "latency": 92
    },
    // ...
  ]
}
```

### GET /api/gpu-scheduling
Returns GPU utilization timeline.

```typescript
{
  "schedule": [
    {
      "time": "00:00",
      "allocated": 65,
      "utilized": 45,
      "efficient": 35
    },
    // ...
  ]
}
```

### GET /api/cache-stats
Returns KV-cache performance.

```typescript
{
  "hitRate": 87.6,
  "sharedPrompts": 2300,
  "totalPrompts": 2600,
  "memorySaved": 456
}
```

### GET /api/models
Returns model performance data.

```typescript
{
  "models": [
    {
      "name": "GPT-4-Turbo",
      "usage": 35,
      "latency": 120,
      "tokenCost": 0.03,
      "selected": true,
      "accuracy": 0.95
    },
    // ...
  ]
}
```

### GET /api/batches
Returns batch formation metrics.

```typescript
{
  "batches": [
    {
      "size": 8,
      "count": 120,
      "throughput": 0.92
    },
    // ...
  ]
}
```

### GET /api/performance-timeline?minutes=30
Returns historical performance data.

```typescript
{
  "timeline": [
    {
      "timestamp": "2024-04-23T12:00:00Z",
      "tokensPerSec": 7200,
      "latency": 110,
      "throughput": 85,
      "gpuUtilization": 78,
      "cacheHitRate": 84
    },
    // ...
  ]
}
```

## Error Handling

### Network Errors

```typescript
const { data, error } = useFetch(fetchMetrics)

if (error) {
  return (
    <div className="bg-red-900/20 border border-red-700 rounded p-4">
      <p className="text-red-400">Failed to load metrics: {error.message}</p>
      <button onClick={() => refetch()}>Retry</button>
    </div>
  )
}
```

### Graceful Fallback

```typescript
// Use fallback data if API fails
const { data: metrics = DEFAULT_METRICS, error } = useFetch(fetchMetrics)
```

## Real-Time Updates

### WebSocket Integration

```typescript
// lib/websocket.ts
export class MetricsWebSocket {
  private ws: WebSocket
  
  constructor(url: string) {
    this.ws = new WebSocket(url)
    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data)
      window.dispatchEvent(new CustomEvent('metricsUpdate', { detail: data }))
    }
  }
  
  close() {
    this.ws.close()
  }
}

// Usage in component
useEffect(() => {
  const ws = new MetricsWebSocket('wss://api.kv-cognition.com/ws/metrics')
  return () => ws.close()
}, [])
```

### Server-Sent Events (SSE)

```typescript
// lib/sse.ts
export function subscribeToMetrics(onUpdate: (data: any) => void) {
  const eventSource = new EventSource(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/metrics/stream`
  )
  
  eventSource.onmessage = (event) => {
    onUpdate(JSON.parse(event.data))
  }
  
  return () => eventSource.close()
}
```

## Performance Optimization

### Caching
```typescript
const cache = new Map<string, { data: any; timestamp: number }>()
const CACHE_TTL = 30000 // 30 seconds

export async function cachedFetch(key: string, fetchFn: () => Promise<any>) {
  const cached = cache.get(key)
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data
  }
  
  const data = await fetchFn()
  cache.set(key, { data, timestamp: Date.now() })
  return data
}
```

### Request Deduplication
```typescript
const pendingRequests = new Map<string, Promise<any>>()

export async function dedupedFetch(key: string, fetchFn: () => Promise<any>) {
  if (pendingRequests.has(key)) {
    return pendingRequests.get(key)
  }
  
  const promise = fetchFn().finally(() => pendingRequests.delete(key))
  pendingRequests.set(key, promise)
  return promise
}
```

## Testing with Mock Data

Run dev mode with mock data as fallback:

```typescript
// components/MetricsGrid.tsx
const { data: metrics = generateMetrics() } = useFetch(
  process.env.NODE_ENV === 'production' ? fetchMetrics : async () => generateMetrics()
)
```

## Monitoring API Health

```typescript
// lib/health.ts
export async function monitorAPIHealth() {
  setInterval(async () => {
    const isHealthy = await healthCheck()
    if (!isHealthy) {
      console.error('API health check failed')
      // Notify user or switch to fallback mode
    }
  }, 60000)
}
```

## Common Integration Patterns

### Pattern 1: Simple Polling
```typescript
const { data, loading, error } = useFetch(fetchMetrics, { interval: 3000 })
```

### Pattern 2: WebSocket + Fallback
```typescript
useEffect(() => {
  try {
    const ws = new MetricsWebSocket(wsUrl)
  } catch {
    // Fallback to polling
    useFetch(fetchMetrics, { interval: 3000 })
  }
}, [])
```

### Pattern 3: Hybrid (WebSocket + Periodic Sync)
```typescript
useEffect(() => {
  const ws = new MetricsWebSocket(wsUrl)
  const syncInterval = setInterval(() => {
    refetch() // Periodic sync to verify data
  }, 30000)
  
  return () => {
    ws.close()
    clearInterval(syncInterval)
  }
}, [])
```

## Debugging API Issues

### Enable Debug Logging
```typescript
// lib/api.ts
const DEBUG = process.env.NEXT_PUBLIC_DEBUG === 'true'

export async function apiCall(endpoint: string, options: ApiOptions = {}) {
  if (DEBUG) console.log('API:', endpoint, options)
  
  const response = await fetch(...)
  
  if (DEBUG) console.log('Response:', response)
  return response.json()
}
```

### Request Inspector
```typescript
// Add to network tab
// window.apiRequests = [] // Track all API calls
```

## Migration Checklist

- [ ] Create `.env.local` with API endpoint
- [ ] Update MetricsGrid component
- [ ] Update RequestRoutingVisualization
- [ ] Update GPUSchedulingChart
- [ ] Update KVCacheReuse
- [ ] Update ModelSelection
- [ ] Update BatchFormation
- [ ] Update PerformanceTimeline
- [ ] Add error boundaries
- [ ] Add loading states
- [ ] Test with real API
- [ ] Monitor for errors
- [ ] Profile performance
- [ ] Document any data transformations

## Support

For API integration issues, refer to backend documentation or contact the development team.
