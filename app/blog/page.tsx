'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function Blog() {
  const posts = [
    {
      title: 'Achieving 40% Latency Reduction with KV-Cache Optimization',
      date: 'December 2024',
      excerpt: 'Learn how our hardware-aware scheduling reduced first-token latency across production deployments.',
      category: 'Technical',
    },
    {
      title: 'ROI Analysis: Reducing Inference Costs by 60%',
      date: 'November 2024',
      excerpt: 'A detailed breakdown of cost savings for enterprise inference workloads.',
      category: 'Case Study',
    },
    {
      title: 'MLPerf v4.0 Benchmarks: What Changed for LLM Inference',
      date: 'October 2024',
      excerpt: 'Analysis of the latest MLPerf results and implications for inference optimization.',
      category: 'Industry',
    },
  ]

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link href="/" className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-colors">
          <ArrowLeft size={20} />
          Back to Dashboard
        </Link>

        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">Blog</h1>
            <p className="text-gray-400 text-lg">
              Insights on inference optimization, GPU trends, and AI infrastructure.
            </p>
          </div>

          <div className="space-y-6">
            {posts.map((post) => (
              <article key={post.title} className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-cyan-500/30 transition-colors cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="inline-block bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded text-xs font-semibold mb-2">
                      {post.category}
                    </span>
                  </div>
                  <span className="text-gray-500 text-sm">{post.date}</span>
                </div>
                <h2 className="text-xl font-bold mb-2 hover:text-green-400 transition-colors">{post.title}</h2>
                <p className="text-gray-400">{post.excerpt}</p>
                <a href="#" className="mt-4 inline-block text-cyan-400 hover:text-green-400 transition-colors">
                  Read More →
                </a>
              </article>
            ))}
          </div>

          <div className="bg-gradient-to-r from-cyan-500/10 to-green-500/10 border border-green-500/30 rounded-lg p-8 text-center">
            <h3 className="text-xl font-bold mb-2">Subscribe for Updates</h3>
            <p className="text-gray-300 mb-4">
              Get the latest insights on inference optimization and AI infrastructure delivered to your inbox.
            </p>
            <form className="flex gap-2 max-w-sm mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2 bg-gray-900 border border-gray-800 rounded text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-cyan-500 to-green-500 text-black px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
