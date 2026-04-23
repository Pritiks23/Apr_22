'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { type GPUOptimizationConfig } from './GPUOptimizationPanel'
import { type SystemMetrics } from '@/lib/gpu-optimization-engine'
import { Gauge } from 'lucide-react'

interface Props {
  config: GPUOptimizationConfig
  metrics: SystemMetrics
}

export default function GpuSchedulingVisualization({ config, metrics }: Props) {
  // Simulate hourly occupancy pattern
  const hourlyData = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}:00`,
    occupancy: Math.max(30, metrics.kernelOccupancy - Math.sin(i / 6) * 20 + Math.random() * 10),
    theoretical: Math.min(95, metrics.kernelOccupancy + 15),
  }))

  // GPU utilization breakdown
  const utilizationBreakdown = [
    { name: 'Active Compute', value: metrics.kernelOccupancy, color: '#10b981' },
    { name: 'Memory Stalls', value: Math.max(0, metrics.kernelOccupancy > 80 ? 10 : 20), color: '#f59e0b' },
    { name: 'Idle', value: 100 - metrics.kernelOccupancy - Math.max(0, metrics.kernelOccupancy > 80 ? 10 : 20), color: '#6b7280' },
  ]

  const resourceUtil = [
    { name: 'Compute', value: metrics.computeEfficiency, color: '#8b5cf6' },
    { name: 'Memory BW', value: metrics.memoryBandwidthUtilized, color: '#ec4899' },
    { name: 'Cache Hits', value: metrics.kvCacheEfficiency, color: '#06b6d4' },
  ]

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Gauge className="text-purple-400" size={24} />
        <div>
          <h3 className="text-lg font-bold text-white">GPU Scheduling & Occupancy</h3>
          <p className="text-sm text-gray-400">Kernel utilization and compute efficiency</p>
        </div>
      </div>

      {/* Hourly Occupancy Chart */}
      <div>
        <p className="text-sm font-semibold text-gray-300 mb-3">Kernel Occupancy Over 24H</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={hourlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="hour" stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #4b5563',
                borderRadius: '8px',
              }}
              formatter={(value: number) => `${Math.round(value)}%`}
            />
            <Bar dataKey="occupancy" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="theoretical" fill="#6b7280" radius={[4, 4, 0, 0]} opacity={0.3} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-2 gap-6">
        {/* Utilization Breakdown */}
        <div>
          <p className="text-sm font-semibold text-gray-300 mb-3">Current GPU State</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={utilizationBreakdown} innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value">
                {utilizationBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: '1px solid #4b5563',
                  borderRadius: '8px',
                }}
                formatter={(value: number) => `${Math.round(value)}%`}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 text-xs mt-3">
            {utilizationBreakdown.map((item, i) => (
              <div key={i} className="flex justify-between">
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="text-gray-300">{Math.round(item.value)}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Resource Utilization */}
        <div>
          <p className="text-sm font-semibold text-gray-300 mb-3">Resource Utilization</p>
          <div className="space-y-3">
            {resourceUtil.map((resource, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">{resource.name}</span>
                  <span className="font-bold" style={{ color: resource.color }}>
                    {Math.round(resource.value)}%
                  </span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      backgroundColor: resource.color,
                      width: `${resource.value}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Key Metrics */}
          <div className="mt-4 p-3 bg-black/30 rounded border border-gray-700 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-400">Batches/sec</span>
              <span className="text-green-400 font-bold">
                {Math.max(1, Math.round(config.targetThroughput / config.batchSize))}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Overhead %</span>
              <span className={`font-bold ${metrics.batchingOverhead > 30 ? 'text-red-400' : 'text-green-400'}`}>
                {Math.round(metrics.batchingOverhead)}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Peak throughput</span>
              <span className="text-blue-400 font-bold">
                {Math.round(metrics.estimatedTokensPerGPUSec * config.totalGPUs).toLocaleString()} tok/s
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Configuration Impact */}
      <div className="bg-gray-800/50 p-3 rounded border border-gray-700 text-xs text-gray-300 space-y-1">
        <p>
          <span className="text-gray-400">Batch Size:</span> {config.batchSize} (larger → better occupancy, higher latency)
        </p>
        <p>
          <span className="text-gray-400">Batch Timeout:</span> {config.batchTimeout}ms (affects queue fill rate and latency)
        </p>
        <p>
          <span className="text-gray-400">Pipeline Stages:</span> {config.pipelineStages}x (enables overlap of prefill/generate)
        </p>
      </div>
    </div>
  )
}
