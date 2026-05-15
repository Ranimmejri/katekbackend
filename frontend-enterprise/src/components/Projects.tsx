import React from 'react'

export const Projects: React.FC = () => {
  const projects = [
    { id: 1, title: 'Smart Factory', description: 'IoT integration for manufacturing', featured: true },
    { id: 2, title: 'Real-time Monitoring', description: 'AI-powered monitoring system', featured: true },
    { id: 3, title: 'Cloud Dashboard', description: 'Enterprise analytics dashboard', featured: false }
  ]

  return (
    <section id="projects" className="py-20 px-6 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md">
              <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
              {project.featured && (
                <div className="inline-block px-3 py-1 bg-gradient-to-r from-teal-500 to-purple-500 text-white text-sm rounded-full">
                  Featured
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
