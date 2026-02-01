'use client'

import { Truck, RotateCcw, Shield, Headphones } from 'lucide-react'

const benefits = [
  {
    icon: Truck,
    title: 'Envío Gratis',
    description: 'En toda la región a partir de tu compra',
  },
  {
    icon: RotateCcw,
    title: 'Devolución 30 días',
    description: 'Garantía de devolución del 100% sin preguntas',
  },
  {
    icon: Shield,
    title: 'Garantía de Vida',
    description: 'Protección total contra defectos de fabricación',
  },
  {
    icon: Headphones,
    title: 'Soporte 24/7',
    description: 'Equipo experto disponible siempre para ti',
  },
]

export function Benefits() {
  return (
    <section className="relative py-12 md:py-16 bg-card/50 border-y border-border/50 overflow-hidden">
      {/* Background effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-lg hover:bg-card/50 transition-colors group animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
