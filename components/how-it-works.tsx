'use client'

import { ArrowRight, CheckCircle } from 'lucide-react'

const steps = [
  {
    number: '1',
    title: 'Selecciona tu Modelo',
    description: 'Elige entre Elite Sport, Pro Max o Adventure Tour según tu estilo',
  },
  {
    number: '2',
    title: 'Completa el Formulario',
    description: 'Proporciona tus datos y preferencias en menos de 1 minuto',
  },
  {
    number: '3',
    title: 'Recibe Oferta Personalizada',
    description: 'Envío gratis y asesoramiento experto directo a tu email',
  },
  {
    number: '4',
    title: 'Disfruta tu Casco',
    description: 'Recibe tu RideShield con garantía de por vida',
  },
]

export function HowItWorks() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            Proceso Simple
            <span className="block text-primary">4 Pasos</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            De la selección a tener tu casco premium en manos - así de fácil
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 pointer-events-none" />

          {/* Steps grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative group animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Card */}
                <div className="bg-card border border-border/50 rounded-xl p-8 text-center hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 relative z-10">
                  {/* Number circle */}
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold text-primary-foreground shadow-lg shadow-primary/30 group-hover:shadow-lg group-hover:shadow-primary/50 transition-all duration-300">
                    {step.number}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>

                  {/* Check icon */}
                  <div className="mt-6 flex justify-center">
                    <CheckCircle className="w-6 h-6 text-primary/60 group-hover:text-primary group-hover:scale-110 transition-all duration-300" />
                  </div>
                </div>

                {/* Arrow (desktop only) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-10 top-12 z-20 pointer-events-none">
                    <ArrowRight className="w-6 h-6 text-primary/30 group-hover:text-primary group-hover:translate-x-2 transition-all duration-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Timeline for mobile */}
        <div className="mt-16 lg:hidden space-y-4">
          {steps.map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-4"
            >
              <div className="w-2 h-2 bg-primary rounded-full" />
              {index < steps.length - 1 && (
                <div className="w-0.5 h-8 bg-gradient-to-b from-primary/50 to-primary/10 ml-0.5" />
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-fade-in">
          <p className="text-muted-foreground mb-4">
            ¿Listo? Comienza ahora mismo
          </p>
          <button
            onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 inline-flex items-center gap-2"
          >
            Ir al Formulario <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
