'use client'

import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Carlos Mendez',
    role: 'Piloto Profesional',
    content: 'El casco Pro Max es increíble. La protección es impecable y el confort después de 8 horas de conducción es incomparable. ¡Lo recomiendo!',
    rating: 5,
    image: '👨‍✈️',
  },
  {
    name: 'María González',
    role: 'Motociclista de Aventura',
    content: 'Finalmente encontré un casco que combina seguridad, estilo y comodidad. RideShield ha superado mis expectativas en todos los sentidos.',
    rating: 5,
    image: '👩‍🦰',
  },
  {
    name: 'Diego Rodríguez',
    role: 'Conductor Urbano',
    content: 'La ventilación del Elite Sport es excepcional. En la ciudad con tráfico y calor, este casco hace toda la diferencia.',
    rating: 5,
    image: '👨‍🦱',
  },
]

export function Testimonials() {
  return (
    <section id="benefits" className="relative py-12 xs:py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 xs:w-80 sm:w-96 h-64 xs:h-80 sm:h-96 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-10 xs:mb-12 sm:mb-16 md:mb-20 space-y-2 xs:space-y-3 sm:space-y-4 animate-fade-in">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold">
            Lo que dicen nuestros
            <span className="block text-primary">Pilotos Satisfechos</span>
          </h2>
          <p className="text-xs xs:text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Miles de motociclistas en todo el mundo confían en RideShield para su seguridad
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 xs:gap-5 sm:gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card border border-border/50 rounded-lg xs:rounded-xl p-4 xs:p-5 sm:p-6 md:p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 animate-fade-in group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-3 xs:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-3 xs:w-3.5 sm:w-4 h-3 xs:h-3.5 sm:h-4 fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-xs xs:text-sm sm:text-base text-muted-foreground mb-4 xs:mb-5 sm:mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 xs:gap-3.5 sm:gap-4 pt-4 xs:pt-4.5 sm:pt-6 border-t border-border/50">
                <div className="text-2xl xs:text-3xl sm:text-4xl">{testimonial.image}</div>
                <div>
                  <p className="text-xs xs:text-sm sm:text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats section */}
        <div className="mt-10 xs:mt-12 sm:mt-16 md:mt-20 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 xs:gap-4 sm:gap-5 md:gap-6">
          {[
            { number: '10K+', label: 'Clientes satisfechos' },
            { number: '99.8%', label: 'Tasa de satisfacción' },
            { number: '15+', label: 'Países en el mundo' },
            { number: '24/7', label: 'Soporte al cliente' },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-card border border-border/50 rounded-lg xs:rounded-xl p-3 xs:p-4 sm:p-6 text-center hover:border-primary/50 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 xs:mb-1.5 sm:mb-2">
                {stat.number}
              </div>
              <p className="text-xs xs:text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
