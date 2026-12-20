'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

export type FieldType = 'text' | 'email' | 'url' | 'number' | 'textarea' | 'list' | 'select' | 'switch'

export type FieldDef = {
  name: string
  label: string
  type: FieldType
  required?: boolean
  placeholder?: string
  help?: string
  options?: string[]
  span?: 'full' | 'half'
}

export type Draft = Record<string, unknown>

function toListText(value: unknown) {
  return Array.isArray(value) ? value.join('\n') : ''
}

export function FormField({
  field,
  value,
  onChange,
}: {
  field: FieldDef
  value: unknown
  onChange: (value: unknown) => void
}) {
  const id = `field-${field.name}`
  const labelEl = (
    <Label htmlFor={id} className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
      {field.label}
      {field.required && <span className="text-primary"> *</span>}
    </Label>
  )
  const help = field.help && <p className="text-xs leading-relaxed text-muted-foreground">{field.help}</p>
  const wrapper = cn('flex flex-col gap-2', field.span !== 'half' && 'sm:col-span-2')

  if (field.type === 'switch') {
    return (
      <div className={cn(wrapper, 'flex-row items-center justify-between gap-4 rounded-sm border border-border p-4')}>
        <div className="flex flex-col gap-1">
          {labelEl}
          {help}
        </div>
        <Switch id={id} checked={Boolean(value)} onCheckedChange={onChange} />
      </div>
    )
  }

  if (field.type === 'select') {
    return (
      <div className={wrapper}>
        {labelEl}
        <Select value={String(value ?? '')} onValueChange={onChange}>
          <SelectTrigger id={id} className="h-10 w-full">
            <SelectValue placeholder={field.placeholder ?? 'Select'} />
          </SelectTrigger>
          <SelectContent>
            {field.options?.map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {help}
      </div>
    )
  }

  if (field.type === 'textarea' || field.type === 'list') {
    return (
      <div className={wrapper}>
        {labelEl}
        <Textarea
          id={id}
          required={field.required}
          placeholder={field.placeholder ?? (field.type === 'list' ? 'One item per line' : undefined)}
          rows={field.type === 'list' ? 4 : 3}
          value={field.type === 'list' ? toListText(value) : String(value ?? '')}
          onChange={(e) =>
            onChange(
              field.type === 'list'
                ? e.target.value.split('\n').map((s) => s.trimStart()).filter((s, i, arr) => s || i === arr.length - 1)
                : e.target.value,
            )
          }
        />
        {help ?? (field.type === 'list' && <p className="text-xs text-muted-foreground">One item per line.</p>)}
      </div>
    )
  }

  return (
    <div className={wrapper}>
      {labelEl}
      <Input
        id={id}
        type={field.type}
        required={field.required}
        placeholder={field.placeholder}
        className="h-10"
        value={value === null || value === undefined ? '' : String(value)}
        onChange={(e) => onChange(field.type === 'number' ? Number(e.target.value) : e.target.value)}
      />
      {help}
    </div>
  )
}

export function FormGrid({
  fields,
  draft,
  setDraft,
}: {
  fields: FieldDef[]
  draft: Draft
  setDraft: (updater: (d: Draft) => Draft) => void
}) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {fields.map((field) => (
        <FormField
          key={field.name}
          field={field}
          value={draft[field.name]}
          onChange={(v) => setDraft((d) => ({ ...d, [field.name]: v }))}
        />
      ))}
    </div>
  )
}

export function cleanDraft(fields: FieldDef[], draft: Draft): Draft {
  const out: Draft = { ...draft }
  for (const f of fields) {
    const v = out[f.name]
    if (f.type === 'list' && Array.isArray(v)) out[f.name] = v.map((s) => String(s).trim()).filter(Boolean)
    else if ((f.type === 'url' || f.type === 'text') && typeof v === 'string') out[f.name] = v.trim() === '' && !f.required ? null : v.trim()
  }
  return out
}
