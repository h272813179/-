"use client"

import { useState } from "react"

export default function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
    }
  }

  return (
    <section className="bg-gradient-to-r from-brand-900/40 to-dark-800/60 border border-brand-500/20 rounded-2xl p-8 text-center">
      <h3 className="text-2xl font-bold text-white mb-2">Never Miss a Game 🏆</h3>
      <p className="text-gray-400 mb-6 max-w-lg mx-auto">
        Get weekly updates on the best live streaming links, upcoming major events, and exclusive tips delivered to your inbox.
      </p>
      {submitted ? (
        <div className="text-green-400 font-medium text-lg">✓ Thanks for subscribing! Check your email.</div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 bg-dark-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-brand-500 transition-colors"
          />
          <button type="submit" className="btn-primary whitespace-nowrap">
            Subscribe Free
          </button>
        </form>
      )}
      <p className="text-gray-600 text-xs mt-3">No spam. Unsubscribe anytime.</p>
    </section>
  )
}
