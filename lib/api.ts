/**
 * API utility functions for KV Cognition dashboard
 */

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api'
const API_KEY = process.env.NEXT_PUBLIC_API_KEY

interface ApiOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: any
  headers?: Record<string, string>
}

/**
 * Make authenticated API requests
 */
export async function apiCall(endpoint: string, options: ApiOptions = {}) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (API_KEY) {
    headers['Authorization'] = `Bearer ${API_KEY}`
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

/**
 * Fetch current metrics
 */
export async function fetchMetrics() {
  try {
    return await apiCall('/metrics')
  } catch (error) {
    console.error('Failed to fetch metrics:', error)
    throw error
  }
}

/**
 * Fetch request routing data
 */
export async function fetchRequestRouting() {
  try {
    return await apiCall('/routing')
  } catch (error) {
    console.error('Failed to fetch routing data:', error)
    throw error
  }
}

/**
 * Fetch GPU scheduling data
 */
export async function fetchGPUScheduling() {
  try {
    return await apiCall('/gpu-scheduling')
  } catch (error) {
    console.error('Failed to fetch GPU scheduling:', error)
    throw error
  }
}

/**
 * Fetch KV cache statistics
 */
export async function fetchCacheStats() {
  try {
    return await apiCall('/cache-stats')
  } catch (error) {
    console.error('Failed to fetch cache stats:', error)
    throw error
  }
}

/**
 * Fetch model performance data
 */
export async function fetchModelPerformance() {
  try {
    return await apiCall('/models')
  } catch (error) {
    console.error('Failed to fetch model data:', error)
    throw error
  }
}

/**
 * Fetch batch formation metrics
 */
export async function fetchBatchMetrics() {
  try {
    return await apiCall('/batches')
  } catch (error) {
    console.error('Failed to fetch batch metrics:', error)
    throw error
  }
}

/**
 * Fetch performance timeline data
 */
export async function fetchPerformanceTimeline(minutes: number = 30) {
  try {
    return await apiCall(`/performance-timeline?minutes=${minutes}`)
  } catch (error) {
    console.error('Failed to fetch timeline:', error)
    throw error
  }
}

/**
 * Create webhook subscription for real-time updates
 */
export async function subscribeToMetrics(webhookUrl: string) {
  try {
    return await apiCall('/subscriptions', {
      method: 'POST',
      body: {
        event: 'metrics',
        webhookUrl,
      },
    })
  } catch (error) {
    console.error('Failed to subscribe:', error)
    throw error
  }
}

/**
 * Validate API connection
 */
export async function healthCheck() {
  try {
    const response = await fetch(`${API_BASE}/health`)
    return response.ok
  } catch {
    return false
  }
}
