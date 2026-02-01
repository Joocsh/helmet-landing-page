'use client'

import { MessageCircle, Mail, Linkedin, Instagram, Facebook } from 'lucide-react'

const socialImages = [
  {
    id: 1,
    image: '/social-helmet-1.jpg',
    alt: 'Professional motorcyclist modeling premium helmet with confident pose',
  },
  {
    id: 2,
    image: '/social-helmet-2.jpg',
    alt: 'Collection of multiple premium motorcycle helmets on display',
  },
  {
    id: 3,
    image: '/social-helmet-3.jpg',
    alt: 'Motorcyclist removing helmet in dynamic action shot',
  },
  {
    id: 4,
    image: '/social-helmet-4.jpg',
    alt: 'Cool rider holding helmet at hip with casual confident pose',
  },
  {
    id: 5,
    image: '/social-helmet-5.jpg',
    alt: 'Motorcyclist wearing racing helmet outdoors in action',
  },
  {
    id: 6,
    image: '/social-helmet-6.jpg',
    alt: 'Close-up detail of premium helmet with artistic graphics',
  },
  {
    id: 7,
    image: '/social-helmet-7.jpg',
    alt: 'Professional rider in full racing gear on track with motorcycle',
  },
  {
    id: 8,
    image: '/social-helmet-8.jpg',
    alt: 'Community of riders with helmets at motorsport event',
  },
]

export function FollowUs() {
  return (
    <section className="py-32 md:py-40 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header - centered */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-black mb-4">
            FOLLOW US
          </h2>
          <p className="text-gray-600 text-lg uppercase tracking-wider font-light">
            Join our community
          </p>
        </div>

        {/* Image grid - 4 columns centered */}
        <div className="w-full flex justify-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-6xl">
            {socialImages.map((item) => (
              <div
                key={item.id}
                className="group relative aspect-square overflow-hidden cursor-pointer"
              >
                {/* Image */}
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Light overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Social CTA - centered with icons */}
        <div className="mt-20 text-center space-y-8">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-black font-black uppercase tracking-widest hover:text-primary transition-colors duration-300"
          >
            <span>@RIDESHIELD</span>
            <span className="text-primary text-xl">→</span>
          </a>
          
          {/* Social media icons */}
          <div className="flex justify-center gap-8">
            <a
              href="https://wa.me"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black hover:text-primary transition-colors duration-300"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-8 h-8" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black hover:text-primary transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-8 h-8" />
            </a>
            <a
              href="mailto:contact@rideshield.com"
              className="text-black hover:text-primary transition-colors duration-300"
              aria-label="Email"
            >
              <Mail className="w-8 h-8" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
