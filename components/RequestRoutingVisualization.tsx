'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts'
import { type GPUOptimizationConfig } from './GPUOptimizationPanel'
import { type SystemMetrics } from '@/lib/gpu-optimization-engine'
import { Network } from 'lucide-react'

interface Props {
  config: GPUOptimizationConfig
  metrics: SystemMetrics
}

export default function RequestRoutingVisualization({ config, metrics }: Props) {
  // Simulate GPU cluster distribution
  const clusterCount = Math.ceil(config.totalGPUs / 8)
  const clusters = Array.from({ length: Math.min(clusterCount, 4) }, (_, i) => {
    const clusterGPUs = Math.min(8, config.totalGPUs - i * 8)
    const throughputShare = (clusterGPUs / config.totalGPUs) * config.targetThroughput
    return {
      name: `Cluster ${String.fromCharCode(65 + i)}`,
      gpus: clusterGPUs,
      throughput: Math.round(throughputShare),
      queue: Math.round(Math.random() * config.batchSize),
      utilization: Math.round(40 + Math.random() * 50),
      color: ['#10b981', '#06b6d4', '#8b5cf6', '#f59e0b'][i],
    }
  })

  const totalThroughput = clusters.reduce((sum, c) => sum + c.throughput, 0)
  const avgUtilization = Math.round(clusters.reduce((sum, c) => sum + c.utilization, 0) / clusters.length)

  // Queue depth distribution
  const queueDist = clusters.map((c) => ({
    name: c.name,
    depth: c.queue,
    capacity: config.batchSize * 3,
    color: c.color,
  }))

  // Request type distribution
  const requestTypes = [
    { name: 'Short (<100 tokens)', value: 35, color: '#10b981' },
    { name: 'Medium (100-500)', value: 40, color: '#06b6d4' },
    { name: 'Long (500-2k)', value: 20, color: '#f59e0b' },
    { name: 'Long+ (>2k)', value: 5, color: '#ef4444' },
  ]

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Network className="text-blue-400" size={24} />
        <div>
          <h3 className="text-lg font-bold text-white">Request Routing & Queue Management</h3>
          <p className="text-sm text-gray-400">Cluster distribution and queue dynamics</p>
        </div>
      </div>

      {/* Cluster distribution */}
      <div>
        <p className="text-sm font-semibold text-gray-300 mb-3">GPU Cluster Distribution</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={clusters}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} yAxisId="left" label={{ value: 'Throughput', angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" stroke="#9ca3af" tick={{ fontSize: 12 }} label={{ value: 'GPUs', angle: 90, position: 'insideRight' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #4b5563',
                borderRadius: '8px',
              }}
            />
            <Bar yAxisId="left" dataKey="throughput" fill="#06b6d4" name="Throughput (req/s)" radius={[4, 4, 0, 0]}>
              {clusters.map((c, i) => (
                <Cell key={i} fill={c.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Queue depth by cluster */}
      <div>
        <p className="text-sm font-semibold text-gray-300 mb-3">Queue Depth by Cluster</p>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={queueDist} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis type="number" stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <YAxis dataKey="name" type="category" stroke="#9ca3af" width={80} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #4b5563',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="depth" fill="#f59e0b" name="Queued Requests" radius={[0, 4, 4, 0]}>
              {queueDist.map((q, i) => (
                <Cell key={i} fill={q.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Request type distribution */}
      <div>
        <p className="text-sm font-semibold text-gray-300 mb-3">Request Type Distribution</p>
        <div className="flex items-center justify-between">
          <ResponsiveContainer width="50%" height={150}>
            <PieChart>
              <Pie data={requestTypes} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={1} dataKey="value">
                {requestTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 text-xs">
            {requestTypes.map((rt, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: rt.color }} />
                <span className="text-gray-300">{rt.name}</span>
                <span className="text-gray-500">{rt.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cluster health */}
      <div className="grid grid-cols-2 gap-4 text-xs">
        <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
          <p className="text-gray-400 font-semibold mb-2">Cluster Health</p>
          <div className="text-gray-300 space-y-1">
            {clusters.slice(0, 2).map((c, i) => (
              <div key={i} className="flex justify-between">
                <span>{c.name}:</span>
                <span className={c.utilization > 80 ? 'text-red-400' : 'text-green-400'}>{c.utilization}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
          <p className="text-gray-400 font-semibold mb-2">Summary</p>
          <div className="text-gray-300 space-y-1">
            <p>Total Throughput: {totalThroughput.toLocaleString()} req/s</p>
            <p>Avg Utilization: {avgUtilization}%</p>
            <p>Clusters: {clusters.length}</p>
            <p>GPUs per cluster: ~8</p>
          </div>
        </div>
      </div>
    </div>
  )
}
