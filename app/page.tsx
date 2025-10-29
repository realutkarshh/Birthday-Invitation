"use client"

import { useState } from "react"
import EnvelopeCard from "@/components/envelope-card"
import InvitationModal from "@/components/invitation-modal"
import InvitationLetter from "@/components/invitation-letter"

export default function Home() {
  const [isOpen, setIsOpen] = useState(false)
  const [userName, setUserName] = useState("")
  const [showInvitation, setShowInvitation] = useState(false)

  const handleEnvelopeClick = () => {
    setIsOpen(true)
  }

  const handleNameSubmit = (name: string) => {
    setUserName(name)
    setShowInvitation(true)
  }

  const handleReset = () => {
    setIsOpen(false)
    setUserName("")
    setShowInvitation(false)
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      {!showInvitation ? (
        <>
          {!isOpen ? (
            <div className="flex flex-col items-center gap-6">
              <EnvelopeCard onClick={handleEnvelopeClick} />
              <p className="text-center text-muted-foreground font-light text-lg">
                Click on the letter to open your invitation
              </p>
            </div>
          ) : (
            <InvitationModal onSubmit={handleNameSubmit} />
          )}
        </>
      ) : (
        <InvitationLetter name={userName} onReset={handleReset} />
      )}
    </main>
  )
}
