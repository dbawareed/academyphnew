'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({ name: '', email: '', company: '', budget: '', message: '' })

    setTimeout(() => setIsSubmitted(false), 5000)
  }

  if (isSubmitted) {
    return (
      <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-2xl border border-white/[0.06] bg-surface p-8 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="mb-2 text-xl font-semibold">Message Sent</h3>
        <p className="text-secondary">
          Thank you for reaching out. We will be in touch within 24 hours.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/[0.06] bg-surface p-8"
    >
      <div className="mb-6 grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-primary">
            Name
          </label>
          <input
            type="text"
            required
            value={formState.name}
            onChange={(e) =>
              setFormState({ ...formState, name: e.target.value })
            }
            className="w-full rounded-xl border border-white/[0.08] bg-surface-light px-4 py-3 text-sm text-primary outline-none transition-colors placeholder:text-muted focus:border-accent/40"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-primary">
            Email
          </label>
          <input
            type="email"
            required
            value={formState.email}
            onChange={(e) =>
              setFormState({ ...formState, email: e.target.value })
            }
            className="w-full rounded-xl border border-white/[0.08] bg-surface-light px-4 py-3 text-sm text-primary outline-none transition-colors placeholder:text-muted focus:border-accent/40"
            placeholder="john@company.com"
          />
        </div>
      </div>

      <div className="mb-6 grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-primary">
            Company
          </label>
          <input
            type="text"
            value={formState.company}
            onChange={(e) =>
              setFormState({ ...formState, company: e.target.value })
            }
            className="w-full rounded-xl border border-white/[0.08] bg-surface-light px-4 py-3 text-sm text-primary outline-none transition-colors placeholder:text-muted focus:border-accent/40"
            placeholder="Acme Inc."
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-primary">
            Budget Range
          </label>
          <select
            value={formState.budget}
            onChange={(e) =>
              setFormState({ ...formState, budget: e.target.value })
            }
            className="w-full rounded-xl border border-white/[0.08] bg-surface-light px-4 py-3 text-sm text-primary outline-none transition-colors focus:border-accent/40"
          >
            <option value="">Select a range</option>
            <option value="10k-25k">$10,000 – $25,000</option>
            <option value="25k-50k">$25,000 – $50,000</option>
            <option value="50k-100k">$50,000 – $100,000</option>
            <option value="100k+">$100,000+</option>
          </select>
        </div>
      </div>

      <div className="mb-6">
        <label className="mb-2 block text-sm font-medium text-primary">
          Project Details
        </label>
        <textarea
          required
          rows={5}
          value={formState.message}
          onChange={(e) =>
            setFormState({ ...formState, message: e.target.value })
          }
          className="w-full resize-none rounded-xl border border-white/[0.08] bg-surface-light px-4 py-3 text-sm text-primary outline-none transition-colors placeholder:text-muted focus:border-accent/40"
          placeholder="Tell us about your project, goals, and timeline..."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-accent-dark disabled:opacity-50 md:w-auto"
      >
        {isSubmitting ? (
          <>
            <svg
              className="h-4 w-4 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Sending...
          </>
        ) : (
          <>
            Send Message
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </>
        )}
      </button>
    </form>
  )
}
