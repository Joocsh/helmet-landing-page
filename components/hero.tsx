import { HeroContent } from './hero-content'

export function Hero() {
  return (
    <section className="relative w-full min-h-screen sm:h-screen flex items-center justify-start overflow-hidden bg-black pt-20 sm:pt-0">
      {/* Background image - helmet with dramatic lighting */}
      <div className="absolute inset-0 w-full">
        <img
          src="/hero-helmet-passion.jpg"
          alt="Premium motorcycle helmet - passion for riding"
          className="w-full h-full object-cover object-center opacity-30 sm:opacity-40"
        />
        {/* Multi-layer gradient system for seamless lighting effect */}
        
        {/* Main overlay gradient - dark from left to right */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />
        
        {/* Radial gradient light effect from bottom right - smooth red to transparent */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 85% 80%, rgba(220, 38, 38, 0.35) 0%, rgba(220, 38, 38, 0.2) 15%, rgba(220, 38, 38, 0.08) 35%, transparent 65%)',
          }}
        />
        
        {/* Smooth vertical gradient without harsh edges */}
        <div 
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.3) 50%, rgba(0, 0, 0, 0.5))',
          }}
        />
        
        {/* Additional subtle gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/30" />
      </div>

      {/* Content overlay - left side */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <HeroContent />
      </div>
    </section>
  )
}
