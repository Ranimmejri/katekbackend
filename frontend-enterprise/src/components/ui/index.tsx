import React from 'react'
import { motion } from 'framer-motion'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) => {
  let baseClasses = 'font-semibold rounded-lg transition-all duration-300 cursor-pointer active:scale-95 '
  
  if (size === 'sm') baseClasses += 'px-4 py-2 text-sm '
  else if (size === 'md') baseClasses += 'px-6 py-3 text-base '
  else if (size === 'lg') baseClasses += 'px-8 py-4 text-lg '
  
  if (variant === 'primary') baseClasses += 'bg-gradient-to-r from-teal-500 to-purple-600 text-white hover:shadow-lg'
  else if (variant === 'secondary') baseClasses += 'border-2 border-teal-500 text-teal-500 hover:bg-teal-500 hover:text-white'

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${className || ''}`}
      {...(props as any)}
    >
      {children}
    </motion.button>
  )
}

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className
}) => (
  <motion.div
    whileHover={{ y: -8 }}
    className={`bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-slate-700 ${className || ''}`}
  >
    {children}
  </motion.div>
)

export const Skeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`bg-gray-300 dark:bg-slate-700 rounded animate-pulse ${className || ''}`} />
)
