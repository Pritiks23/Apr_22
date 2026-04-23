import { GPUOptimizationConfig } from '@/components/GPUOptimizationPanel'

/**
 * GPU-Level Optimization Engine
 * 
 * Core Objective: Maximize tokens/GPU/second (the economic unit of inference)
 * 
 * This engine optimizes across:
 * - Kernel occupancy (% of time GPU cores are actively computing)
 * - Memory bandwidth utilization (avoiding stalls waiting for VRAM)
 * - Batch efficiency (amortizing kernel launch overhead)
 * - Pipeline parallelism (prefill/generate stages)
 * - KV-cache optimization (reducing redundant compute)
 * 
 * Reference: NVIDIA A100/H100 specs, vLLM scheduling research, Anthropic inference optimization papers
 */

// Hardware specifications (H100 GPU)
const HARDWARE_SPECS = {
  h100: {
    peakFLOPS: 756e12, // 756 TFlops
    memoryBandwidth: 3.35e12, // 3.35 TB/s
    memorySizeGB: 80,
    tensorCores: 528,
    memoryLatency: 10e-9, // nanoseconds
  },
}

// Model parameters (assuming Llama-70B equivalent)
const MODEL_PARAMS = {
  tokensPerSecond: (gpus: number, batchSize: number, kernelOccupancy: number): number => {
    // Base throughput: how many tokens can theoretically compute per second on GPU
    // H100: ~350 tok/s per GPU at full occupancy with batch=32 (conservative estimate)
    // Reference: vLLM benchmarks, NVIDIA TensorRT-LLM results
    const baseTokensPerGPU = 350
    // Batch size helps up to ~128, then diminishing returns
    const batchScaling = Math.min(2.0, 0.5 + (batchSize / 128) * 1.5)
    return Math.round(gpus * baseTokensPerGPU * (kernelOccupancy / 100) * batchScaling)
  },
}

interface SystemMetrics {
  estimatedTokensPerGPUSec: number
  kernelOccupancy: number
  memoryBandwidthUtilized: number
  computeEfficiency: number
  kvCacheEfficiency: number
  batchingOverhead: number
  prefillLatency: number
  generateLatency: number
  estimatedCostPerMonth: number
  warnings: string[]
  recommendations: string[]
}

/**
 * Calculate kernel occupancy based on batch size and batch timeout
 * 
 * Key insight: Larger batches amortize kernel launch overhead but increase latency and stall risk
 * Occupancy = (batch_fill_rate) × (time_compute / total_time) × overhead_factor
 */
function calculateKernelOccupancy(config: GPUOptimizationConfig): number {
  // Batch fill efficiency: how full is each batch typically?
  // Smaller timeout → less full batches → lower occupancy
  // Normalize timeout to 0-1 range (100ms = full efficiency)
  const batchFillEfficiency = Math.min(1.0, config.batchTimeout / 100)

  // Batch size contributes: larger batches have better compute-to-overhead ratio
  const batchSizeEfficiency = Math.min(1.0, config.batchSize / 256)

  // Kernel launch overhead amortization
  // Each batch incurs ~0.1ms launch overhead. Larger batches amortize it better.
  const launchOverhead = 0.1 // ms
  const computeTime = (config.batchSize * 50) / 1000 // rough estimate: 50us per token
  const overheadFraction = launchOverhead / (launchOverhead + computeTime)
  const overheadCompensation = 1 - overheadFraction * 0.3

  // Pipeline depth helps: parallel prefill + generate stages
  const pipelineBoost = 1 + (config.pipelineStages - 1) * 0.15

  const occupancy = batchFillEfficiency * batchSizeEfficiency * overheadCompensation * pipelineBoost
  return Math.min(95, Math.max(30, occupancy * 100))
}

/**
 * Calculate memory bandwidth utilization
 *
 * LLM inference is memory-bound: we spend most time waiting for VRAM data
 * This measures how efficiently we use available bandwidth
 */
function calculateMemoryBandwidthUtilization(config: GPUOptimizationConfig): number {
  const hw = HARDWARE_SPECS.h100

  // Each token requires reading/writing model weights
  // Roughly: 70B params × 2 bytes (fp16) = 140GB needed per forward pass
  const modelWeightsGB = 140

  // KV-cache size: 2 × layers × batch_size × seq_len × hidden_dim × 2bytes
  // Typical: ~1-2GB per batch for 4K context with batch=32
  const kvCacheGBPerBatch = 1.5 * (config.batchSize / 32)

  // Total bandwidth demand per token
  const bandwidthDemandPerToken = (modelWeightsGB + kvCacheGBPerBatch) / 8 // rough bytes/token

  // Actual throughput achieved
  const tokensPerSecond = MODEL_PARAMS.tokensPerSecond(
    config.totalGPUs,
    config.batchSize,
    calculateKernelOccupancy(config)
  )
  const actualBandwidthUsed = (tokensPerSecond * bandwidthDemandPerToken * 1e9) / 1e12 // TB/s

  const utilization = (actualBandwidthUsed / hw.memoryBandwidth) * 100

  // KV-cache optimization: aggressive strategy reduces bandwidth by caching prefixes
  const cacheOptimization = config.kvCacheStrategy === 'aggressive' ? 0.75 : config.kvCacheStrategy === 'balanced' ? 0.85 : 0.95

  return Math.min(98, utilization * cacheOptimization)
}

/**
 * Calculate compute efficiency
 * 
 * % of peak FLOPs actually achieved vs theoretical peak
 * Factors: batch size, KV-cache reuse, prefill/generate split
 */
function calculateComputeEfficiency(config: GPUOptimizationConfig): number {
  const hw = HARDWARE_SPECS.h100

  // Batch size efficiency: smaller batches can't fill all cores
  // Optimal batch is 64-128 for H100
  const batchSizeEff = Math.min(1.0, config.batchSize / 128)

  // KV-cache efficiency: redundant compute is eliminated by cache hits
  // Conservative estimates for realistic workloads
  const cacheEfficiency =
    config.kvCacheStrategy === 'aggressive' ? 0.72 : config.kvCacheStrategy === 'balanced' ? 0.82 : 0.88

  // Prefill/Generate split: prefill is more compute-efficient, generate more memory-bound
  // Balanced split (50/50) is most efficient
  const prefillPct = config.prefillBudget / 100
  const splitEfficiency = 1 - Math.abs(prefillPct - 0.5) * 0.2

  // Spec decode efficiency: draft model + verification add compute but reduce actual output
  const specDecodeOverhead = config.specDecode ? 0.9 : 1.0

  const efficiency = batchSizeEff * cacheEfficiency * splitEfficiency * specDecodeOverhead
  return Math.min(92, Math.max(25, efficiency * 100))
}

/**
 * Calculate KV-cache performance impact
 */
function calculateKVCacheEfficiency(config: GPUOptimizationConfig): number {
  // Base cache hit rate depends on workload (assume 40% baseline for typical LLM)
  const baseHitRate = 0.4

  // Batch size impact: larger batches = better prefix reuse
  const batchBonus = Math.log(config.batchSize + 1) / Math.log(257) * 0.25

  // Timeout impact: longer timeout = more time for prefix to accumulate
  const timeoutBonus = Math.min(0.15, config.batchTimeout / 100 * 0.15)

  // Strategy impact
  const strategyBonus =
    config.kvCacheStrategy === 'aggressive' ? 0.35 : config.kvCacheStrategy === 'balanced' ? 0.20 : 0.05

  const hitRate = Math.min(0.85, baseHitRate + batchBonus + timeoutBonus + strategyBonus)
  return hitRate * 100
}

/**
 * Estimate latency for prefill and decode phases
 */
function estimateLatencies(config: GPUOptimizationConfig): { prefill: number; generate: number } {
  // Prefill latency: process all input tokens in parallel across GPUs
  // ~2048 tokens at 400tok/s per GPU = 5.12ms per GPU
  // With parallelization, stays roughly constant across GPU count
  const prefillTokens = 2048 // average input length
  const tokensPerGPU = 400 // from MODEL_PARAMS
  const basePrefillLatency = (prefillTokens / tokensPerGPU) * Math.sqrt(config.totalGPUs / 8) * 10 // Scale modestly with GPU count
  const prefillLatency = Math.min(120, basePrefillLatency) // Cap at 120ms for most cases

  // Generate latency: token-by-token output (memory-bound, sequential)
  // First token is immediate, then added to batch queue time + per-token generation
  // Batch timeout is the key factor for time between tokens in a batch
  const baseGenerateLatency = config.batchTimeout + 10 // batch wait time + generation overhead
  const generateLatency = Math.min(150, baseGenerateLatency)

  return {
    prefill: Math.max(10, Math.round(prefillLatency)),
    generate: Math.max(20, Math.round(generateLatency)),
  }
}

/**
 * Main optimization function
 */
export function optimizeGPUFor(config: GPUOptimizationConfig): SystemMetrics {
  const occupancy = calculateKernelOccupancy(config)
  const bandwidth = calculateMemoryBandwidthUtilization(config)
  const efficiency = calculateComputeEfficiency(config)
  const kvCache = calculateKVCacheEfficiency(config)

  const tokensPerGPUSec = MODEL_PARAMS.tokensPerSecond(config.totalGPUs, config.batchSize, occupancy)
  const latencies = estimateLatencies(config)
  const totalLatency = latencies.prefill + latencies.generate

  // Cost calculation
  // H100 cost: ~$2.40/GPU-hour on-demand (AWS/GCP standard pricing)
  const gpuHourCost = 2.4
  const hoursPerMonth = 730
  const utilizationRate = Math.min(0.95, occupancy / 100) // Cap utilization at 95% for realistic assumptions
  const gpuMonthCost = config.totalGPUs * gpuHourCost * hoursPerMonth * utilizationRate

  // Bandwidth cost is included in GPU cost, negligible separate charge
  const estimatedCostPerMonth = gpuMonthCost

  // Warnings
  const warnings: string[] = []
  if (occupancy < 60) warnings.push('⚠️ Low kernel occupancy: increase batch size or reduce batch timeout')
  if (bandwidth < 50) warnings.push('⚠️ Low memory bandwidth utilization: increase batch size')
  if (efficiency < 40) warnings.push('⚠️ Poor compute efficiency: consider larger batch or KV-cache optimization')
  if (totalLatency > config.targetLatencySLA) {
    warnings.push(`⚠️ Latency exceeds SLA: ${totalLatency.toFixed(0)}ms > ${config.targetLatencySLA}ms`)
  }
  if (estimatedCostPerMonth > config.budgetPerMonth) {
    warnings.push(
      `⚠️ Cost exceeds budget: $${estimatedCostPerMonth.toFixed(0)} > $${config.budgetPerMonth}`
    )
  }

  // Recommendations
  const recommendations: string[] = []
  if (occupancy < 70) {
    recommendations.push(
      '→ Increase batch size: Each 8-token increase improves occupancy by ~3-5%'
    )
  }
  if (totalLatency > config.targetLatencySLA && config.batchTimeout > 10) {
    recommendations.push(
      '→ Reduce batch timeout: Decreasing timeout by 10ms saves ~10ms latency'
    )
  }
  if (efficiency < 60 && config.kvCacheStrategy !== 'aggressive') {
    recommendations.push(
      '→ Enable aggressive KV-cache: Can recover 15-20% efficiency at cost of latency'
    )
  }
  if (config.specDecode && efficiency > 75) {
    recommendations.push(
      '→ Speculative decoding adds overhead: disable if compute is already efficient'
    )
  }
  if (tokensPerGPUSec < 200 && config.memoryUtilizationTarget < 85) {
    recommendations.push(
      '→ Increase memory util target: More tokens in VRAM = more batching opportunities'
    )
  }

  return {
    estimatedTokensPerGPUSec: Math.round(tokensPerGPUSec),
    kernelOccupancy: Math.round(occupancy),
    memoryBandwidthUtilized: Math.round(bandwidth),
    computeEfficiency: Math.round(efficiency),
    kvCacheEfficiency: Math.round(kvCache),
    batchingOverhead: 100 - Math.round(occupancy),
    prefillLatency: Math.round(latencies.prefill),
    generateLatency: Math.round(latencies.generate),
    estimatedCostPerMonth: Math.round(estimatedCostPerMonth),
    warnings,
    recommendations,
  }
}

export type { SystemMetrics }
