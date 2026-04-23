'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function Pricing() {
  const tiers = [
    {
      name: 'Starter',
      price: '$5,000',
      period: '/month',
      description: 'Perfect for small teams and experimental projects',
      features: [
        'Up to 10B tokens/month',
        'Standard KV-cache optimization',
        'Email support',
        'Basic API access',
        'Monthly reports',
      ],
      cta: 'Get Started',
    },
    {
      name: 'Professional',
      price: '$25,000',
      period: '/month',
      description: 'For growing companies with production workloads',
      features: [
        'Up to 100B tokens/month',
        'Advanced batch optimization',
        'Priority support',
        'Full API access',
        'Real-time dashboards',
        'Cost attribution & reporting',
      ],
      cta: 'Start Free Trial',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'Unlimited scale with dedicated support',
      features: [
        'Unlimited tokens/month',
        'Dedicated infrastructure',
        '24/7 premium support',
        'Custom integrations',
        'SLA guarantees',
        'On-premise deployment',
      ],
      cta: 'Contact Sales',
    },
  ]

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <Link href="/" className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-colors">
          <ArrowLeft size={20} />
          Back to Dashboard
        </Link>

        <div className="space-y-12">
          <div>
            <h1 className="text-4xl font-bold mb-4">Transparent Pricing</h1>
            <p className="text-gray-400 text-lg">
              Pay only for what you use. No hidden fees. All plans include our core optimization engine.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-lg border p-8 transition-all ${
                  tier.highlighted
                    ? 'bg-gradient-to-br from-cyan-500/10 to-green-500/10 border-cyan-500/50 shadow-lg shadow-cyan-500/20'
                    : 'bg-gray-900 border-gray-800 hover:border-gray-700'
                }`}
              >
                {tier.highlighted && (
                  <div className="mb-4 inline-block bg-gradient-to-r from-cyan-500 to-green-500 text-black px-3 py-1 rounded-full text-xs font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{tier.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-gray-400 ml-2">{tier.period}</span>
                </div>
                <button
                  className={`w-full py-2 rounded-lg font-semibold transition-all mb-6 ${
                    tier.highlighted
                      ? 'bg-gradient-to-r from-cyan-500 to-green-500 text-black hover:shadow-lg hover:shadow-cyan-500/30'
                      : 'border border-gray-700 text-white hover:border-cyan-400 hover:text-cyan-400'
                  }`}
                >
                  {tier.cta}
                </button>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm text-gray-300">
                      <span className="text-green-400 mt-0.5">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">What You Get With Every Plan</h2>
            <div className="grid md:grid-cols-2 gap-6 text-gray-300">
              <div>
                <p className="font-semibold mb-2">✓ Core Optimization</p>
                <p className="text-sm text-gray-400">KV-cache scheduling, intelligent batching, request routing</p>
              </div>
              <div>
                <p className="font-semibold mb-2">✓ Real-Time Monitoring</p>
                <p className="text-sm text-gray-400">Live dashboards, API access, performance tracking</p>
              </div>
              <div>
                <p className="font-semibold mb-2">✓ Multi-Model Support</p>
                <p className="text-sm text-gray-400">GPT-4, Claude, Llama, Mistral and 50+ other models</p>
              </div>
              <div>
                <p className="font-semibold mb-2">✓ Compliance & Security</p>
                <p className="text-sm text-gray-400">SOC 2 compliance, data encryption, audit logs</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-500/10 to-green-500/10 border border-green-500/30 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Ready to get started?</h3>
            <p className="text-gray-300 mb-6">
              Start with a free trial. No credit card required.
            </p>
            <Link
              href="mailto:contact@kvcognition.com"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-green-500 text-black px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all"
            >
              Request Demo
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
