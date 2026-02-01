'use client'

import { useState } from 'react'

const colors = [
  {
    name: 'Gray',
    hex: '#6B7280',
    slug: 'gray',
  },
  {
    name: 'White',
    hex: '#FFFFFF',
    slug: 'white',
  },
]

export function FeaturedProduct() {
  const [selectedColor, setSelectedColor] = useState(0)

  return (
    <section id="featured-product" className="py-12 xs:py-16 sm:py-20 md:py-24 lg:py-32 bg-white" aria-label="AXXIS Phoenix Featured Product - New Collection">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 xs:mb-12 sm:mb-14 md:mb-16">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-black uppercase tracking-tight mb-3 xs:mb-4 sm:mb-6">
            AXXIS Phoenix Racing Helmet - New In
          </h2>
          <p className="text-xs xs:text-sm sm:text-base md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Discover the <span className="font-black">AXXIS Phoenix professional racing helmet</span> with <span className="font-black">ECE 22.06 and DOT certification</span>. Premium protection and aerodynamic design engineered for motorsport performance. Available in gray and white finishes.
          </p>
        </div>

        {/* Main grid - 3 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2" role="region" aria-label="Helmet color selection and 360-degree product views">

          {/* Left Column - Side view + specs */}
          <div className="space-y-2 xs:space-y-3 sm:space-y-4">
            {/* Side profile helmet view - CHANGES WITH COLOR */}
            <div className="bg-white min-h-60 xs:min-h-72 sm:min-h-80 md:min-h-96 rounded-lg flex items-center justify-center p-2 overflow-hidden border border-gray-200">
              <img
                src={`/helmet-axxis-phoenix-${colors[selectedColor].slug}-side-nobg.jpg`}
                alt={`AXXIS Phoenix ${colors[selectedColor].name} racing helmet side profile view - ECE 22.06 certified full-face design`}
                className="w-full h-full object-contain animate-fade-in transition-all duration-500"
              />
            </div>
            {/* Specs text */}
            <div className="bg-white border border-gray-200 py-3 xs:py-4 sm:py-5 md:py-6 px-3 xs:px-4 rounded-lg text-center">
              <p className="text-xs xs:text-sm font-bold text-gray-900">Professional Aerodynamic Design</p>
              <p className="text-xs text-gray-600 mt-1 xs:mt-2">ECE certified motorsport helmet</p>
            </div>
          </div>

          {/* Center Column - Front view + Color selector */}
          <div className="space-y-4">
            {/* Front helmet view */}
            <div className="bg-white min-h-96 rounded-lg flex items-center justify-center p-2 overflow-hidden border border-gray-200">
              <img
                src={`/helmet-axxis-phoenix-${colors[selectedColor].slug}-front-nobg.jpg`}
                alt={`AXXIS Phoenix ${colors[selectedColor].name} motorcycle helmet front view - professional racing helmet with visor`}
                className="w-full h-full object-contain animate-fade-in transition-all duration-500"
              />
            </div>
            {/* Color selector */}
            <div className="bg-white border border-gray-200 py-6 px-6 rounded-lg text-center space-y-5">
              <div>
                <p className="text-xs font-bold text-gray-600 mb-2">SELECT COLOR</p>
                <h3 className="text-2xl font-black text-black uppercase">{colors[selectedColor].name}</h3>
              </div>
              {/* Color buttons */}
              <div className="flex justify-center gap-4">
                {colors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(index)}
                    className={`w-14 h-14 rounded-full transition-all duration-300 transform hover:scale-110 border-2 ${
                      index === selectedColor
                        ? 'ring-2 ring-offset-2 ring-black scale-110'
                        : 'hover:scale-105'
                    } ${color.hex === '#FFFFFF' ? 'border-gray-400' : 'border-transparent'}`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={`Select ${color.name} color`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Back view + Features */}
          <div className="space-y-4">
            {/* Back helmet view */}
            <div className="bg-white min-h-96 rounded-lg flex items-center justify-center p-2 overflow-hidden border border-gray-200">
              <img
                src={`/helmet-axxis-phoenix-${colors[selectedColor].slug}-back-nobg.jpg`}
                alt={`AXXIS Phoenix ${colors[selectedColor].name} helmet rear view - DOT certified motorsport protection`}
                className="w-full h-full object-contain animate-fade-in transition-all duration-500"
              />
            </div>
            {/* Features info */}
            <div className="bg-white border border-gray-200 py-6 px-4 rounded-lg text-center space-y-3">
              <p className="text-xs font-bold text-gray-600">RACING HELMET FEATURES</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>✓ ECE 22.06 Certified Protection</li>
                <li>✓ Aerodynamic Full-Face Shell</li>
                <li>✓ Professional Racing Fit</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
