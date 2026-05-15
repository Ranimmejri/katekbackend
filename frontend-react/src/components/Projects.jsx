import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const data = await api.getProjects();
        setProjects(Array.isArray(data) ? data : []);
      } catch (err) {
        setError('Failed to load projects');
        console.error(err);
        // Fallback demo data
        setProjects([
          {
            id: 1,
            title: 'Smart Factory Automation',
            description: 'Implemented IoT solutions for automated manufacturing',
            featured: true
          },
          {
            id: 2,
            title: 'Energy Management System',
            description: 'Real-time energy monitoring and optimization platform',
            featured: true
          },
          {
            id: 3,
            title: 'Fleet Tracking Solution',
            description: 'GPS and IoT-based fleet management system',
            featured: false
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Our Portfolio</h2>
        <p className="section-subtitle">Successful Projects & Case Studies</p>

        {loading && <p className="loading">Loading projects...</p>}
        {error && <p className="error">{error}</p>}

        <div className="projects-grid">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className={`project-card ${project.featured ? 'featured' : ''}`}
            >
              <div className="project-image">
                <div className="placeholder">📊</div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.featured && <span className="featured-badge">Featured</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
