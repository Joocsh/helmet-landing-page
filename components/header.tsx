'use client'

import { Menu } from 'lucide-react'
import { Button } from './ui/button'

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-gray-900">
      <nav className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 py-3 xs:py-4 sm:py-5 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 xs:gap-3 group cursor-pointer hover:opacity-80 transition-opacity" title="RideShield - Professional Racing Helmets">
          <div className="w-7 xs:w-8 h-7 xs:h-8 bg-primary flex items-center justify-center font-black text-white text-base xs:text-lg" aria-label="RideShield logo">
            Δ
          </div>
          <span className="text-base xs:text-lg font-black text-white hidden sm:inline">RIDESHIELD</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12" aria-label="Main navigation">
          <a href="#categories" className="text-xs sm:text-sm font-semibold text-gray-400 hover:text-white transition-colors uppercase">
            Categories
          </a>
          <a href="#models" className="text-xs sm:text-sm font-semibold text-gray-400 hover:text-white transition-colors uppercase">
            Models
          </a>
          <a href="#features" className="text-xs sm:text-sm font-semibold text-gray-400 hover:text-white transition-colors uppercase">
            Features
          </a>
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-2 xs:gap-3 sm:gap-4">
          <Button
            suppressHydrationWarning
            className="hidden sm:inline-flex bg-primary hover:bg-primary/90 text-white font-bold px-4 xs:px-6 sm:px-8 py-1.5 xs:py-2 rounded-none transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 uppercase text-xs xs:text-sm"
            onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Contact
          </Button>
          <button className="md:hidden p-2 hover:bg-gray-900 rounded transition-colors">
            <Menu className="w-6 h-6 text-white" />
          </button>
        </div>
      </nav>
    </header>
  )
}
