import type { Metadata } from 'next'
import { EducationManager } from '@/components/admin/managers'
import { PageHeader } from '@/components/admin/page-header'

export const metadata: Metadata = { title: 'Education' }

export default function Page() {
  return (
    <>
      <PageHeader code="05 / Education" title="Education" description="Degrees listed in the education section." />
      <EducationManager />
    </>
  )
}
