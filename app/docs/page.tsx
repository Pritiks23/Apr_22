'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function Docs() {
  const sections = [
    {
      title: 'Getting Started',
      docs: [
        'Installation & Setup',
        'API Keys & Authentication',
        'First Request',
        'Common Use Cases',
      ],
    },
    {
      title: 'Optimization APIs',
      docs: [
        'KV-Cache Optimization',
        'Batch Formation',
        'Request Routing',
        'Model Selection',
      ],
    },
    {
      title: 'Monitoring',
      docs: [
        'Real-Time Metrics',
        'Performance Tracking',
        'Cost Attribution',
        'Webhooks & Events',
      ],
    },
    {
      title: 'Advanced',
      docs: [
        'Custom Models',
        'Multi-Region Deployment',
        'On-Premise Installation',
        'Performance Tuning',
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <Link href="/" className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-colors">
          <ArrowLeft size={20} />
          Back to Dashboard
        </Link>

        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">API Documentation</h1>
            <p className="text-gray-400 text-lg">
              Complete reference for integrating KV Cognition into your infrastructure.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {sections.map((section) => (
              <div key={section.title} className="bg-gray-900 border border-gray-800 rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4 text-cyan-400">{section.title}</h2>
                <ul className="space-y-2">
                  {section.docs.map((doc) => (
                    <li key={doc}>
                      <a href="#" className="text-gray-300 hover:text-green-400 transition-colors">
                        → {doc}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">API Endpoints</h2>
            <div className="space-y-4 font-mono text-sm">
              <div>
                <p className="text-green-400">GET /api/metrics</p>
                <p className="text-gray-400">Get current performance metrics</p>
              </div>
              <div>[Rest of API documentation would go here]</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-500/10 to-green-500/10 border border-green-500/30 rounded-lg p-8">
            <h3 className="text-xl font-bold mb-2">Need Help?</h3>
            <p className="text-gray-300 mb-4">
              Check our FAQ, reach out to support, or schedule a consultation with our team.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                📚 FAQ
              </Link>
              <Link
                href="mailto:support@kvcognition.com"
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                ✉️ Support
              </Link>
              <Link
                href="mailto:contact@kvcognition.com"
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                📅 Schedule Demo
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 bg-gray-900 border border-gray-800 rounded-lg text-center text-gray-400">
          <p className="text-sm">
            📖 Full API documentation with code examples available to authenticated users
          </p>
        </div>
      </div>
    </div>
  )
}
