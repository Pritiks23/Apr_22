'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line } from 'recharts'
import { type GPUOptimizationConfig } from './GPUOptimizationPanel'
import { type SystemMetrics } from '@/lib/gpu-optimization-engine'
import { Layers } from 'lucide-react'

interface Props {
  config: GPUOptimizationConfig
  metrics: SystemMetrics
}

export default function BatchFormation({ config, metrics }: Props) {
  // Show efficiency at different batch sizes
  const batchSizes = [8, 16, 32, 64, 128, 256]
  const batchEfficiency = batchSizes.map((size, idx) => {
    const efficiency = Math.min(95, 40 + (size / 256) * 50 + (config.batchSize === size ? 10 : 0))
    const latency = Math.max(20, 200 - (size * 1.5))

    return {
      size,
      efficiency: Math.round(efficiency),
      latency: Math.round(latency),
      selected: config.batchSize === size,
    }
  })

  // Current batch configuration
  const currentBatch = batchEfficiency.find((b) => b.size === config.batchSize)

  // Batch timeline - show queue buildup and formation
  const queueTimeline = Array.from({ length: 20 }, (_, i) => ({
    time: `${i * 50}ms`,
    queued: Math.max(config.batchSize / 4, Math.sin(i / 4) * config.batchSize + config.batchSize / 2),
    formed: Math.max(0, i > 3 ? config.batchSize : 0),
  }))

  // Cost-throughput tradeoff
  const tradeoffData = batchSizes.map((size) => {
    const throughput = Math.round((1000 / size) * 100) // requests per MS
    const costPerReq = Math.round((100 / throughput) * 100) / 100 // $/request
    return {
      batch: `${size}`,
      throughput,
      cost: costPerReq,
      selected: config.batchSize === size,
    }
  })

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Layers className="text-purple-400" size={24} />
        <div>
          <h3 className="text-lg font-bold text-white">Batch Formation Strategy</h3>
          <p className="text-sm text-gray-400">Queue dynamics and latency-throughput tradeoffs</p>
        </div>
      </div>

      {/* Current Batch Config */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
          <p className="text-xs text-gray-400 mb-1">Current Batch Size</p>
          <p className="text-2xl font-bold text-green-400">{config.batchSize}</p>
          <p className="text-xs text-gray-500 mt-1">Requests per GPU batch</p>
        </div>
        <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
          <p className="text-xs text-gray-400 mb-1">Batch Timeout</p>
          <p className="text-2xl font-bold text-yellow-400">{config.batchTimeout}ms</p>
          <p className="text-xs text-gray-500 mt-1">Queue wait time</p>
        </div>
        <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
          <p className="text-xs text-gray-400 mb-1">Est. Throughput</p>
          <p className="text-2xl font-bold text-blue-400">
            {Math.round((1000 / config.batchSize) * 100)}
          </p>
          <p className="text-xs text-gray-500 mt-1">Batches/second</p>
        </div>
      </div>

      {/* Batch efficiency comparison */}
      <div>
        <p className="text-sm font-semibold text-gray-300 mb-3">Efficiency vs Batch Size</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={batchEfficiency}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="size" stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #4b5563',
                borderRadius: '8px',
              }}
              formatter={(value: number) => `${Math.round(value)}%`}
            />
            <Bar dataKey="efficiency" fill="#8b5cf6" radius={[4, 4, 0, 0]}>
              {batchEfficiency.map((entry, idx) => (
                <Cell key={idx} fill={entry.selected ? '#10b981' : '#8b5cf6'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Queue formation over time */}
      <div>
        <p className="text-sm font-semibold text-gray-300 mb-3">Queue Formation Dynamics</p>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={queueTimeline}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="time" stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #4b5563',
                borderRadius: '8px',
              }}
            />
            <Line
              type="monotone"
              dataKey="queued"
              stroke="#f59e0b"
              strokeWidth={2}
              name="Queued Requests"
              dot={false}
            />
            <Line
              type="stepAfter"
              dataKey="formed"
              stroke="#10b981"
              strokeWidth={2}
              name="Batch Formed"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Configuration Details */}
      <div className="grid grid-cols-2 gap-4 text-xs">
        <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
          <p className="text-gray-400 font-semibold mb-2">Batch Dynamics</p>
          <ul className="text-gray-300 space-y-1">
            <li>Max queue depth: {Math.round(config.batchSize * 2)}</li>
            <li>Expected fill rate: {Math.round((config.targetThroughput / (1000 / config.batchTimeout)) * 100)}%</li>
            <li>Idle time per batch: {Math.max(0, config.batchTimeout - 30).toFixed(0)}ms</li>
            <li>Overhead: {metrics.batchingOverhead}%</li>
          </ul>
        </div>
        <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
          <p className="text-gray-400 font-semibold mb-2">Recommendations</p>
          <ul className="text-gray-300 space-y-1">
            {metrics.kernelOccupancy < 70 && <li>✓ Increase batch size for better occupancy</li>}
            {config.batchTimeout > 50 && <li>✓ Reduce timeout to improve latency</li>}
            {metrics.batchingOverhead > 20 && <li>✓ Amortize overhead with larger batches</li>}
            {config.batchSize > 150 && <li>✓ Current size may be near memory limit</li>}
          </ul>
        </div>
      </div>
    </div>
  )
}
