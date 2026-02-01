'use client'

import { Button } from './ui/button'

export function HeroContent() {
  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="space-y-4 xs:space-y-6 sm:space-y-8 max-w-2xl px-4 xs:px-6">
      {/* Main heading */}
      <div className="space-y-2 xs:space-y-3 sm:space-y-4 animate-slide-in-left">
        <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-tight tracking-tighter">
          PASSION FOR
          <span className="block text-primary mt-1 xs:mt-1.5 sm:mt-2">THE ROAD</span>
        </h1>

        <p className="text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-xl font-light animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Experience the pinnacle of motorcycle protection with cutting-edge technology, timeless design, and uncompromising safety. Premium helmets engineered for performance and comfort.
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="pt-2 xs:pt-3 sm:pt-4 flex flex-col xs:flex-row gap-2 xs:gap-3 sm:gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
        <Button
          onClick={scrollToForm}
          className="bg-primary hover:bg-primary/90 text-white font-black px-4 xs:px-6 sm:px-8 py-2 xs:py-2.5 sm:py-3 rounded-none uppercase tracking-wider text-xs xs:text-sm transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-primary/50 w-full xs:w-auto"
        >
          Get Your Helmet
        </Button>
        <Button
          onClick={() => document.getElementById('models')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-white hover:bg-gray-100 text-black font-black px-4 xs:px-6 sm:px-8 py-2 xs:py-2.5 sm:py-3 rounded-none uppercase tracking-wider text-xs xs:text-sm transition-all duration-300 hover:scale-105 active:scale-95 border border-white hover:border-primary w-full xs:w-auto"
        >
          View Catalog
        </Button>
      </div>
    </div>
  )
}
