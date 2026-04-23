'use client'

import { OptimizedMetrics } from '@/lib/optimization-engine'

interface Model {
  name: string
  usage: number
  latency: number
  tokenCost: number
  selected: boolean
}

interface Props {
  optimizedMetrics?: OptimizedMetrics
}

export default function ModelSelection({ optimizedMetrics }: Props) {
  const selectedModel = optimizedMetrics?.selectedModels[0] || 'GPT-4-Turbo'
  const models: Model[] = [
    { name: 'GPT-4-Turbo', usage: selectedModel === 'GPT-4-Turbo' ? 100 : 0, latency: 120, tokenCost: 0.03, selected: selectedModel === 'GPT-4-Turbo' },
    { name: 'Claude-3-Opus', usage: selectedModel === 'Claude-3-Opus' ? 100 : 0, latency: 95, tokenCost: 0.0315, selected: selectedModel === 'Claude-3-Opus' },
    { name: 'Llama-2-70B', usage: selectedModel === 'Llama-2-70B' ? 100 : 0, latency: 150, tokenCost: 0.015, selected: selectedModel === 'Llama-2-70B' },
    { name: 'Mistral-7B', usage: selectedModel === 'Mistral-7B' ? 100 : 0, latency: 45, tokenCost: 0.005, selected: selectedModel === 'Mistral-7B' },
  ]

  return (
    <div>
      <div className="bg-gradient-to-br from-corp-darkgray to-corp-charcoal rounded-xl p-6 border border-corp-medgray hover:border-corp-lightgray transition-all">
        <h3 className="text-lg font-bold text-corp-white mb-2">Model Selection Metrics</h3>
        <p className="text-sm text-corp-lightgray mb-6">Automatically selects optimal models based on marginal token cost versus latency tradeoffs. Each model chosen dynamically based on request characteristics.</p>
        <div className="space-y-3">
          {models.map((model, idx) => (
            <div key={idx} className="bg-corp-medgray/50 rounded-lg p-3 hover:bg-corp-medgray transition-all">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {model.selected && (
                    <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></div>
                  )}
                  <span className={`font-semibold text-sm ${
                    model.selected ? 'text-neon-green' : 'text-corp-white'
                  }`}>{model.name}</span>
                </div>
                <span className={`text-sm font-bold ${
                  model.selected ? 'text-neon-green' : 'text-corp-lightgray'
                }`}>{model.usage}%</span>
              </div>
              <div className="w-full bg-corp-darkgray rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-corp-cyan to-neon-green h-full transition-all"
                  style={{ width: `${model.usage}%` }}
                ></div>
              </div>
              <div className="flex gap-4 mt-2 text-xs text-corp-lightgray">
                <span>Latency: {model.latency}ms</span>
                <span>Cost: ${model.tokenCost.toFixed(4)}/token</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="text-xs text-corp-lightgray mt-3 leading-relaxed">Ensures optimal performance-to-cost ratio by intelligently routing requests to models that best match their computational requirements.</p>
    </div>
  )
}
