import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

function Team() {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        setLoading(true);
        const data = await api.getTeamMembers();
        setTeamMembers(Array.isArray(data) ? data : []);
      } catch (err) {
        setError('Failed to load team members');
        console.error(err);
        // Fallback demo data
        setTeamMembers([
          {
            id: 1,
            name: 'Ahmed Karim',
            role: 'CEO & Founder',
            bio: 'Visionary leader with 15+ years in IoT technology'
          },
          {
            id: 2,
            name: 'Fatima Mansour',
            role: 'CTO',
            bio: 'Expert in cloud architecture and smart systems'
          },
          {
            id: 3,
            name: 'Hassan Khalil',
            role: 'Lead Developer',
            bio: 'Full-stack developer specializing in IoT platforms'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);

  return (
    <section id="team" className="team">
      <div className="container">
        <h2 className="section-title">Our Team</h2>
        <p className="section-subtitle">Meet the Experts Behind KaTEK</p>

        {loading && <p className="loading">Loading team members...</p>}
        {error && <p className="error">{error}</p>}

        <div className="team-grid">
          {teamMembers.map((member) => (
            <div key={member.id} className="team-card">
              <div className="team-avatar">👤</div>
              <h3>{member.name}</h3>
              <p className="role">{member.role}</p>
              <p className="bio">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
