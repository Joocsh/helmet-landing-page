'use client'

import { Button } from './ui/button'

const categories = [
  {
    id: 'full-face',
    name: 'Full Face',
    image: '/category-full-face.jpg',
    description: 'Complete protection',
  },
  {
    id: 'modular',
    name: 'Modular',
    image: '/category-modular.jpg',
    description: 'Maximum versatility',
  },
  {
    id: 'open-face',
    name: 'Open Face',
    image: '/category-open-face.jpg',
    description: 'Freedom on the road',
  },
  {
    id: 'off-road',
    name: 'Off Road',
    image: '/category-off-road.jpg',
    description: 'Adventure without limits',
  },
  {
    id: 'dual-sport',
    name: 'Dual Sport',
    image: '/category-dual-sport.jpg',
    description: 'Dual performance',
  },
  {
    id: 'kids',
    name: 'Kids',
    image: '/category-kids.jpg',
    description: 'Safety for the little ones',
  },
]

export function HelmetCategories() {
  return (
    <section id="categories" className="py-12 xs:py-16 sm:py-20 md:py-24 lg:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-10 xs:mb-12 sm:mb-14 md:mb-16">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-black text-white mb-2 xs:mb-3 sm:mb-4">
            HELMET TYPES
          </h2>
          <p className="text-xs xs:text-sm sm:text-base md:text-lg text-gray-400 leading-relaxed">
            Find the perfect helmet type for your riding style
          </p>
        </div>

        {/* Categories grid - 3x2 */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 xs:gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group relative h-48 xs:h-56 sm:h-64 md:h-72 lg:h-80 overflow-hidden rounded-lg xs:rounded-lg md:rounded-lg cursor-pointer"
            >
              {/* Background image */}
              <img
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-3 xs:p-4 sm:p-5 md:p-6">
                <h3 className="text-lg xs:text-xl sm:text-2xl md:text-3xl font-black text-white mb-1 xs:mb-1.5 sm:mb-2">
                  {category.name}
                </h3>
                <p className="text-xs xs:text-sm text-gray-300 mb-2 xs:mb-3 sm:mb-4 leading-relaxed">
                  {category.description}
                </p>
                <Button
                  className="bg-white text-black hover:bg-gray-200 font-bold px-4 xs:px-5 sm:px-6 py-1.5 xs:py-2 sm:py-2 rounded-full text-xs xs:text-sm w-fit transition-all duration-300"
                >
                  Explore
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
