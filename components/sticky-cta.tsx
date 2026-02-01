'use client'

import { useState, useEffect } from 'react'
import { X, ArrowRight } from 'lucide-react'
import { Button } from './ui/button'

export function StickyCta() {
  const [isVisible, setIsVisible] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setIsScrolled(scrollPosition > 500)
      setIsVisible(scrollPosition > 1000 && scrollPosition < window.innerHeight * 3)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div
      className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
        isScrolled ? 'translate-y-0 opacity-100' : 'translate-y-32 opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl px-6 py-4 shadow-2xl shadow-primary/50 flex items-center gap-4 max-w-sm animate-pulse-scale">
        <div className="flex-1">
          <p className="text-primary-foreground font-semibold text-sm">
            ¿Listo para el máximo rendimiento?
          </p>
          <p className="text-primary-foreground/80 text-xs mt-1">
            Obtén información + envío gratis
          </p>
        </div>

        <Button
          onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-white hover:bg-white/90 text-primary font-semibold px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 whitespace-nowrap"
        >
          Solicitar <ArrowRight className="w-4 h-4" />
        </Button>

        <button
          onClick={() => setIsVisible(false)}
          className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
