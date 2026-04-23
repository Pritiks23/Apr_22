'use client'

import { BarChart3, Zap, Activity } from 'lucide-react'

interface HeaderProps {
  isPaused: boolean
  setIsPaused: (paused: boolean) => void
}

export default function Header({ isPaused, setIsPaused }: HeaderProps) {
  return (
    <header className="bg-corp-black border-b border-corp-medgray sticky top-0 z-50 shadow-xl">
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-corp-darkgray border border-corp-lightgray hover:border-neon-green rounded-lg transition-all">
              <Zap className="w-6 h-6 text-corp-cyan" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-corp-white">KV Cognition</h1>
              <p className="text-sm text-corp-lightgray">Real-Time Inference Cost Engine</p>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-neon-green">Live</span>
            </div>

            <button
              onClick={() => setIsPaused(!isPaused)}
              className={`px-5 py-2 rounded-lg font-medium transition-all border ${
                isPaused
                  ? 'border-neon-green bg-neon-green/10 text-neon-green hover:bg-neon-green/20'
                  : 'border-corp-lightgray bg-corp-darkgray text-corp-white hover:border-corp-cyan hover:text-corp-cyan'
              }`}
            >
              {isPaused ? '▶ Resume' : '⏸ Pause'}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
