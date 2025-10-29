"use client"

import { motion } from "framer-motion"

interface InvitationLetterProps {
  name: string
  onReset: () => void
}

export default function InvitationLetter({ name, onReset }: InvitationLetterProps) {
  const eventDate = "Saturday, December 14th, 2024"
  const eventTime = "6:00 PM - 11:00 PM"
  const eventVenue = "The Garden Pavilion, 123 Celebration Lane"

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl"
    >
      <motion.div
        initial={{ rotateX: 90 }}
        animate={{ rotateX: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ transformStyle: "preserve-3d" }}
        className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 dark:from-primary/20 dark:via-background dark:to-secondary/20 rounded-2xl shadow-2xl p-12 relative overflow-hidden border border-border"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full opacity-30 -mr-16 -mt-16" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/20 rounded-full opacity-30 -ml-12 -mb-12" />

        {/* Content */}
        <div className="relative z-10 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="flex justify-center mb-4">
              <svg className="w-12 h-12 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
              </svg>
            </div>
            <h1 className="text-4xl font-light text-foreground mb-2">Dear {name},</h1>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              You are cordially invited to celebrate a special milestone with us
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="bg-card/50 backdrop-blur-sm rounded-xl p-8 space-y-4 border border-border/50"
          >
            <p className="text-foreground font-light leading-relaxed text-base">
              Join us for an unforgettable evening filled with joy, laughter, and cherished moments. We would be
              delighted to have you celebrate this special occasion with us as we mark another year of wonderful
              memories and new adventures ahead.
            </p>
            <p className="text-muted-foreground font-light italic">
              "Life is a celebration, and your presence makes it complete."
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="bg-card/50 backdrop-blur-sm rounded-xl p-8 space-y-5 border border-border/50"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <svg className="w-6 h-6 text-primary mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" />
                </svg>
                <div className="text-left">
                  <p className="text-sm text-muted-foreground font-medium">Date</p>
                  <p className="text-lg font-medium text-foreground">{eventDate}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <svg className="w-6 h-6 text-primary mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11 17c0 .55.45 1 1 1s1-.45 1-1-1-1-1-1zm6-5c0 3.31-2.69 6-6 6s-6-2.69-6-6 2.69-6 6-6 6 2.69 6 6zm2 0c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8 8 3.58 8 8zm-1-9h-2V2h-2v1H9V2H7v1H6c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H6V8h12v11z" />
                </svg>
                <div className="text-left">
                  <p className="text-sm text-muted-foreground font-medium">Time</p>
                  <p className="text-lg font-medium text-foreground">{eventTime}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <svg className="w-6 h-6 text-primary mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S15.33 8 14.5 8 13 8.67 13 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S8.33 8 7.5 8 6 8.67 6 9.5 6.67 11 7.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                </svg>
                <div className="text-left">
                  <p className="text-sm text-muted-foreground font-medium">Venue</p>
                  <p className="text-lg font-medium text-foreground">{eventVenue}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="space-y-3 pt-4"
          >
            <p className="text-muted-foreground font-light">We can't wait to celebrate with you!</p>
            <p className="text-sm text-muted-foreground">Please RSVP by December 7th</p>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onReset}
            className="mt-8 px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            Open Another Invitation
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}
