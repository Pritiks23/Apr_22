'use client'

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { OptimizedMetrics } from '@/lib/optimization-engine'

interface Props {
  optimizedMetrics?: OptimizedMetrics
}

export default function GPUSchedulingChart({ optimizedMetrics }: Props) {
  const baseUtil = optimizedMetrics?.gpuUtilization ?? 94.3
  const data = [
    { time: '00:00', allocated: 65, utilized: 45, efficient: 35 },
    { time: '04:00', allocated: 72, utilized: 58, efficient: 48 },
    { time: '08:00', allocated: 85, utilized: 72, efficient: 61 },
    { time: '12:00', allocated: Math.min(100, baseUtil * 1.1), utilized: baseUtil * 0.95, efficient: baseUtil * 0.85 },
    { time: '16:00', allocated: 88, utilized: 78, efficient: 69 },
    { time: '20:00', allocated: 78, utilized: 65, efficient: 52 },
    { time: '24:00', allocated: 68, utilized: 50, efficient: 38 },
  ]
  return (
    <div>
      <div className="bg-gradient-to-br from-corp-darkgray to-corp-charcoal rounded-xl p-6 border border-corp-medgray hover:border-corp-lightgray transition-all">
        <h3 className="text-lg font-bold text-corp-white mb-2">GPU Scheduling Efficiency</h3>
        <p className="text-sm text-corp-lightgray mb-6">Monitors GPU resource allocation patterns throughout the day. Tracks allocated resources versus actual utilization and truly efficient workloads to identify optimization opportunities.</p>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorAllocated" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6C5CE7" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#6C5CE7" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorUtilized" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorEfficient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00FF41" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#00FF41" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2D2D2D" opacity={0.5} />
            <XAxis dataKey="time" stroke="#F5F5F5" style={{ fontSize: '12px' }} />
            <YAxis stroke="#F5F5F5" style={{ fontSize: '12px' }} label={{ value: '%', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0F0F0F',
                border: '1px solid #404040',
                borderRadius: '8px',
                color: '#F5F5F5'
              }}
              label={{ fill: '#F5F5F5' }}
            />
            <Area type="monotone" dataKey="efficient" stroke="#00FF41" strokeWidth={2} fillOpacity={1} fill="url(#colorEfficient)" />
            <Area type="monotone" dataKey="utilized" stroke="#00D4FF" strokeWidth={2} fillOpacity={1} fill="url(#colorUtilized)" />
            <Area type="monotone" dataKey="allocated" stroke="#6C5CE7" strokeWidth={1} fillOpacity={1} fill="url(#colorAllocated)" />
          </AreaChart>
        </ResponsiveContainer>
        <div className="mt-6 flex gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#6C5CE7'}}></div>
            <span className="text-corp-lightgray">Allocated</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#00D4FF'}}></div>
            <span className="text-corp-lightgray">Utilized</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#00FF41'}}></div>
            <span className="text-corp-lightgray">Efficient</span>
          </div>
        </div>
      </div>
      <p className="text-xs text-corp-lightgray mt-3 leading-relaxed">Identifies scheduling opportunities and eliminates bottlenecks to maximize throughput while minimizing idle GPU time.</p>
    </div>
  )
}
