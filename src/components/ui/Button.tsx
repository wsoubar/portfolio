import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  href?: string
  newTab?: boolean
  variant?: 'primary' | 'secondary'
  className?: string
}

export function Button({ children, href, newTab = true, variant = 'primary', className = '' }: ButtonProps) {
  const baseClasses =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-3 font-medium transition-colors'
  const variants = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700',
    secondary: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600',
  }

  const classes = `${baseClasses} ${variants[variant]} ${className}`

  if (href?.startsWith('/') && !href.startsWith('//')) {
    return <Link to={href} className={classes}>{children}</Link>
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={newTab ? '_blank' : undefined}
        rel={newTab ? 'noopener noreferrer' : undefined}
        className={classes}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button className={classes} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      {children}
    </motion.button>
  )
}
