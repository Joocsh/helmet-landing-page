'use client'

import React from "react"

import { useState } from 'react'
import { Mail, Phone, User, MapPin, Zap } from 'lucide-react'
import { Button } from './ui/button'

export function LeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simular envío de datos
    setTimeout(() => {
      console.log('Lead data:', formData)
      setSubmitted(true)
      setLoading(false)

      // Resetear formulario después de 3 segundos
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          city: '',
        })
        setSubmitted(false)
      }, 3000)
    }, 1500)
  }

  return (
    <section id="lead-form" className="relative py-12 xs:py-16 sm:py-24 md:py-32 lg:py-40 bg-black overflow-hidden">
      <div className="max-w-2xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-10 xs:mb-14 sm:mb-16 md:mb-20 space-y-2 xs:space-y-3 sm:space-y-4">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white">
            GET YOUR
            <span className="block text-primary mt-1 xs:mt-1.5 sm:mt-2">PERFECT HELMET</span>
          </h2>
          <p className="text-xs xs:text-sm sm:text-base text-gray-400 max-w-xl mx-auto font-light leading-relaxed">
            Complete the form to receive personalized recommendations for your ideal helmet model.
          </p>
        </div>

        {/* Form container - minimal design */}
        <div className="bg-black border border-gray-800 p-4 xs:p-6 sm:p-8 md:p-10 lg:p-12"
          style={{boxShadow: '0 0 60px rgba(255, 51, 51, 0.05)'}}>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4 xs:space-y-5 sm:space-y-6">
              {/* Form fields - minimal */}
              <div className="space-y-4 xs:space-y-5 sm:space-y-6">
                {/* Name field */}
                <div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    suppressHydrationWarning
                    className="w-full px-0 py-2 xs:py-2.5 sm:py-3 bg-transparent border-b border-gray-700 focus:border-primary rounded-none focus:outline-none transition-colors duration-300 text-white placeholder-gray-600 text-xs xs:text-sm sm:text-base"
                    placeholder="Full name"
                  />
                </div>

                {/* Email field */}
                <div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    suppressHydrationWarning
                    className="w-full px-0 py-2 xs:py-2.5 sm:py-3 bg-transparent border-b border-gray-700 focus:border-primary rounded-none focus:outline-none transition-colors duration-300 text-white placeholder-gray-600 text-xs xs:text-sm sm:text-base"
                    placeholder="Email address"
                  />
                </div>

                {/* Phone field */}
                <div>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    suppressHydrationWarning
                    className="w-full px-0 py-2 xs:py-2.5 sm:py-3 bg-transparent border-b border-gray-700 focus:border-primary rounded-none focus:outline-none transition-colors duration-300 text-white placeholder-gray-600 text-xs xs:text-sm sm:text-base"
                    placeholder="Phone number"
                  />
                </div>

                {/* City field */}
                <div>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    suppressHydrationWarning
                    className="w-full px-0 py-2 xs:py-2.5 sm:py-3 bg-transparent border-b border-gray-700 focus:border-primary rounded-none focus:outline-none transition-colors duration-300 text-white placeholder-gray-600 text-xs xs:text-sm sm:text-base"
                    placeholder="City"
                  />
                </div>
              </div>

              {/* Submit button - full width minimal */}
              <div className="pt-2 xs:pt-3 sm:pt-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-black py-2.5 xs:py-3 sm:py-4 rounded-none transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed uppercase text-xs xs:text-sm sm:text-base tracking-wider"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-3 xs:w-4 h-3 xs:h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    'SUBMIT'
                  )}
                </Button>
              </div>
            </form>
          ) : (
            <div className="text-center py-8 xs:py-10 sm:py-12 md:py-16 space-y-4 xs:space-y-5 sm:space-y-6">
              <Zap className="w-10 xs:w-12 sm:w-16 h-10 xs:h-12 sm:h-16 text-primary mx-auto" />
              <div className="space-y-2 xs:space-y-2.5 sm:space-y-3">
                <h3 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white">
                  THANK YOU
                </h3>
                <p className="text-xs xs:text-sm sm:text-base text-gray-400 leading-relaxed font-light">
                  We've received your information. We'll be in touch soon with personalized recommendations.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
