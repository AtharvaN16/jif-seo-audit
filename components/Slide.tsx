'use client'
import { motion } from 'framer-motion'

export default function Slide({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={`slide ${className}`}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
