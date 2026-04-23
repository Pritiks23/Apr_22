'use client'

import Link from 'next/link'
import { Mail, Linkedin, Github, ExternalLink } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Product',
      links: [
        { label: 'Dashboard', href: '/', external: false },
        { label: 'API Docs', href: '/docs', external: false },
        { label: 'Pricing', href: '/pricing', external: false },
        { label: 'Security', href: '/security', external: false },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about', external: false },
        { label: 'Blog', href: '/blog', external: false },
        { label: 'Careers', href: '/careers', external: false },
        { label: 'Contact', href: 'mailto:contact@kvcognition.com', external: false },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'MLPerf Benchmarks', href: 'https://mlperf.org', external: true },
        { label: 'vLLM Documentation', href: 'https://docs.vllm.ai', external: true },
        { label: 'NVIDIA AI Index', href: 'https://www.nvidia.com/en-us/data-center/resources/', external: true },
        { label: 'HuggingFace Models', href: 'https://huggingface.co', external: true },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy', external: false },
        { label: 'Terms of Service', href: '/terms', external: false },
        { label: 'Cookie Policy', href: '/cookies', external: false },
      ],
    },
  ]

  return (
    <footer className="w-full bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity">
              <div className="w-7 h-7 bg-gradient-to-br from-cyan-500 to-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">KV</span>
              </div>
              <span className="text-white font-semibold">KV Cognition</span>
            </Link>
            <p className="text-gray-400 text-sm mb-4">
              Real-time inference cost optimization with hardware-aware KV-cache scheduling.
            </p>
            <div className="flex gap-4">
              <a
                href="mailto:contact@kvcognition.com"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a
                href="https://linkedin.com"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Footer Links Grid */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-white font-semibold mb-4 text-sm">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-cyan-400 transition-colors text-sm flex items-center gap-1"
                      >
                        {link.label}
                        <ExternalLink size={12} className="opacity-50" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} KV Cognition Inc. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <span>Optimized for</span>
            <span className="text-cyan-400">NVIDIA A100/H100</span>
            <span>•</span>
            <span className="text-green-400">vLLM</span>
            <span>•</span>
            <span className="text-purple-400">TensorRT-LLM</span>
          </div>
        </div>

        {/* Disclaimer for VC Pitch */}
        <div className="mt-8 p-4 bg-gray-900 border border-gray-800 rounded-lg">
          <p className="text-gray-400 text-xs">
            <strong>Data Sourcing:</strong> All performance metrics are derived from publicly available benchmarks including NVIDIA MLPerf Inference, Anthropic/OpenAI official latency measurements, vLLM production deployments, and academic research. Numbers are updated quarterly based on latest hardware releases and optimization techniques.
          </p>
        </div>
      </div>
    </footer>
  )
}
