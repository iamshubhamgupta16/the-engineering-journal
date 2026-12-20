import type { Metadata } from 'next'
import { CertificationsManager } from '@/components/admin/managers'
import { PageHeader } from '@/components/admin/page-header'

export const metadata: Metadata = { title: 'Certifications' }

export default function Page() {
  return (
    <>
      <PageHeader code="06 / Certifications" title="Certifications" description="Research papers and certifications." />
      <CertificationsManager />
    </>
  )
}
