'use client'

import { Gauge, Zap, Database, Layers } from 'lucide-react'
import { useState } from 'react'

export interface GPUOptimizationConfig {
  // Constraints
  targetThroughput: number // tokens/sec
  budgetPerMonth: number // dollars
  targetLatencySLA: number // milliseconds
  totalGPUs: number // H100/A100 count
  
  // GPU-level knobs
  batchSize: number // 8-256 requests per compute batch
  batchTimeout: number // 1-100ms (how long to wait for batch to fill)
  prefillBudget: number // 0-100% of GPU compute for prefill vs generate
  
  // Memory/Cache strategy
  kvCacheStrategy: 'aggressive' | 'balanced' | 'conservative' // prefix sharing aggressiveness
  memoryUtilizationTarget: number // 60-95% (target GPU memory usage)
  
  // Pipeline parallelism
  specDecode: boolean // Use draft model for speculative decoding
  pipelineStages: number // 1-4 (prefill/generate pipeline depth)
}

interface ControlPanelProps {
  config: GPUOptimizationConfig
  onConfigChange: (config: GPUOptimizationConfig) => void
  systemMetrics: {
    estimatedTokensPerGPUSec: number
    kernelOccupancy: number // percentage
    memoryBandwidthUtilized: number // percentage
    computeEfficiency: number // percentage (actual/peak)
    estimatedCostPerMonth: number // $/month
  } | null
}

export default function GPUOptimizationPanel({ config, onConfigChange, systemMetrics }: ControlPanelProps) {
  const [expanded, setExpanded] = useState(false)

  const handleChange = (key: keyof GPUOptimizationConfig, value: any) => {
    onConfigChange({ ...config, [key]: value })
  }

  return (
    <div className="w-full bg-gradient-to-r from-gray-900 to-black border-2 border-cyan-500/30 rounded-lg p-6 mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-500/20 rounded-lg">
            <Gauge className="text-cyan-400" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">GPU Optimization Engine</h2>
            <p className="text-gray-400 text-sm">Maximize tokens/GPU/sec · Optimize kernel occupancy · Balance memory bandwidth</p>
          </div>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-cyan-400 hover:text-green-400 transition-colors px-4 py-2 border border-cyan-400/30 rounded hover:border-green-400/30"
        >
          {expanded ? '▼' : '▶'} Details
        </button>
      </div>

      {/* System Health Metrics */}
      {systemMetrics && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6 p-4 bg-black/50 border border-green-500/30 rounded-lg">
          <div>
            <p className="text-gray-400 text-xs">Tokens/GPU/s</p>
            <p className="text-green-400 font-bold text-lg">{Math.round(systemMetrics.estimatedTokensPerGPUSec).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-gray-400 text-xs">Kernel Occupancy</p>
            <p className={`font-bold text-lg ${systemMetrics.kernelOccupancy > 85 ? 'text-green-400' : systemMetrics.kernelOccupancy > 70 ? 'text-yellow-400' : 'text-red-400'}`}>
              {Math.round(systemMetrics.kernelOccupancy)}%
            </p>
          </div>
          <div>
            <p className="text-gray-400 text-xs">Memory BW Used</p>
            <p className={`font-bold text-lg ${systemMetrics.memoryBandwidthUtilized > 80 ? 'text-green-400' : 'text-yellow-400'}`}>
              {Math.round(systemMetrics.memoryBandwidthUtilized)}%
            </p>
          </div>
          <div>
            <p className="text-gray-400 text-xs">Compute Efficiency</p>
            <p className={`font-bold text-lg ${systemMetrics.computeEfficiency > 80 ? 'text-green-400' : 'text-orange-400'}`}>
              {Math.round(systemMetrics.computeEfficiency)}%
            </p>
          </div>
          <div>
            <p className="text-gray-400 text-xs">Est. Cost</p>
            <p className="text-cyan-400 font-bold text-lg">${Math.round(systemMetrics.estimatedCostPerMonth).toLocaleString()}</p>
          </div>
        </div>
      )}

      {/* Primary Controls */}
      <div className="space-y-6">
        {/* Constraint Section */}
        <div>
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Zap size={18} className="text-green-400" />
            System Constraints
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Throughput */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-gray-300 text-sm font-medium">Target Throughput</label>
                <span className="text-cyan-400 font-bold">{config.targetThroughput.toLocaleString()} req/s</span>
              </div>
              <input
                type="range"
                min="100"
                max="100000"
                step="100"
                value={config.targetThroughput}
                onChange={(e) => handleChange('targetThroughput', parseInt(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none bg-gray-700"
              />
              <p className="text-xs text-gray-500 mt-1">Concurrent requests/second</p>
            </div>

            {/* Budget */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-gray-300 text-sm font-medium">Monthly Budget</label>
                <span className="text-cyan-400 font-bold">${config.budgetPerMonth.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="1000"
                max="500000"
                step="5000"
                value={config.budgetPerMonth}
                onChange={(e) => handleChange('budgetPerMonth', parseInt(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none bg-gray-700"
              />
              <p className="text-xs text-gray-500 mt-1">Infrastructure cost limit</p>
            </div>

            {/* Latency SLA */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-gray-300 text-sm font-medium">Latency SLA</label>
                <span className="text-cyan-400 font-bold">{config.targetLatencySLA}ms</span>
              </div>
              <input
                type="range"
                min="20"
                max="500"
                step="10"
                value={config.targetLatencySLA}
                onChange={(e) => handleChange('targetLatencySLA', parseInt(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none bg-gray-700"
              />
              <p className="text-xs text-gray-500 mt-1">First-token latency target</p>
            </div>
          </div>
        </div>

        {/* GPU Knobs */}
        <div>
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Layers size={18} className="text-purple-400" />
            GPU Optimization Knobs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Batch Size */}
            <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
              <div className="flex justify-between mb-2">
                <label className="text-gray-300 text-sm font-medium">Batch Size</label>
                <span className="text-green-400 font-bold">{config.batchSize}</span>
              </div>
              <input
                type="range"
                min="8"
                max="256"
                step="8"
                value={config.batchSize}
                onChange={(e) => handleChange('batchSize', parseInt(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none bg-gray-600"
              />
              <p className="text-xs text-gray-400 mt-2">⬆️ Larger = better GPU utilization, higher latency</p>
            </div>

            {/* Batch Timeout */}
            <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
              <div className="flex justify-between mb-2">
                <label className="text-gray-300 text-sm font-medium">Batch Timeout</label>
                <span className="text-green-400 font-bold">{config.batchTimeout}ms</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                step="1"
                value={config.batchTimeout}
                onChange={(e) => handleChange('batchTimeout', parseInt(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none bg-gray-600"
              />
              <p className="text-xs text-gray-400 mt-2">⬆️ Longer = more batching, higher latency</p>
            </div>

            {/* Prefill Budget */}
            <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
              <div className="flex justify-between mb-2">
                <label className="text-gray-300 text-sm font-medium">Prefill Budget</label>
                <span className="text-green-400 font-bold">{config.prefillBudget}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={config.prefillBudget}
                onChange={(e) => handleChange('prefillBudget', parseInt(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none bg-gray-600"
              />
              <p className="text-xs text-gray-400 mt-2">Compute % for encoding vs decoding</p>
            </div>

            {/* Memory Util Target */}
            <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
              <div className="flex justify-between mb-2">
                <label className="text-gray-300 text-sm font-medium">Mem Util Target</label>
                <span className="text-green-400 font-bold">{config.memoryUtilizationTarget}%</span>
              </div>
              <input
                type="range"
                min="60"
                max="95"
                step="5"
                value={config.memoryUtilizationTarget}
                onChange={(e) => handleChange('memoryUtilizationTarget', parseInt(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none bg-gray-600"
              />
              <p className="text-xs text-gray-400 mt-2">GPU VRAM utilization target</p>
            </div>
          </div>
        </div>

        {/* Strategy Toggles */}
        <div>
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Database size={18} className="text-blue-400" />
            Memory & Pipeline Strategy
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* KV Cache Strategy */}
            <div>
              <label className="text-gray-300 text-sm font-medium block mb-2">KV-Cache Strategy</label>
              <div className="space-y-2">
                {(['aggressive', 'balanced', 'conservative'] as const).map((strat) => (
                  <button
                    key={strat}
                    onClick={() => handleChange('kvCacheStrategy', strat)}
                    className={`w-full p-2 rounded text-sm transition-all ${
                      config.kvCacheStrategy === strat
                        ? 'bg-green-500/30 border border-green-400 text-green-300'
                        : 'bg-gray-800 border border-gray-700 text-gray-400 hover:border-gray-600'
                    }`}
                  >
                    {strat.charAt(0).toUpperCase() + strat.slice(1)}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {config.kvCacheStrategy === 'aggressive' && '↑ Max prefix sharing, higher latency'}
                {config.kvCacheStrategy === 'balanced' && '⚙️ Balanced cache hits vs latency'}
                {config.kvCacheStrategy === 'conservative' && '↓ Lower latency, fewer cache hits'}
              </p>
            </div>

            {/* Spec Decode */}
            <div>
              <label className="text-gray-300 text-sm font-medium block mb-2">Speculative Decoding</label>
              <button
                onClick={() => handleChange('specDecode', !config.specDecode)}
                className={`w-full p-3 rounded text-sm transition-all ${
                  config.specDecode
                    ? 'bg-green-500/30 border border-green-400 text-green-300'
                    : 'bg-gray-800 border border-gray-700 text-gray-400'
                }`}
              >
                {config.specDecode ? '✓ Enabled' : '✗ Disabled'}
              </button>
              <p className="text-xs text-gray-500 mt-2">Use draft model for token prediction</p>
            </div>

            {/* Pipeline Depth */}
            <div>
              <label className="text-gray-300 text-sm font-medium block mb-2">Pipeline Stages</label>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((stage) => (
                  <button
                    key={stage}
                    onClick={() => handleChange('pipelineStages', stage)}
                    className={`p-2 rounded text-sm transition-all ${
                      config.pipelineStages === stage
                        ? 'bg-green-500/30 border border-green-400 text-green-300'
                        : 'bg-gray-800 border border-gray-700 text-gray-400 hover:border-gray-600'
                    }`}
                  >
                    {stage}x
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2">Prefill/Generate parallelism depth</p>
            </div>
          </div>
        </div>

        {/* Total GPUs */}
        <div>
          <label className="text-gray-300 text-sm font-medium block mb-2">Total GPU Count</label>
          <div className="grid grid-cols-6 gap-2">
            {[1, 2, 4, 8, 16, 32].map((gpus) => (
              <button
                key={gpus}
                onClick={() => handleChange('totalGPUs', gpus)}
                className={`p-3 rounded text-sm font-semibold transition-all ${
                  config.totalGPUs === gpus
                    ? 'bg-cyan-500/30 border border-cyan-400 text-cyan-300'
                    : 'bg-gray-800 border border-gray-700 text-gray-400 hover:border-gray-600'
                }`}
              >
                {gpus}x H100
              </button>
            ))}
          </div>
        </div>
      </div>

      {expanded && (
        <div className="mt-6 pt-6 border-t border-gray-700 space-y-4">
          <div className="bg-gray-800/50 p-4 rounded text-xs text-gray-400 space-y-2">
            <p><strong>Kernel Occupancy:</strong> % of GPU computing in parallel. Target: &gt;85%</p>
            <p><strong>Memory Bandwidth:</strong> How much GPU memory bandwidth is utilized. Bottleneck for most LLMs.</p>
            <p><strong>Compute Efficiency:</strong> Actual FLOPs / Peak FLOPs. KV-cache optimization reduces redundant compute.</p>
            <p><strong>Prefill Budget:</strong> Split GPU time between input encoding (prefill) and output generation (decode).</p>
            <p><strong>Tokens/GPU/s:</strong> Core metric = (tokens generated / # GPUs) / seconds. This is your ROI.</p>
          </div>
        </div>
      )}
    </div>
  )
}
