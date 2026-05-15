import React from 'react'
import { motion } from 'framer-motion'

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white">
      <div className="container-wide py-16">
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-12 mb-12"
        >
          {/* Company Info */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-purple-400 bg-clip-text text-transparent">
              KATEK
            </h3>
            <p className="text-gray-400">
              Innovating tomorrow's technology through IoT, AI, and cloud solutions.
            </p>
          </motion.div>

          {/* Products */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Products</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#services" className="hover:text-teal-400 transition">IoT Platform</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition">Cloud Suite</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition">Analytics</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition">Security</a></li>
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-teal-400 transition">About Us</a></li>
              <li><a href="#team" className="hover:text-teal-400 transition">Team</a></li>
              <li><a href="#projects" className="hover:text-teal-400 transition">Projects</a></li>
              <li><a href="#contact" className="hover:text-teal-400 transition">Contact</a></li>
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {['LinkedIn', 'Twitter', 'GitHub', 'Facebook'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ scale: 1.2, color: '#14b8a6' }}
                  className="text-gray-400 transition"
                >
                  {social[0]}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-slate-700 mb-6" />

        {/* Bottom Footer */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm"
        >
          <p>&copy; {currentYear} KATEK. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-teal-400 transition">Privacy Policy</a>
            <a href="#" className="hover:text-teal-400 transition">Terms of Service</a>
            <a href="#" className="hover:text-teal-400 transition">Cookie Policy</a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
