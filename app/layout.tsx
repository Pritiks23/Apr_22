import type { Metadata, Viewport } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'KV Cognition - Real-Time Inference Cost Optimization',
  description: 'Hardware-aware KV-cache scheduling engine for LLM inference. Reduce latency by 40%, improve throughput by 3.2x, and cut costs by up to 60% with production-grade optimization algorithms.',
  keywords: 'LLM inference, GPU optimization, KV-cache, inference acceleration, cost reduction, MLPerf, vLLM',
  openGraph: {
    title: 'KV Cognition - Inference Cost Optimization',
    description: 'Enterprise-grade GPU optimization for LLM inference workloads',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white overflow-x-hidden">
        <Navigation />
        <main className="flex flex-col min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
