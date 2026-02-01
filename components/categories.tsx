'use client'

import { ArrowRight } from 'lucide-react'

const categories = [
  {
    id: 1,
    name: 'Full Face',
    description: 'Protección total',
    icon: '🏍️',
  },
  {
    id: 2,
    name: 'Modular',
    description: 'Versatilidad extrema',
    icon: '🛡️',
  },
  {
    id: 3,
    name: 'Open Face',
    description: 'Libertad total',
    icon: '🌬️',
  },
  {
    id: 4,
    name: 'Off Road',
    description: 'Aventura pura',
    icon: '🏔️',
  },
  {
    id: 5,
    name: 'Dual Sport',
    description: 'Lo mejor de ambos',
    icon: '⚡',
  },
  {
    id: 6,
    name: 'Kids',
    description: 'Generación futura',
    icon: '👶',
  },
]

export function Categories() {
  return (
    <section className="relative py-12 xs:py-16 sm:py-20 md:py-24 lg:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <div className="mb-10 xs:mb-12 sm:mb-14 md:mb-16">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-black text-white mb-3 xs:mb-3.5 sm:mb-4">
            ENCUENTRA TU
            <span className="block text-primary">ESTILO PERFECTO</span>
          </h2>
          <p className="text-xs xs:text-sm sm:text-base md:text-lg text-gray-400 max-w-2xl leading-relaxed">
            Cada motociclista es único. Por eso contamos con una amplia gama de cascos diseñados para cada tipo de conducción.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 xs:gap-4 sm:gap-5 md:gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group relative overflow-hidden rounded-lg xs:rounded-xl md:rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 hover:border-primary/50 transition-all duration-500 cursor-pointer h-48 xs:h-60 sm:h-72 md:h-80"
            >
              {/* Background image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content */}
              <div className="relative h-full p-4 xs:p-5 sm:p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl mb-2 xs:mb-3 sm:mb-4">{category.icon}</div>
                  <h3 className="text-lg xs:text-xl sm:text-2xl md:text-3xl font-black text-white mb-1 xs:mb-1.5 sm:mb-2 uppercase">
                    {category.name}
                  </h3>
                  <p className="text-xs xs:text-xs sm:text-sm md:text-sm text-gray-400 uppercase tracking-widest">
                    {category.description}
                  </p>
                </div>

                {/* CTA Arrow */}
                <div className="flex items-center gap-2 text-primary font-bold opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                  <span className="uppercase text-xs xs:text-xs sm:text-sm">Explorar</span>
                  <ArrowRight className="w-4 xs:w-4.5 sm:w-5 h-4 xs:h-4.5 sm:h-5" />
                </div>
              </div>

              {/* Hover accent line */}
              <div className="absolute bottom-0 left-0 h-1 bg-primary w-0 group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
