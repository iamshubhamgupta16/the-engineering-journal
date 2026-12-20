'use client'

import { useMemo, useState } from 'react'
import { Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cleanDraft, type Draft, type FieldDef, FormGrid } from './form-fields'
import { ConfirmDialog } from './confirm-dialog'

export type Column<T> = {
  key: string
  header: string
  render: (row: T) => React.ReactNode
  className?: string
}

// Mock-data CRUD: state lives in memory until Prisma-backed server actions replace these handlers.
export function ResourceManager<T extends { id: string }>({
  singular,
  initialRows,
  columns,
  fields,
  emptyRow,
  searchKeys,
  rowLabel,
}: {
  singular: string
  initialRows: T[]
  columns: Column<T>[]
  fields: FieldDef[]
  emptyRow: Omit<T, 'id'>
  searchKeys: (keyof T)[]
  rowLabel: (row: T) => string
}) {
  const [rows, setRows] = useState<T[]>(initialRows)
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<{ mode: 'create' | 'edit'; draft: Draft } | null>(null)
  const [pendingDelete, setPendingDelete] = useState<T | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((r) => searchKeys.some((k) => String(r[k] ?? '').toLowerCase().includes(q)))
  }, [rows, query, searchKeys])

  function save(e: React.FormEvent) {
    e.preventDefault()
    if (!editing) return
    const draft = cleanDraft(fields, editing.draft) as unknown as T
    if (editing.mode === 'create') {
      setRows((r) => [...r, { ...draft, id: `${singular.toLowerCase().replace(/\s+/g, '-')}-${crypto.randomUUID().slice(0, 8)}` }])
      toast.success(`${singular} added`)
    } else {
      setRows((r) => r.map((row) => (row.id === draft.id ? draft : row)))
      toast.success(`${singular} updated`)
    }
    setEditing(null)
  }

  function confirmDelete() {
    if (!pendingDelete) return
    setRows((r) => r.filter((row) => row.id !== pendingDelete.id))
    toast.success(`${singular} deleted`)
    setPendingDelete(null)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${singular.toLowerCase()}s`}
            aria-label={`Search ${singular.toLowerCase()}s`}
            className="h-10 pl-9"
          />
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-muted-foreground">{`${filtered.length} of ${rows.length}`}</span>
          <Button onClick={() => setEditing({ mode: 'create', draft: { ...emptyRow } as Draft })}>
            <Plus aria-hidden="true" /> Add {singular.toLowerCase()}
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-sm border border-border bg-surface">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {columns.map((c) => (
                <TableHead key={c.key} className={`font-mono text-xs uppercase tracking-wider ${c.className ?? ''}`}>
                  {c.header}
                </TableHead>
              ))}
              <TableHead className="w-24 text-right font-mono text-xs uppercase tracking-wider">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length + 1} className="py-12 text-center text-muted-foreground">
                  {rows.length === 0 ? `No ${singular.toLowerCase()}s yet.` : 'No results match your search.'}
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((row) => (
                <TableRow key={row.id}>
                  {columns.map((c) => (
                    <TableCell key={c.key} className={c.className}>
                      {c.render(row)}
                    </TableCell>
                  ))}
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Edit ${rowLabel(row)}`}
                        onClick={() => setEditing({ mode: 'edit', draft: { ...row } as Draft })}
                      >
                        <Pencil aria-hidden="true" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete ${rowLabel(row)}`}
                        className="text-destructive hover:text-destructive"
                        onClick={() => setPendingDelete(row)}
                      >
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          {editing && (
            <form onSubmit={save} className="flex flex-col gap-6">
              <DialogHeader>
                <DialogTitle>{editing.mode === 'create' ? `Add ${singular.toLowerCase()}` : `Edit ${singular.toLowerCase()}`}</DialogTitle>
                <DialogDescription>Changes are held in memory until the database is connected.</DialogDescription>
              </DialogHeader>
              <FormGrid
                fields={fields}
                draft={editing.draft}
                setDraft={(updater) => setEditing((e) => (e ? { ...e, draft: updater(e.draft) } : e))}
              />
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
                <Button type="submit">{editing.mode === 'create' ? 'Add' : 'Save changes'}</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={pendingDelete !== null}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title={`Delete ${singular.toLowerCase()}?`}
        description={pendingDelete ? `"${rowLabel(pendingDelete)}" will be removed. This can't be undone.` : ''}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
