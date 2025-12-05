"use client"

import { useState } from "react"
import Link from "next/link"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold text-primary">PropShare</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#" className="text-foreground hover:text-primary transition-colors text-sm">
              Products
            </Link>
            <Link href="#" className="text-foreground hover:text-primary transition-colors text-sm">
              How it works
            </Link>
            <Link href="#" className="text-foreground hover:text-primary transition-colors text-sm">
              Pricing
            </Link>
            <Link href="#" className="text-foreground hover:text-primary transition-colors text-sm">
              Resources
            </Link>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-foreground hover:text-primary transition-colors text-sm font-medium">Login</button>
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity text-sm">
              Get started
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="#" className="block px-3 py-2 rounded-lg hover:bg-muted">
              Products
            </Link>
            <Link href="#" className="block px-3 py-2 rounded-lg hover:bg-muted">
              How it works
            </Link>
            <Link href="#" className="block px-3 py-2 rounded-lg hover:bg-muted">
              Pricing
            </Link>
            <Link href="#" className="block px-3 py-2 rounded-lg hover:bg-muted">
              Resources
            </Link>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted">Login</button>
            <button className="w-full bg-primary text-primary-foreground px-3 py-2 rounded-lg font-medium">
              Get started
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
