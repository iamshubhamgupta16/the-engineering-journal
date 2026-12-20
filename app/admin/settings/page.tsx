import type { Metadata } from 'next'
import { SettingsEditor } from '@/components/admin/record-editor'
import { PageHeader } from '@/components/admin/page-header'

export const metadata: Metadata = { title: 'Website settings' }

export default function Page() {
  return (
    <>
      <PageHeader code="09 / Settings" title="Website settings" description="SEO metadata and public visibility toggles." />
      <SettingsEditor />
    </>
  )
}
