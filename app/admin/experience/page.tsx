import type { Metadata } from 'next'
import { ExperienceManager } from '@/components/admin/managers'
import { PageHeader } from '@/components/admin/page-header'

export const metadata: Metadata = { title: 'Experience' }

export default function Page() {
  return (
    <>
      <PageHeader code="02 / Experience" title="Experience" description="Roles in the career timeline, most recent first." />
      <ExperienceManager />
    </>
  )
}
