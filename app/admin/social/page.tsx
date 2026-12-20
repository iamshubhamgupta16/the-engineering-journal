import type { Metadata } from 'next'
import { SocialManager } from '@/components/admin/managers'
import { PageHeader } from '@/components/admin/page-header'

export const metadata: Metadata = { title: 'Social links' }

export default function Page() {
  return (
    <>
      <PageHeader code="07 / Social" title="Social links" description="Profiles linked from the hero and contact sections." />
      <SocialManager />
    </>
  )
}
