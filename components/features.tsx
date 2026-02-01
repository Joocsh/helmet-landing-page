'use client'

import { Shield, Wind, Zap, Eye, Volume2, Smartphone } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'ECE 22.06 Certified Protection',
    description: 'AXXIS Phoenix helmet features carbon fiber reinforced shell with impact-absorbing foam meeting international safety standards for professional motorsport racing',
  },
  {
    icon: Wind,
    title: 'Advanced Ventilation System',
    description: 'Engineered airflow design keeps riders cool during high-performance riding. DOT approved ventilation for all-weather motorcycle safety',
  },
  {
    icon: Zap,
    title: 'Aerodynamic Racing Design',
    description: 'Lightweight full-face helmet construction reduces neck fatigue. Professional-grade weight distribution for endurance motor sports riding',
  },
  {
    icon: Eye,
    title: 'Professional Visor Technology',
    description: 'Scratch-resistant optical visor with anti-fog coating. High-clarity lens design for maximum visibility during racing and sport riding',
  },
  {
    icon: Volume2,
    title: 'Acoustic Noise Reduction',
    description: 'Advanced sound dampening for quiet racing helmet experience. Professional acoustic engineering reduces wind noise for comfortable long-distance riding',
  },
  {
    icon: Smartphone,
    title: 'Integrated Communication',
    description: 'Bluetooth-ready design compatible with motorcycle communication systems. Seamless wireless connectivity for motorsport racing communication',
  },
]

export function Features() {
  return (
    <section id="features" className="relative py-12 xs:py-16 sm:py-20 md:py-24 lg:py-32 xl:py-40 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="mb-12 xs:mb-16 sm:mb-20 md:mb-24 lg:mb-32 space-y-3 xs:space-y-4 sm:space-y-5 md:space-y-6">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white">
            PROFESSIONAL RACING
            <span className="block text-primary">HELMET FEATURES</span>
          </h2>
          <p className="text-xs xs:text-sm sm:text-base md:text-lg text-gray-400 max-w-2xl leading-relaxed">AXXIS Phoenix racing helmet engineered with cutting-edge safety technology and motorsport performance specifications</p>
        </div>

        {/* Features grid - Minimalist approach */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xs:gap-8 sm:gap-10 md:gap-12 lg:gap-16">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="flex flex-col">
                {/* Icon only - minimal */}
                <div className="mb-4 xs:mb-5 sm:mb-6 md:mb-8">
                  <Icon className="w-10 xs:w-11 sm:w-12 md:w-12 h-10 xs:h-11 sm:h-12 md:h-12 text-primary" />
                </div>

                {/* Content */}
                <div className="space-y-2 xs:space-y-3 sm:space-y-4 flex-1">
                  <h3 className="text-sm xs:text-base sm:text-lg font-black text-white uppercase tracking-wider">
                    {feature.title}
                  </h3>
                  <p className="text-xs xs:text-sm sm:text-base text-gray-400 leading-relaxed font-light">
                    {feature.description}
                  </p>
                </div>

                {/* Accent line - bottom only */}
                <div className="mt-4 xs:mt-5 sm:mt-6 md:mt-8 h-px w-full bg-gradient-to-r from-primary via-primary/50 to-transparent" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
