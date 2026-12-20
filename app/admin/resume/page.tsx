import type { Metadata } from 'next'
import { ResumeManager } from '@/components/admin/resume-manager'
import { PageHeader } from '@/components/admin/page-header'

export const metadata: Metadata = { title: 'Resume' }

export default function Page() {
  return (
    <>
      <PageHeader code="08 / Resume" title="Resume" description="The PDF behind every Download Resume button." />
      <ResumeManager />
    </>
  )
}
