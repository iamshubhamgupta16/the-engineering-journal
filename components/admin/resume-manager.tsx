'use client'

import { useState } from 'react'
import { Download, FileText, Trash2, Upload } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { profile } from '@/lib/data/profile'
import { ConfirmDialog } from './confirm-dialog'

type ResumeFile = { name: string; size: string; uploaded: string; url: string | null }

export function ResumeManager() {
  const [current, setCurrent] = useState<ResumeFile | null>({
    name: profile.resumeUrl.split('/').pop() ?? 'resume.pdf',
    size: '2 pages',
    uploaded: 'Current',
    url: profile.resumeUrl,
  })
  const [confirm, setConfirm] = useState(false)

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.type !== 'application/pdf') {
      toast.error('Please upload a PDF file')
      return
    }
    setCurrent({ name: file.name, size: `${(file.size / 1024).toFixed(0)} KB`, uploaded: 'Just now (not persisted)', url: null })
    toast.success('Resume staged — storage will be wired up with the backend')
    e.target.value = ''
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <section aria-label="Current resume" className="flex flex-col gap-5 rounded-sm border border-border bg-surface p-6 lg:col-span-2">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Current file</p>
        {current ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex size-14 items-center justify-center rounded-sm border border-border bg-background">
              <FileText className="size-6 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-1 flex-col">
              <span className="font-medium">{current.name}</span>
              <span className="font-mono text-xs text-muted-foreground">{`${current.size} · ${current.uploaded}`}</span>
            </div>
            <div className="flex gap-2">
              {current.url && (
                <a
                  href={current.url}
                  download
                  className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2 text-sm font-medium hover:border-foreground/40"
                >
                  <Download className="size-4" aria-hidden="true" /> Download
                </a>
              )}
              <Button variant="ghost" size="icon" aria-label="Remove resume" className="text-destructive hover:text-destructive" onClick={() => setConfirm(true)}>
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-muted-foreground">No resume uploaded. The Download Resume buttons will be hidden.</p>
        )}
      </section>

      <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-sm border border-dashed border-border p-6 text-center transition-colors hover:border-primary focus-within:border-primary">
        <Upload className="size-6 text-primary" aria-hidden="true" />
        <span className="font-medium">Upload a new PDF</span>
        <span className="text-sm text-muted-foreground">Replaces the file linked across the site.</span>
        <input type="file" accept="application/pdf" className="sr-only" onChange={onFile} />
      </label>

      <ConfirmDialog
        open={confirm}
        onOpenChange={setConfirm}
        title="Remove resume?"
        description="Visitors will no longer be able to download your resume."
        confirmLabel="Remove"
        onConfirm={() => {
          setCurrent(null)
          setConfirm(false)
          toast.success('Resume removed')
        }}
      />
    </div>
  )
}
