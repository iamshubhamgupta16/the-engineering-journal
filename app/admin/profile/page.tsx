import type { Metadata } from 'next'
import { ProfileEditor } from '@/components/admin/record-editor'
import { PageHeader } from '@/components/admin/page-header'

export const metadata: Metadata = { title: 'Profile' }

export default function Page() {
  return (
    <>
      <PageHeader code="01 / Profile" title="Profile" description="Name, headline and availability shown in the hero and about sections." />
      <ProfileEditor />
    </>
  )
}
