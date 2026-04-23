'use client'

import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { type GPUOptimizationConfig } from './GPUOptimizationPanel'
import { type SystemMetrics } from '@/lib/gpu-optimization-engine'
import { Database } from 'lucide-react'

interface Props {
  config: GPUOptimizationConfig
  metrics: SystemMetrics
}

export default function MemoryBandwidthChart({ config, metrics }: Props) {
  // Simulate bandwidth demand over time (showing peak patterns)
  const bandwidthTimeline = Array.from({ length: 25 }, (_, i) => {
    const base = metrics.memoryBandwidthUtilized
    const pattern = Math.sin(i / 6) * 15 + Math.cos(i / 12) * 10
    const peak = Math.min(95, base + pattern)
    const withoutCache = Math.min(100, peak * 1.4)

    return {
      time: `${i % 24}:00`,
      bandwidth: Math.max(30, peak),
      theoretical: 100,
      withoutCache: withoutCache,
      kvCacheSavings: Math.max(5, withoutCache - peak),
    }
  })

  // Cache efficiency breakdown
  const cacheBreakdown = [
    {
      stage: 'Prefill',
      withCache: 65,
      withoutCache: 85,
      cached: 0,
    },
    {
      stage: 'Decode Phase 1',
      withCache: metrics.kvCacheEfficiency * 0.8,
      withoutCache: 100,
      cached: metrics.kvCacheEfficiency,
    },
    {
      stage: 'Decode Phase 2',
      withCache: metrics.kvCacheEfficiency * 0.85,
      withoutCache: 100,
      cached: metrics.kvCacheEfficiency,
    },
  ]

  // Impact analysis
  const impactMetrics = [
    {
      label: 'BW saved by KV-cache',
      value: `${Math.round((1 - metrics.memoryBandwidthUtilized / 100) * 35)}%`,
      color: '#10b981',
    },
    {
      label: 'Effective BW utilized',
      value: `${Math.round(metrics.memoryBandwidthUtilized)}%`,
      color: '#f59e0b',
    },
    {
      label: 'Cache hit rate',
      value: `${Math.round(metrics.kvCacheEfficiency)}%`,
      color: '#06b6d4',
    },
  ]

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Database className="text-cyan-400" size={24} />
        <div>
          <h3 className="text-lg font-bold text-white">Memory Bandwidth Optimization</h3>
          <p className="text-sm text-gray-400">KV-cache impact on memory traffic</p>
        </div>
      </div>

      {/* Bandwidth timeline */}
      <div>
        <p className="text-sm font-semibold text-gray-300 mb-3">24H Bandwidth Utilization</p>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={bandwidthTimeline}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="time" stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #4b5563',
                borderRadius: '8px',
              }}
              formatter={(value: number) => `${Math.round(value)}%`}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="bandwidth"
              fill="#06b6d4"
              stroke="#0891b2"
              name="With KV-cache"
              opacity={0.5}
            />
            <Area
              type="monotone"
              dataKey="withoutCache"
              fill="#ef4444"
              stroke="#dc2626"
              name="Without cache"
              opacity={0.2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Impact metrics */}
      <div className="grid grid-cols-3 gap-4">
        {impactMetrics.map((metric, i) => (
          <div key={i} className="bg-gray-800/50 p-3 rounded border border-gray-700">
            <p className="text-xs text-gray-400 mb-1">{metric.label}</p>
            <p className="text-lg font-bold" style={{ color: metric.color }}>
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Cache efficiency by phase */}
      <div>
        <p className="text-sm font-semibold text-gray-300 mb-3">Cache Efficiency by Phase</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={cacheBreakdown}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="stage" stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #4b5563',
                borderRadius: '8px',
              }}
              formatter={(value: number) => `${Math.round(value)}%`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="withoutCache"
              stroke="#ef4444"
              strokeWidth={2}
              name="Without KV-Cache"
              dot={{ fill: '#ef4444' }}
            />
            <Line
              type="monotone"
              dataKey="withCache"
              stroke="#10b981"
              strokeWidth={2}
              name="With KV-Cache"
              dot={{ fill: '#10b981' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* KV-Cache Strategy Details */}
      <div className="grid grid-cols-2 gap-4 text-xs">
        <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
          <p className="text-gray-400 font-semibold mb-2">Current Strategy: {config.kvCacheStrategy}</p>
          {config.kvCacheStrategy === 'aggressive' && (
            <ul className="text-gray-300 space-y-1 list-disc pl-4">
              <li>Max prefix sharing across requests</li>
              <li>Hit rate: {Math.round(metrics.kvCacheEfficiency)}%</li>
              <li>Higher latency, lower bandwidth</li>
            </ul>
          )}
          {config.kvCacheStrategy === 'balanced' && (
            <ul className="text-gray-300 space-y-1 list-disc pl-4">
              <li>Moderate prefix reuse</li>
              <li>Hit rate: {Math.round(metrics.kvCacheEfficiency)}%</li>
              <li>Balanced latency/efficiency</li>
            </ul>
          )}
          {config.kvCacheStrategy === 'conservative' && (
            <ul className="text-gray-300 space-y-1 list-disc pl-4">
              <li>Minimal prefix caching</li>
              <li>Hit rate: {Math.round(metrics.kvCacheEfficiency)}%</li>
              <li>Lower latency, higher bandwidth</li>
            </ul>
          )}
        </div>

        <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
          <p className="text-gray-400 font-semibold mb-2">Memory Configuration</p>
          <div className="text-gray-300 space-y-1">
            <p>Batch Size: {config.batchSize}</p>
            <p>Memory Target: {config.memoryUtilizationTarget}%</p>
            <p>Expected VRAM: ~{Math.round((config.batchSize / 32) * 80)}GB per GPU</p>
            <p className="text-blue-400 pt-2">
              Tokens sustained: {Math.round((metrics.estimatedTokensPerGPUSec * config.targetThroughput) / 10000)}
            </p>
          </div>
        </div>
      </div>

      {/* Optimization recommendation */}
      {metrics.memoryBandwidthUtilized > 85 && (
        <div className="bg-blue-900/20 border border-blue-500/50 rounded p-3 text-xs text-blue-300">
          <p className="font-semibold mb-1">💡 Optimization Opportunity</p>
          <p>
            Memory bandwidth is nearly saturated. Consider enabling aggressive KV-cache strategy to reduce redundant
            memory access.
          </p>
        </div>
      )}
    </div>
  )
}
