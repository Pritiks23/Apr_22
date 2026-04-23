/**
 * TypeScript type definitions for KV Cognition dashboard
 */

// Dashboard Metrics
export interface DashboardMetric {
  label: string
  value: number
  unit: string
  change: number
  icon?: React.ReactNode
  color?: string
  source?: string  // Data source attribution
}

// Request Routing
export interface RequestRoute {
  name: string
  value: number
  fill?: string
  cost?: number
  latency?: number
  efficiency?: number
  source?: string  // Data source attribution
}

// GPU Scheduling
export interface GPUSchedulePoint {
  time: string
  allocated: number
  utilized: number
  efficient: number
  cost?: number
  source?: string  // Data source attribution
}

// Cache Statistics
export interface CacheStats {
  name: string
  value: number
  source?: string  // Data source attribution
}

export interface DetailedCacheStats {
  hitRate: number
  missRate: number
  sharedPrompts: number
  totalPrompts: number
  memorySaved: number
  bandwidthSaved: number
}

// Model Performance
export interface Model {
  id: string
  name: string
  usage: number
  latency: number
  tokenCost: number
  selected: boolean
  accuracy?: number
  throughput?: number
  source?: string  // Data source attribution
}

// Batch Formation
export interface BatchMetric {
  name: string
  batches: number
  size?: number
  throughput?: number
  fill?: string
  source?: string  // Data source attribution
}

// Performance Timeline
export interface PerformancePoint {
  time: string
  timestamp?: string
  tokensPerSec: number
  latency: number
  throughput: number
  gpuUtilization?: number
  cacheHitRate?: number
  source?: string  // Data source attribution
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data: T
  timestamp: string
  error?: string
}

export interface MetricsResponse {
  metrics: DashboardMetric[]
  timestamp: string
}

export interface RoutingResponse {
  routes: RequestRoute[]
  totalRouted: number
  costOptimization: number
}

export interface GPUScheduleResponse {
  schedule: GPUSchedulePoint[]
  averageUtilization: number
}

export interface CacheResponse {
  stats: DetailedCacheStats
  timestamp: string
}

export interface ModelResponse {
  models: Model[]
  activeModels: number
}

export interface BatchResponse {
  batches: BatchMetric[]
  totalBatches: number
  averageSize: number
  efficiency: number
}

export interface TimelineResponse {
  timeline: PerformancePoint[]
  period: string
  summary: {
    avgTokensPerSec: number
    avgLatency: number
    avgThroughput: number
  }
}

// UI Component Props
export interface CardProps {
  title: string
  description?: string
  children?: React.ReactNode
  className?: string
}

export interface MetricCardProps {
  label: string
  value: number
  unit: string
  change: number
  icon: React.ReactNode
  color: string
}

export interface ChartContainerProps {
  title: string
  description?: string
  children?: React.ReactNode
  footer?: React.ReactNode
}

// Hooks
export interface UseFetchOptions {
  interval?: number
  enabled?: boolean
  onError?: (error: Error) => void
  cacheTime?: number
}

export interface UseFetchResult<T> {
  data: T | null
  loading: boolean
  error: Error | null
  refetch: () => Promise<void>
}

// Configuration
export interface DashboardConfig {
  updateInterval: number
  maxDataPoints: number
  enableRealTime: boolean
  apiTimeout: number
}

export interface ThemeConfig {
  colors: {
    primary: string
    secondary: string
    accent: string
    success: string
    warning: string
    danger: string
  }
  spacing: {
    xs: string
    sm: string
    md: string
    lg: string
    xl: string
  }
}

// Events
export interface MetricsUpdateEvent {
  metrics: DashboardMetric[]
  timestamp: number
}

export interface AlertEvent {
  id: string
  level: 'info' | 'warning' | 'error'
  message: string
  timestamp: number
  action?: () => void
}

// Status Types
export type HealthStatus = 'healthy' | 'degraded' | 'offline'
export type LoadingState = 'idle' | 'loading' | 'success' | 'error'

// Constants
export const CHART_COLORS = {
  cyan: '#06b6d4',
  blue: '#3b82f6',
  purple: '#8b5cf6',
  pink: '#ec4899',
  orange: '#f59e0b',
  green: '#10b981',
  red: '#ef4444',
}

export const METRIC_UNITS = {
  tokensPerSecond: 'token/s',
  percentage: '%',
  milliseconds: 'ms',
  gigabytes: 'GB',
  megabytesPerSecond: 'MB/s',
}
