'use client'

import { ArrowRight, Check } from 'lucide-react'
import { Button } from './ui/button'

const categories = [
  {
    id: 1,
    name: 'Full Face',
    description: 'Total head protection for high-speed riding',
    icon: '🏍️',
    highlighted: true,
  },
  {
    id: 2,
    name: 'Modular',
    description: 'Versatility with flip-up chin bar design',
    icon: '🛡️',
    highlighted: false,
  },
  {
    id: 3,
    name: 'Open Face',
    description: 'Maximum freedom with classic style',
    icon: '🌬️',
    highlighted: false,
  },
  {
    id: 4,
    name: 'Off Road',
    description: 'Adventure and extreme terrain performance',
    icon: '🏔️',
    highlighted: false,
  },
]

const models = [
  {
    id: 1,
    name: 'Model X',
    description: 'Description of Model X',
    price: '$1000',
    features: ['Feature 1', 'Feature 2', 'Feature 3'],
    highlighted: true,
    badge: 'NEW',
  },
  {
    id: 2,
    name: 'Model Y',
    description: 'Description of Model Y',
    price: '$1200',
    features: ['Feature 1', 'Feature 2', 'Feature 3'],
    highlighted: false,
    badge: 'STANDARD',
  },
  {
    id: 3,
    name: 'Model Z',
    description: 'Description of Model Z',
    price: '$1500',
    features: ['Feature 1', 'Feature 2', 'Feature 3'],
    highlighted: false,
    badge: 'PREMIUM',
  },
]

export function Models() {
  return (
    <section id="models" className="relative py-24 md:py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="mb-16 md:mb-20 space-y-4">
          <h2 className="text-5xl md:text-6xl font-black text-white">
            EXPLORE OUR
            <span className="block text-primary">CATEGORIES</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            Find the perfect helmet for your riding style and needs.
          </p>
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`relative group overflow-hidden rounded-none transition-all duration-500 cursor-pointer h-72 ${
                category.highlighted
                  ? 'md:col-span-1 border-2 border-primary bg-gradient-to-br from-primary/20 to-black'
                  : 'border border-gray-800 bg-gradient-to-br from-gray-950 to-black hover:border-primary/50'
              }`}
            >
              {/* Badge */}
              {category.highlighted && (
                <div className="absolute top-0 left-0 px-4 py-2 text-xs font-black uppercase tracking-wider bg-primary text-white">
                  POPULAR
                </div>
              )}

              {/* Content */}
              <div className="relative h-full p-8 flex flex-col justify-between">
                {/* Icon and Title */}
                <div>
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-black text-white mb-2 uppercase group-hover:text-primary transition-colors duration-300">
                    {category.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {category.description}
                  </p>
                </div>

                {/* CTA Arrow */}
                <div className="flex items-center gap-2 text-primary font-black uppercase text-xs tracking-wider">
                  <span>View</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>

              {/* Hover accent background */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
