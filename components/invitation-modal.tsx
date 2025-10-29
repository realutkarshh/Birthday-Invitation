"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"

interface InvitationModalProps {
  onSubmit: (name: string) => void
}

export default function InvitationModal({ onSubmit }: InvitationModalProps) {
  const [name, setName] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim()) {
      onSubmit(name)
    } else {
      setError("Please enter your name")
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 bg-black/20 dark:bg-black/40 flex items-center justify-center p-4 z-50"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="bg-card dark:bg-card rounded-2xl shadow-2xl p-8 max-w-md w-full border border-border"
      >
        <h2 className="text-2xl font-light text-center mb-2 text-foreground">What's your name?</h2>
        <p className="text-center text-muted-foreground text-sm mb-6">So we can personalize your invitation</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                setError("")
              }}
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              autoFocus
            />
            {error && <p className="text-destructive text-sm mt-2">{error}</p>}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            Open Invitation
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  )
}
