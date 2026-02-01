'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const carouselModels = [
  {
    id: 1,
    name: 'AXXIS DARK',
    brand: 'AXXIS',
    image: '/carousel-axxis-dark.jpg',
  },
  {
    id: 2,
    name: 'LS2 SPORT',
    brand: 'LS2',
    image: '/carousel-ls2-sport.jpg',
  },
  {
    id: 3,
    name: 'HT CRUISER',
    brand: 'HT',
    image: '/carousel-ht-cruiser.jpg',
  },
  {
    id: 4,
    name: 'SHOEI PREMIUM',
    brand: 'SHOEI',
    image: '/carousel-shoei-premium.jpg',
  },
  {
    id: 5,
    name: 'BELL VINTAGE',
    brand: 'BELL',
    image: '/carousel-bell-vintage.jpg',
  },
  {
    id: 6,
    name: 'AGV RACING',
    brand: 'AGV',
    image: '/carousel-agv-racing.jpg',
  },
]

export function ModelsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselModels.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselModels.length) % carouselModels.length)
  }

  const visibleModels = [
    carouselModels[currentIndex],
    carouselModels[(currentIndex + 1) % carouselModels.length],
    carouselModels[(currentIndex + 2) % carouselModels.length],
  ]

  return (
    <section id="models" className="py-12 xs:py-16 sm:py-20 md:py-24 lg:py-32 bg-gray-100">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-10 xs:mb-12 sm:mb-14 md:mb-16 flex flex-col xs:flex-col sm:flex-row justify-between items-start xs:items-start sm:items-end gap-4 xs:gap-4 sm:gap-6">
          <div>
            <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-black text-black mb-2 xs:mb-3 sm:mb-4">
              FEATURED
            </h2>
            <p className="text-xs xs:text-sm sm:text-base text-gray-600">Premium helmets from world-leading brands</p>
          </div>
          <a href="#" className="text-xs xs:text-xs sm:text-sm font-black text-black uppercase tracking-widest border-b-2 border-black pb-1 xs:pb-1.5 sm:pb-2 whitespace-nowrap">
            BROWSE ALL PRODUCTS
          </a>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Grid of 3 models */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 xs:gap-5 sm:gap-6 md:gap-8 mb-8 xs:mb-10 sm:mb-12">
            {visibleModels.map((model, index) => (
              <div
                key={`${model.id}-${index}`}
                className="group cursor-pointer animate-bounce-in"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="relative h-48 xs:h-56 sm:h-64 md:h-72 lg:h-80 bg-gray-100 rounded-lg overflow-hidden mb-3 xs:mb-3.5 sm:mb-4 border border-gray-300 transition-all duration-300 group-hover:border-primary group-hover:shadow-lg shadow-none">
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5" />
                  <img
                    src={model.image || "/placeholder.svg"}
                    alt={model.name}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out p-3 xs:p-4 sm:p-4 relative z-10"
                    style={{ mixBlendMode: 'multiply' }}
                  />
                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="space-y-1 xs:space-y-1.5 sm:space-y-2">
                  <p className="text-xs font-black text-gray-500 uppercase tracking-wider transition-colors duration-300 group-hover:text-primary">
                    {model.brand}
                  </p>
                  <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl font-black text-black group-hover:text-primary transition-all duration-300 transform group-hover:translate-x-1">
                    {model.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-between items-center gap-3 xs:gap-4">
            <button
              onClick={prev}
              suppressHydrationWarning
              className="p-2 hover:bg-gray-200 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 flex-shrink-0"
            >
              <ChevronLeft className="w-6 xs:w-7 sm:w-8 h-6 xs:h-7 sm:h-8 text-black" />
            </button>

            {/* Pagination dots */}
            <div className="flex gap-2 xs:gap-2.5 sm:gap-3">
              {carouselModels.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  suppressHydrationWarning
                  className={`rounded-full transition-all duration-500 ${
                    idx === currentIndex
                      ? 'bg-black w-6 xs:w-7 sm:w-8 h-2.5 xs:h-3 sm:h-3 shadow-lg shadow-black/50'
                      : 'bg-gray-400 w-2.5 xs:w-3 sm:w-3 h-2.5 xs:h-3 sm:h-3 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              suppressHydrationWarning
              className="p-2 hover:bg-gray-200 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 flex-shrink-0"
            >
              <ChevronRight className="w-6 xs:w-7 sm:w-8 h-6 xs:h-7 sm:h-8 text-black" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
