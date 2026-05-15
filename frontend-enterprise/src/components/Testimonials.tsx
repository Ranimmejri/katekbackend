import React, { useState } from 'react'

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const testimonials = [
    { id: 1, name: 'Sarah Tech', company: 'TechCorp', rating: 5, text: 'Exceptional service and support!' },
    { id: 2, name: 'John Manu', company: 'ManufactureCo', rating: 5, text: 'Transformed our operations.' },
    { id: 3, name: 'Lisa Cloud', company: 'CloudBase', rating: 5, text: 'Best IoT solution in the market.' }
  ]

  const goNext = () => setActiveIndex((activeIndex + 1) % testimonials.length)
  const goPrev = () => setActiveIndex((activeIndex - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" className="py-20 px-6 bg-white dark:bg-slate-950">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">What Our Clients Say</h2>
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-800 dark:to-slate-900 rounded-lg p-8 md:p-12">
          <div className="flex gap-1 mb-4">
            {Array(testimonials[activeIndex]?.rating || 5).fill(0).map((_, i) => (
              <span key={i} className="text-2xl">⭐</span>
            ))}
          </div>
          <p className="text-xl md:text-2xl font-medium mb-6 italic">
            "{testimonials[activeIndex]?.text}"
          </p>
          <p className="font-bold text-lg">{testimonials[activeIndex]?.name}</p>
          <p className="text-gray-600 dark:text-gray-400 mb-8">{testimonials[activeIndex]?.company}</p>
          <div className="flex gap-4">
            <button onClick={goPrev} className="px-6 py-3 border-2 border-teal-500 text-teal-500 rounded-lg hover:bg-teal-500 hover:text-white transition">
              ← Previous
            </button>
            <button onClick={goNext} className="px-6 py-3 border-2 border-teal-500 text-teal-500 rounded-lg hover:bg-teal-500 hover:text-white transition">
              Next →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
