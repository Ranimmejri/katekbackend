import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        setLoading(true);
        const data = await api.getTestimonials();
        setTestimonials(Array.isArray(data) ? data : []);
      } catch (err) {
        setError('Failed to load testimonials');
        console.error(err);
        // Fallback demo data
        setTestimonials([
          {
            id: 1,
            authorName: 'John Smith',
            authorTitle: 'CEO, TechCorp',
            content: 'KaTEK transformed our manufacturing process with their IoT solutions. Exceptional quality!',
            rating: 5
          },
          {
            id: 2,
            authorName: 'Sarah Johnson',
            authorTitle: 'Operations Manager, Global Industries',
            content: 'Professional team, on-time delivery, and excellent support. Highly recommended!',
            rating: 5
          },
          {
            id: 3,
            authorName: 'Michael Chen',
            authorTitle: 'Director, Smart Energy Ltd',
            content: 'Their platform helped us reduce costs by 30%. Outstanding ROI!',
            rating: 5
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  if (testimonials.length === 0) {
    return null;
  }

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2 className="section-title">What Our Clients Say</h2>
        <p className="section-subtitle">Success Stories from Our Partners</p>

        {loading && <p className="loading">Loading testimonials...</p>}
        {error && <p className="error">{error}</p>}

        {testimonials.length > 0 && (
          <div className="testimonials-carousel">
            <div className="testimonial-card">
              <div className="stars">
                {'⭐'.repeat(currentTestimonial.rating)}
              </div>
              <p className="testimonial-text">"{currentTestimonial.content}"</p>
              <p className="author-name">{currentTestimonial.authorName}</p>
              <p className="author-title">{currentTestimonial.authorTitle}</p>
            </div>

            <div className="carousel-controls">
              <button className="control-btn prev" onClick={prevTestimonial}>❮</button>
              <div className="indicators">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`indicator ${index === currentIndex ? 'active' : ''}`}
                    onClick={() => setCurrentIndex(index)}
                  />
                ))}
              </div>
              <button className="control-btn next" onClick={nextTestimonial}>❯</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Testimonials;
