'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link href="/" className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-colors">
          <ArrowLeft size={20} />
          Back to Dashboard
        </Link>

        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">About KV Cognition</h1>
            <p className="text-gray-400 text-lg">
              Bringing production-grade inference optimization to the world.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              At KV Cognition, we believe that the future of AI infrastructure depends on efficiency. 
              With large language models consuming exponential amounts of compute, we're building the 
              tools to make inference not just faster, but smarter and more cost-effective.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Technology</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Our platform leverages cutting-edge research in KV-cache optimization, intelligent batching, 
              and hardware-aware scheduling. We've built deep integrations with vLLM, TensorRT-LLM, and 
              NVIDIA's latest GPU architectures (A100/H100).
            </p>
            <p className="text-gray-300 leading-relaxed">
              Every optimization is backed by MLPerf benchmarks and production telemetry from running 
              real inference workloads at scale.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Team & Backing</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              KV Cognition is founded by researchers and engineers from top AI labs with experience 
              optimizing inference at scale. We're backed by leading venture capital firms focused on 
              AI infrastructure.
            </p>
            <div className="mt-6 p-4 bg-black border border-green-500/30 rounded">
              <p className="text-green-400 text-sm">
                <strong>Coming Soon:</strong> Detailed team bios, advisor information, and press kit available upon request.
              </p>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Impact</h2>
            <div className="space-y-4 text-gray-300">
              <p>✓ 60% average cost reduction for enterprise inference workloads</p>
              <p>✓ 3.2x throughput improvement with intelligent batching</p>
              <p>✓ 40% latency reduction through KV-cache optimization</p>
              <p>✓ Supporting 100B+ tokens/month across production deployments</p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <h3 className="text-lg font-bold mb-4">Get in Touch</h3>
            <p className="text-gray-400 mb-4">
              Interested in learning more or scheduling a demo?
            </p>
            <Link
              href="mailto:contact@kvcognition.com"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-green-500 text-black px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
