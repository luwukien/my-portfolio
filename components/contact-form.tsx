'use client'

import { useState, type FormEvent } from 'react'
import type { HomeContent } from '@/components/home-content'

const field = 'w-full rounded border border-[#8a8a8a] bg-white px-3 text-base text-[#1c1c1c]'

export function ContactForm({ text }: { text: HomeContent['form'] }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    setStatus('sending')
    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      setStatus(response.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') return <p role="status">{text.sent}</p>

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
      <div className="flex flex-wrap gap-3.5">
        <div className="flex min-w-0 flex-[1_1_160px] flex-col gap-1">
          <label htmlFor="name" className="leading-6">
            {text.name}
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required className={`${field} h-11`} />
        </div>
        <div className="flex min-w-0 flex-[1_1_160px] flex-col gap-1">
          <label htmlFor="email" className="leading-6">
            {text.email}
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required className={`${field} h-11`} />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="message" className="leading-6">
          {text.message}
        </label>
        <textarea id="message" name="message" required className={`${field} h-28 resize-y py-2.5 leading-normal`} />
      </div>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="h-11 w-full rounded bg-[#2451b3] text-base font-semibold text-white hover:bg-[#1c4294] disabled:opacity-70"
      >
        {status === 'sending' ? text.sending : text.send}
      </button>
      {status === 'error' && (
        <p role="alert" className="text-[#a32020]">
          {text.error}
        </p>
      )}
    </form>
  )
}
