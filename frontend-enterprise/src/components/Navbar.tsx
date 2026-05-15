import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { Button } from './ui'

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  const navItems = ['Services', 'Projects', 'Team', 'Testimonials', 'Contact']

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-700"
    >
      <div className="container-wide flex items-center justify-between px-6 py-4">
        <motion.h1 className="text-2xl font-bold bg-gradient-to-r from-teal-500 to-purple-600 bg-clip-text text-transparent">
          KaTEK
        </motion.h1>

        <div className="hidden md:flex gap-8">
          {navItems.map(item => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-gray-700 dark:text-gray-300 hover:text-teal-500 transition-colors"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-700"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </motion.button>
          <Button size="sm" variant="primary">Get Started</Button>
        </div>
      </div>
    </motion.nav>
  )
}
