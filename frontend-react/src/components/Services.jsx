import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const data = await api.getServices();
        setServices(Array.isArray(data) ? data : []);
      } catch (err) {
        setError('Failed to load services');
        console.error(err);
        // Fallback demo data
        setServices([
          {
            id: 1,
            title: 'IoT Platform Development',
            description: 'Custom IoT platforms tailored to your business needs',
            icon: 'cloud'
          },
          {
            id: 2,
            title: 'Smart Device Integration',
            description: 'Seamless integration of IoT devices with existing systems',
            icon: 'cpu'
          },
          {
            id: 3,
            title: 'Data Analytics',
            description: 'Real-time data processing and advanced analytics',
            icon: 'chart'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">Comprehensive IoT Solutions for Modern Businesses</p>
        
        {loading && <p className="loading">Loading services...</p>}
        {error && <p className="error">{error}</p>}
        
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon || '📱'}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
