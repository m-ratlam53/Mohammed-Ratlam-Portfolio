import { useState } from 'react'
import { person } from '../data'

const KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function Contact({ onSent }) {
  const [status, setStatus] = useState('idle')

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (!KEY) {
      const body = `${data.message}\n\n${data.name}\n${data.email}`
      window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(`Portfolio message from ${data.name}`)}&body=${encodeURIComponent(body)}`
      setStatus('mail')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: KEY, subject: `Portfolio message from ${data.name}`, ...data }),
      })
      if (!res.ok) throw new Error(res.status)
      form.reset()
      setStatus('sent')
      onSent?.()
    } catch {
      setStatus('error')
    }
  }

  const message = {
    mail: `Your email app should now be open with the message ready to send. If it isn’t, write to ${person.email}.`,
    sent: 'Message sent. I’ll reply by email.',
    error: `The message didn’t send. Please try again, or write to ${person.email}.`,
  }[status]

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="mb-1.5 block font-medium">Name</label>
        <input id="name" name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block font-medium">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className="field" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1.5 block font-medium">Message</label>
        <textarea id="message" name="message" required rows={5} className="field resize-y" />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full sm:w-auto">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status" className="mt-3 min-h-6 text-base">{message}</p>
      </div>
    </form>
  )
}
