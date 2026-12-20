import type { Metadata } from 'next'
import { SkillsManager } from '@/components/admin/managers'
import { PageHeader } from '@/components/admin/page-header'

export const metadata: Metadata = { title: 'Skills' }

export default function Page() {
  return (
    <>
      <PageHeader code="03 / Skills" title="Skills" description="Skill groups rendered as the layered toolkit index." />
      <SkillsManager />
    </>
  )
}
