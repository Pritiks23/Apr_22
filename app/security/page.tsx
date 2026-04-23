'use client'

import Link from 'next/link'
import { ArrowLeft, CheckCircle } from 'lucide-react'

export default function Security() {
  const certifications = [
    { name: 'SOC 2 Type II', status: 'Certified' },
    { name: 'GDPR Compliant', status: 'Certified' },
    { name: 'ISO 27001', status: 'In Progress' },
    { name: 'HIPAA', status: 'Enterprise Plans' },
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
            <h1 className="text-4xl font-bold mb-4">Security & Compliance</h1>
            <p className="text-gray-400 text-lg">
              We take security seriously. Our platform meets enterprise-grade standards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4 text-cyan-400">Certifications</h2>
              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div key={cert.name} className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-green-400" />
                    <div>
                      <p className="font-semibold text-white">{cert.name}</p>
                      <p className="text-sm text-gray-400">{cert.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4 text-cyan-400">Infrastructure</h2>
              <ul className="space-y-2 text-gray-300">
                <li>✓ End-to-end encryption (TLS 1.3)</li>
                <li>✓ AES-256 data encryption at rest</li>
                <li>✓ Regular security audits</li>
                <li>✓ Multi-region redundancy</li>
                <li>✓ DDoS protection</li>
                <li>✓ Intrusion detection systems</li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Data Protection</h2>
            <div className="space-y-4 text-gray-300">
              <p>
                <strong>Inference Data:</strong> Your inference request data is processed in real-time and not permanently stored. We only retain aggregated metrics for optimization.
              </p>
              <p>
                <strong>API Keys & Credentials:</strong> Stored securely with encryption and rotated regularly.
              </p>
              <p>
                <strong>Compliance:</strong> We comply with GDPR, CCPA, and other data protection regulations.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-500/10 to-green-500/10 border border-green-500/30 rounded-lg p-8">
            <h3 className="text-xl font-bold mb-2">Security Questions?</h3>
            <p className="text-gray-300 mb-4">
              Our security team is available to discuss compliance requirements and conduct security reviews.
            </p>
            <Link
              href="mailto:security@kvcognition.com"
              className="text-cyan-400 hover:text-green-400 transition-colors font-semibold"
            >
              security@kvcognition.com
            </Link>
          </div>

          <div className="text-center p-6 bg-gray-900 border border-gray-800 rounded-lg">
            <p className="text-gray-400 text-sm">
              🔒 For detailed security information, please request our Security & Compliance document
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
