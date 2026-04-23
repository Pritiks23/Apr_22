'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import { type GPUOptimizationConfig } from './GPUOptimizationPanel'
import { type SystemMetrics } from '@/lib/gpu-optimization-engine'
import { Zap } from 'lucide-react'

interface Props {
  config: GPUOptimizationConfig
  metrics: SystemMetrics
}

const COLORS = ['#06b6d4', '#6b7280']

export default function KvCacheReuse({ config, metrics }: Props) {
  const hitRate = metrics.kvCacheEfficiency
  const missRate = 100 - hitRate

  const cacheData = [
    { name: 'Cache Hit', value: hitRate },
    { name: 'Cache Miss', value: missRate },
  ]

  // Show cache efficiency at different batch sizes
  const batchEfficiency = [
    { batch: '8', hitRate: hitRate * 0.7 },
    { batch: '16', hitRate: hitRate * 0.8 },
    { batch: '32', hitRate: hitRate * 0.9 },
    { batch: '64', hitRate: hitRate },
    { batch: '128', hitRate: Math.min(85, hitRate * 1.05) },
    { batch: '256', hitRate: Math.min(85, hitRate * 1.08) },
  ]

  // Bandwidth savings calculation
  const totalBandwidthWithout = 3.35e12 / 1e9 // TB/s to GB/s
  const bandwidthSaved = (totalBandwidthWithout * (hitRate / 100)) / 1000 // converted to reasonable scale

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Zap className="text-cyan-400" size={24} />
        <div>
          <h3 className="text-lg font-bold text-white">KV-Cache Efficiency</h3>
          <p className="text-sm text-gray-400">Prefix reuse and cache locality optimization</p>
        </div>
      </div>

      {/* Pie chart */}
      <div>
        <p className="text-sm font-semibold text-gray-300 mb-3">Cache Hit vs Miss</p>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={cacheData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {cacheData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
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
      </div>

      {/* Impact metrics */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
          <p className="text-xs text-gray-400 mb-2">Cache Hit Rate</p>
          <p className="text-2xl font-bold text-cyan-400">{Math.round(hitRate)}%</p>
          <p className="text-xs text-gray-500 mt-1">Shared prefixes across requests</p>
        </div>
        <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
          <p className="text-xs text-gray-400 mb-2">Bandwidth Saved</p>
          <p className="text-2xl font-bold text-green-400">~{Math.round(bandwidthSaved * 10)}%</p>
          <p className="text-xs text-gray-500 mt-1">Less VRAM traffic needed</p>
        </div>
      </div>

      {/* Batch size efficiency */}
      <div>
        <p className="text-sm font-semibold text-gray-300 mb-3">Hit Rate by Batch Size</p>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={batchEfficiency}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="batch" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #4b5563',
                borderRadius: '8px',
              }}
              formatter={(value: number) => `${Math.round(value)}%`}
            />
            <Bar dataKey="hitRate" fill="#06b6d4" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Configuration impact */}
      <div className="bg-gray-800/50 p-3 rounded border border-gray-700 text-xs space-y-2 text-gray-300">
        <div className="flex justify-between">
          <span>Strategy:</span>
          <span className="text-gray-100">{config.kvCacheStrategy}</span>
        </div>
        <div className="flex justify-between">
          <span>Batch Timeout:</span>
          <span className="text-gray-100">{config.batchTimeout}ms (affects prefix accumulation)</span>
        </div>
        <div className="flex justify-between">
          <span>Memory Target:</span>
          <span className="text-gray-100">{config.memoryUtilizationTarget}% (limits cache size)</span>
        </div>
      </div>
    </div>
  )
}
