'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { profile, siteSettings } from '@/lib/data/profile'
import { cleanDraft, type Draft, type FieldDef, FormGrid } from './form-fields'

function RecordEditor({ initial, fields, sections }: { initial: Draft; fields: FieldDef[]; sections: { title: string; names: string[] }[] }) {
  const [draft, setDraft] = useState<Draft>(initial)
  const dirty = JSON.stringify(draft) !== JSON.stringify(initial)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    setDraft(cleanDraft(fields, draft))
    toast.success('Changes saved (mock)')
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-8">
      {sections.map((s) => (
        <fieldset key={s.title} className="flex flex-col gap-5 rounded-sm border border-border bg-surface p-5 md:p-6">
          <legend className="px-2 font-mono text-xs uppercase tracking-[0.2em] text-primary">{s.title}</legend>
          <FormGrid fields={fields.filter((f) => s.names.includes(f.name))} draft={draft} setDraft={(u) => setDraft(u)} />
        </fieldset>
      ))}
      <div className="sticky bottom-4 flex items-center justify-end gap-3 rounded-sm border border-border bg-background/95 p-3 backdrop-blur">
        <span className="mr-auto font-mono text-xs text-muted-foreground">{dirty ? 'Unsaved changes' : 'All changes saved'}</span>
        <Button type="button" variant="outline" disabled={!dirty} onClick={() => setDraft(initial)}>
          Reset
        </Button>
        <Button type="submit">Save changes</Button>
      </div>
    </form>
  )
}

export function ProfileEditor() {
  return (
    <RecordEditor
      initial={profile as unknown as Draft}
      sections={[
        { title: 'Identity', names: ['name', 'title', 'location', 'yearsOfExperience', 'email'] },
        { title: 'Hero copy', names: ['headline', 'tagline', 'summary'] },
        { title: 'Availability', names: ['availableForOpportunities', 'availabilityNote'] },
      ]}
      fields={[
        { name: 'name', label: 'Full name', type: 'text', required: true, span: 'half' },
        { name: 'title', label: 'Professional title', type: 'text', required: true, span: 'half' },
        { name: 'location', label: 'Location', type: 'text', span: 'half' },
        { name: 'yearsOfExperience', label: 'Years of experience', type: 'number', span: 'half' },
        { name: 'email', label: 'Public email', type: 'email', required: true },
        { name: 'headline', label: 'Headline', type: 'text', required: true },
        { name: 'tagline', label: 'Tagline', type: 'textarea' },
        { name: 'summary', label: 'Summary', type: 'textarea' },
        { name: 'availableForOpportunities', label: 'Available for opportunities', type: 'switch', help: 'Controls the indicator in the hero.' },
        { name: 'availabilityNote', label: 'Availability note', type: 'text' },
      ]}
    />
  )
}

export function SettingsEditor() {
  return (
    <RecordEditor
      initial={siteSettings as unknown as Draft}
      sections={[
        { title: 'SEO', names: ['siteTitle', 'metaDescription'] },
        { title: 'Visibility', names: ['showAvailability', 'showContactForm', 'showPhone'] },
        { title: 'Theme', names: ['accentColor'] },
      ]}
      fields={[
        { name: 'siteTitle', label: 'Site title', type: 'text', required: true },
        { name: 'metaDescription', label: 'Meta description', type: 'textarea', help: 'Aim for 150–160 characters.' },
        { name: 'showAvailability', label: 'Show availability indicator', type: 'switch' },
        { name: 'showContactForm', label: 'Show contact form', type: 'switch' },
        { name: 'showPhone', label: 'Show phone number', type: 'switch', help: 'Off by default to keep your number private.' },
        { name: 'accentColor', label: 'Accent colour', type: 'text', help: 'Hex value used for the cobalt accent.', span: 'half' },
      ]}
    />
  )
}
