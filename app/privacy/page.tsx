'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function Privacy() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link href="/" className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-colors">
          <ArrowLeft size={20} />
          Back to Dashboard
        </Link>

        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-gray-400">Last updated: December 2024</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 space-y-6">
            <section>
              <h2 className="text-2xl font-bold mb-3">Overview</h2>
              <p className="text-gray-300">
                KV Cognition ("we" or "us" or "our") operates the https://kvcognition.com website (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3">Information Collection</h2>
              <p className="text-gray-300">
                We collect information including but not limited to:
              </p>
              <ul className="text-gray-300 ml-6 mt-2 space-y-2">
                <li>• Account information (name, email, company)</li>
                <li>• Usage data and analytics</li>
                <li>• Device information and IP addresses</li>
                <li>• API usage patterns (non-sensitive)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3">Data Protection</h2>
              <p className="text-gray-300">
                Your data security is important to us. We implement appropriate technical and organizational measures to protect personal data against unauthorized access, alteration, disclosure, or destruction.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3">Your Rights</h2>
              <p className="text-gray-300">
                You have the right to access, update, or delete your personal data. Contact us at privacy@kvcognition.com to exercise these rights.
              </p>
            </section>

            <section className="text-gray-400 text-sm border-t border-gray-700 pt-6">
              <p>
                For the complete Privacy Policy, please contact us at privacy@kvcognition.com or visit our corporate offices.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
