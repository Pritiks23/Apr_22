'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function Terms() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link href="/" className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-colors">
          <ArrowLeft size={20} />
          Back to Dashboard
        </Link>

        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-gray-400">Last updated: December 2024</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 space-y-6">
            <section>
              <h2 className="text-2xl font-bold mb-3">1. Agreement to Terms</h2>
              <p className="text-gray-300">
                By accessing and using KV Cognition's services (the "Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3">2. Use License</h2>
              <p className="text-gray-300">
                Permission is granted to temporarily download one copy of the materials (information or software) on KV Cognition's Service for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="text-gray-300 ml-6 mt-2 space-y-2">
                <li>• Modifying or copying the materials</li>
                <li>• Using the materials for any commercial purpose</li>
                <li>• Attempting to decompile or reverse engineer software</li>
                <li>• Removing any copyright or proprietary notations</li>
                <li>• Transferring the materials to another person or entity</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3">3. Disclaimer</h2>
              <p className="text-gray-300">
                The materials on KV Cognition's Service are provided on an 'as is' basis. KV Cognition makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3">4. Limitations</h2>
              <p className="text-gray-300">
                In no event shall KV Cognition or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on KV Cognition's Service.
              </p>
            </section>

            <section className="text-gray-400 text-sm border-t border-gray-700 pt-6">
              <p>
                For questions about these Terms, please contact us at legal@kvcognition.com.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
