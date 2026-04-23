'use client'

import { useState, useEffect } from 'react'
import GPUOptimizationPanel, { type GPUOptimizationConfig } from '@/components/GPUOptimizationPanel'
import { optimizeGPUFor, type SystemMetrics } from '@/lib/gpu-optimization-engine'
import GpuSchedulingVisualization from '@/components/GpuSchedulingVisualization'
import KVCacheReuse from '@/components/KVCacheReuse'
import BatchFormation from '@/components/BatchFormation'
import PerformanceTimeline from '@/components/PerformanceTimeline'
import MemoryBandwidthChart from '@/components/MemoryBandwidthChart'
import RequestRoutingVisualization from '@/components/RequestRoutingVisualization'

export default function Dashboard() {
  const [config, setConfig] = useState<GPUOptimizationConfig>({
    targetThroughput: 10000,
    budgetPerMonth: 50000,
    targetLatencySLA: 100,
    totalGPUs: 8,
    batchSize: 64,
    batchTimeout: 40,
    prefillBudget: 50,
    kvCacheStrategy: 'balanced',
    memoryUtilizationTarget: 80,
    specDecode: false,
    pipelineStages: 2,
  })

  const [metrics, setMetrics] = useState<SystemMetrics | null>(null)
  const [isOptimizing, setIsOptimizing] = useState(false)

  // Optimize whenever config changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOptimizing(true)
      // Simulate optimization delay for visual feedback
      const newMetrics = optimizeGPUFor(config)
      setMetrics(newMetrics)
      setIsOptimizing(false)
    }, 100)

    return () => clearTimeout(timer)
  }, [config])

  return (
    <div className="w-full min-h-screen bg-black text-white p-6 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">GPU Inference Optimizer</h1>
        <p className="text-gray-400">
          Real-time system-level optimization to maximize tokens/GPU/second and minimize inference cost
        </p>
      </div>

      {/* Main Control Panel */}
      <GPUOptimizationPanel config={config} onConfigChange={setConfig} systemMetrics={metrics} />

      {/* System Health Dashboard */}
      {metrics && (
        <div className="space-y-6">
          {/* Alerts & Recommendations */}
          {(metrics.warnings.length > 0 || metrics.recommendations.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {metrics.warnings.length > 0 && (
                <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4">
                  <h3 className="text-red-400 font-bold mb-2">⚠️ Warnings</h3>
                  <ul className="space-y-1 text-sm text-red-300/80">
                    {metrics.warnings.map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}
              {metrics.recommendations.length > 0 && (
                <div className="bg-blue-900/20 border border-blue-500/50 rounded-lg p-4">
                  <h3 className="text-blue-400 font-bold mb-2">💡 Recommendations</h3>
                  <ul className="space-y-1 text-sm text-blue-300/80">
                    {metrics.recommendations.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Visualization Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GpuSchedulingVisualization config={config} metrics={metrics} />
            <KVCacheReuse config={config} metrics={metrics} />
            <BatchFormation config={config} metrics={metrics} />
            <MemoryBandwidthChart config={config} metrics={metrics} />
            <PerformanceTimeline config={config} metrics={metrics} />
            <RequestRoutingVisualization config={config} metrics={metrics} />
          </div>

          {/* Detailed Metrics Table */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-cyan-400">Detailed Metrics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-gray-400">Tokens/GPU/second</p>
                <p className="text-2xl font-bold text-green-400">{metrics.estimatedTokensPerGPUSec.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-gray-400">Kernel Occupancy</p>
                <p className="text-2xl font-bold text-green-400">{metrics.kernelOccupancy}%</p>
              </div>
              <div>
                <p className="text-gray-400">Memory BW Utilized</p>
                <p className="text-2xl font-bold text-green-400">{metrics.memoryBandwidthUtilized}%</p>
              </div>
              <div>
                <p className="text-gray-400">Compute Efficiency</p>
                <p className="text-2xl font-bold text-green-400">{metrics.computeEfficiency}%</p>
              </div>
              <div>
                <p className="text-gray-400">KV-Cache Hit Rate</p>
                <p className="text-2xl font-bold text-blue-400">{metrics.kvCacheEfficiency.toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-gray-400">Total Latency (p99)</p>
                <p className="text-2xl font-bold text-yellow-400">
                  {(metrics.prefillLatency + metrics.generateLatency).toFixed(0)}ms
                </p>
              </div>
              <div>
                <p className="text-gray-400">Monthly Cost</p>
                <p className="text-2xl font-bold text-pink-400">${metrics.estimatedCostPerMonth.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-gray-400">Cost Per Million Tokens</p>
                <p className="text-2xl font-bold text-pink-400">
                  ${(metrics.estimatedCostPerMonth / (metrics.estimatedTokensPerGPUSec * 30 * 86400 / 1e6)).toFixed(3)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {isOptimizing && (
        <div className="text-center py-8">
          <p className="text-gray-400">Optimizing system configuration...</p>
        </div>
      )}
    </div>
  )
}
