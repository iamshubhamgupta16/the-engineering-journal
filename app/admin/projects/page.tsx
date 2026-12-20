import type { Metadata } from 'next'
import { ProjectsManager } from '@/components/admin/managers'
import { PageHeader } from '@/components/admin/page-header'

export const metadata: Metadata = { title: 'Projects' }

export default function Page() {
  return (
    <>
      <PageHeader code="04 / Projects" title="Projects" description="Case studies and personal projects. Only add links that actually exist." />
      <ProjectsManager />
    </>
  )
}
