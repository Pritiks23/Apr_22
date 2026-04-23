/**
 * Custom React hooks for data fetching and state management
 */

import { useState, useEffect, useCallback, useRef } from 'react'

interface UseFetchOptions {
  interval?: number
  enabled?: boolean
  onError?: (error: Error) => void
}

interface UseFetchResult<T> {
  data: T | null
  loading: boolean
  error: Error | null
  refetch: () => Promise<void>
}

/**
 * Hook for fetching data with automatic polling
 */
export function useFetch<T>(
  fetchFn: () => Promise<T>,
  options: UseFetchOptions = {}
): UseFetchResult<T> {
  const { interval = 3000, enabled = true, onError } = options
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const refetch = useCallback(async () => {
    try {
      setLoading(true)
      const result = await fetchFn()
      setData(result)
      setError(null)
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      setError(error)
      onError?.(error)
    } finally {
      setLoading(false)
    }
  }, [fetchFn, onError])

  useEffect(() => {
    if (!enabled) return

    refetch()
    const timer = setInterval(refetch, interval)
    return () => clearInterval(timer)
  }, [refetch, interval, enabled])

  return { data, loading, error, refetch }
}

/**
 * Hook for managing real-time metrics updates
 */
export function useMetricsUpdates(
  onUpdate: (metrics: any) => void,
  options: { enabled?: boolean } = {}
) {
  const { enabled = true } = options

  useEffect(() => {
    if (!enabled) return

    const handleUpdate = (event: Event) => {
      const customEvent = event as CustomEvent
      onUpdate(customEvent.detail)
    }

    window.addEventListener('metricsUpdate', handleUpdate)
    return () => window.removeEventListener('metricsUpdate', handleUpdate)
  }, [enabled, onUpdate])
}

/**
 * Hook for debouncing values
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

/**
 * Hook for throttling callbacks
 */
export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T {
  const lastRun = useRef<number>(Date.now())

  return ((...args) => {
    const now = Date.now()
    if (now - lastRun.current >= delay) {
      lastRun.current = now
      callback(...args)
    }
  }) as T
}

/**
 * Hook for local storage persistence
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = typeof window !== 'undefined' ? window.localStorage.getItem(key) : null
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value
        setStoredValue(valueToStore)
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, JSON.stringify(valueToStore))
        }
      } catch (error) {
        console.error(`Error storing ${key}:`, error)
      }
    },
    [key, storedValue]
  )

  return [storedValue, setValue] as const
}

/**
 * Hook for tracking previous value
 */
export function usePrevious<T>(value: T): T | undefined {
  const ref = useState<T | undefined>(undefined)[0] as any
  
  useEffect(() => {
    ref.current = value
  }, [value])

  return ref.current
}
