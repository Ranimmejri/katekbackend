import React from 'react'
import { motion } from 'framer-motion'

export const Services: React.FC = () => {
  const services = [
    { id: 1, title: 'IoT Platform', description: 'Enterprise IoT solutions' },
    { id: 2, title: 'Cloud Integration', description: 'Seamless cloud connectivity' },
    { id: 3, title: 'AI Analytics', description: 'ML-powered insights' }
  ]

  return (
    <section id="services" className="py-20 px-6 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
