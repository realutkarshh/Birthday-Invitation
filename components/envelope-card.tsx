"use client"

import { motion } from "framer-motion"

interface EnvelopeCardProps {
  onClick: () => void
}

export default function EnvelopeCard({ onClick }: EnvelopeCardProps) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      onClick={onClick}
      className="cursor-pointer"
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
        className="w-64 h-40 bg-gradient-to-br from-primary/20 to-primary/10 dark:from-primary/30 dark:to-primary/20 rounded-lg shadow-lg p-8 flex flex-col items-center justify-center relative overflow-hidden border border-primary/30 dark:border-primary/40"
      >
        {/* Envelope flap */}
        <motion.div
          initial={{ rotateX: 0 }}
          whileHover={{ rotateX: -15 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-gradient-to-b from-primary/30 to-primary/20 dark:from-primary/40 dark:to-primary/30 rounded-lg"
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "top",
          }}
        />

        {/* Envelope content */}
        <div className="relative z-10 text-center">
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="mb-2"
          >
            <svg className="w-12 h-12 text-primary mx-auto" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </motion.div>
          <p className="text-sm font-medium text-foreground">Open me!</p>
        </div>
      </motion.div>
    </motion.div>
  )
}
