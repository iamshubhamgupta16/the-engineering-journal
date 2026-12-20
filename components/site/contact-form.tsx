'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

// No backend yet: the form composes a pre-filled email in the visitor's mail client.
export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<string | null>(null)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const from = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    setStatus('Opening your email client with the message ready to send.')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="cf-name" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Name
          </Label>
          <Input id="cf-name" name="name" required maxLength={100} autoComplete="name" className="h-11" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="cf-email" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Email
          </Label>
          <Input id="cf-email" name="email" type="email" required maxLength={200} autoComplete="email" className="h-11" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="cf-message" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          What are you working on?
        </Label>
        <Textarea id="cf-message" name="message" required minLength={10} maxLength={2000} rows={5} />
      </div>
      <button
        type="submit"
        className="inline-flex w-fit items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/85"
      >
        <Send className="size-4" aria-hidden="true" />
        Send message
      </button>
      <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
        {status}
      </p>
    </form>
  )
}
