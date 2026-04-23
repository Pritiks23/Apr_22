'use client'

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default function Navigation() {
  const navLinks = [
    { label: 'Dashboard', href: '/' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
    { label: 'API Docs', href: '/docs' },
  ]

  return (
    <nav className="w-full bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-green-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">KV</span>
            </div>
            <span className="text-white font-semibold text-lg">KV Cognition</span>
          </Link>

          {/* Center Navigation Links */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-400 hover:text-cyan-400 transition-colors text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right CTA and Contact Link */}
          <div className="flex items-center gap-4">
            <Link
              href="mailto:contact@kvcognition.com"
              className="text-gray-400 hover:text-white transition-colors text-sm hidden md:block"
            >
              Contact
            </Link>
            <button className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-green-500 text-black px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all text-sm">
              Get Started
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
