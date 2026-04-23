'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ComposedChart, Bar } from 'recharts'
import { type GPUOptimizationConfig } from './GPUOptimizationPanel'
import { type SystemMetrics } from '@/lib/gpu-optimization-engine'
import { TrendingUp } from 'lucide-react'

interface Props {
  config: GPUOptimizationConfig
  metrics: SystemMetrics
}

export default function PerformanceTimeline({ config, metrics }: Props) {
  const tokensPerGPU = metrics.estimatedTokensPerGPUSec
  const totalToks = tokensPerGPU * config.totalGPUs

  // Latency breakdown: prefill dominates initially, decode adds per-token latency
  const latencyBreakdown = Array.from({ length: 7 }, (_, i) => ({
    time: `${12 + i}:00`,
    prefillLatency: metrics.prefillLatency + Math.random() * 10,
    generateLatency: metrics.generateLatency + Math.random() * 5,
    queueingLatency: Math.max(0, config.batchTimeout - 20 + Math.random() * 10),
    total: metrics.prefillLatency + metrics.generateLatency + config.batchTimeout,
  }))

  // Throughput trend: show idealized with some noise
  const throughputTrend = Array.from({ length: 7 }, (_, i) => ({
    time: `${12 + i}:00`,
    throughput: Math.round(totalToks * (0.8 + Math.sin(i / 3) * 0.15 + Math.random() * 0.05)),
    theoretical: Math.round(totalToks),
    occupancy: Math.round(metrics.kernelOccupancy + Math.sin(i / 2) * 5),
  }))

  // GPU efficiency curve
  const efficiencyCurve = Array.from({ length: 20 }, (_, i) => {
    const batchSize = Math.max(8, i * 13)
    const efficiency = Math.min(90, 30 + (batchSize / 300) * 60)
    return {
      batch: Math.round(batchSize),
      efficiency: Math.round(efficiency),
      occupancy: Math.min(95, 40 + (batchSize / 256) * 50),
    }
  })

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <TrendingUp className="text-green-400" size={24} />
        <div>
          <h3 className="text-lg font-bold text-white">Performance Timeline & Latency Breakdown</h3>
          <p className="text-sm text-gray-400">System efficiency and bottleneck analysis</p>
        </div>
      </div>

      {/* Latency breakdown */}
      <div>
        <p className="text-sm font-semibold text-gray-300 mb-3">Latency Breakdown Over Time</p>
        <ResponsiveContainer width="100%" height={220}>
          <ComposedChart data={latencyBreakdown}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="time" stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #4b5563',
                borderRadius: '8px',
              }}
              formatter={(value: number) => `${Math.round(value)}ms`}
            />
            <Legend />
            <Bar dataKey="prefillLatency" stackId="a" fill="#8b5cf6" name="Prefill" />
            <Bar dataKey="generateLatency" stackId="a" fill="#f59e0b" name="Generate" />
            <Bar dataKey="queueingLatency" stackId="a" fill="#6b7280" name="Queuing" />
            <Line type="monotone" dataKey="total" stroke="#ef4444" strokeWidth={3} name="Total Latency" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Throughput and occupancy trend */}
      <div>
        <p className="text-sm font-semibold text-gray-300 mb-3">Throughput Trend & Occupancy</p>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={throughputTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="time" stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="left" stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="right" orientation="right" stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #4b5563',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="throughput"
              stroke="#10b981"
              strokeWidth={2}
              name="Actual Throughput (tok/s)"
              dot={false}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="theoretical"
              stroke="#6b7280"
              strokeWidth={1}
              strokeDasharray="5 5"
              name="Theoretical Max"
              dot={false}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="occupancy"
              stroke="#06b6d4"
              strokeWidth={2}
              name="Kernel Occupancy %"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Efficiency vs batch size */}
      <div>
        <p className="text-sm font-semibold text-gray-300 mb-3">Efficiency Curve (Batch Size Impact)</p>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={efficiencyCurve}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="batch" stroke="#9ca3af" tick={{ fontSize: 12 }} label={{ value: 'Batch Size', position: 'insideBottomRight', offset: -5 }} />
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
            <Line type="monotone" dataKey="efficiency" stroke="#8b5cf6" strokeWidth={2} name="Compute Efficiency" dot={false} />
            <Line type="monotone" dataKey="occupancy" stroke="#10b981" strokeWidth={2} name="Kernel Occupancy" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Key insights */}
      <div className="grid grid-cols-2 gap-4 text-xs">
        <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
          <p className="text-gray-400 font-semibold mb-2">Current Configuration</p>
          <div className="text-gray-300 space-y-1">
            <p>Tokens/GPU/sec: {tokensPerGPU}</p>
            <p>Total system: {Math.round(totalToks).toLocaleString()} tok/s</p>
            <p>Occupancy: {metrics.kernelOccupancy}%</p>
            <p>Efficiency: {metrics.computeEfficiency}%</p>
          </div>
        </div>
        <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
          <p className="text-gray-400 font-semibold mb-2">Latency Components</p>
          <div className="text-gray-300 space-y-1">
            <p>Prefill: {metrics.prefillLatency}ms</p>
            <p>Generate: {metrics.generateLatency}ms</p>
            <p>Queue: ~{config.batchTimeout}ms</p>
            <p>Total (p99): {metrics.prefillLatency + metrics.generateLatency + config.batchTimeout}ms</p>
          </div>
        </div>
      </div>
    </div>
  )
}
