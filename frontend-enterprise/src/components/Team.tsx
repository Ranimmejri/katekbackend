import React from 'react'

export const Team: React.FC = () => {
  const team = [
    { id: 1, name: 'Alice Johnson', role: 'CEO & Founder', image: '👨‍💼' },
    { id: 2, name: 'Bob Smith', role: 'CTO', image: '👨‍💻' },
    { id: 3, name: 'Carol White', role: 'Lead Designer', image: '👩‍🎨' },
    { id: 4, name: 'David Lee', role: 'Product Manager', image: '👨‍💼' },
    { id: 5, name: 'Emma Davis', role: 'Lead Developer', image: '👩‍💻' },
    { id: 6, name: 'Frank Wilson', role: 'DevOps Engineer', image: '⚙️' }
  ]

  return (
    <section id="team" className="py-20 px-6 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Meet Our Team</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member.id} className="text-center">
              <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-md">
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-gray-600 dark:text-gray-400">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
