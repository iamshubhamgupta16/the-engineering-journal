import Link from 'next/link'
import { ArrowUpRight, CircleAlert, CircleCheck } from 'lucide-react'
import { PageHeader } from '@/components/admin/page-header'
import { getPortfolioContent } from '@/lib/content'

export default async function AdminOverview() {
  const c = await getPortfolioContent()

  const counts = [
    { label: 'Roles', value: c.experiences.length, href: '/admin/experience' },
    { label: 'Projects', value: c.projects.length, href: '/admin/projects' },
    { label: 'Skill groups', value: c.skillGroups.length, href: '/admin/skills' },
    { label: 'Skills listed', value: c.skillGroups.reduce((n, g) => n + g.skills.length, 0), href: '/admin/skills' },
    { label: 'Degrees', value: c.education.length, href: '/admin/education' },
    { label: 'Credentials', value: c.certifications.length, href: '/admin/certifications' },
  ]

  const checks = [
    { ok: Boolean(c.profile.photoUrl), label: 'Profile photo uploaded', href: '/admin/profile' },
    { ok: !c.socialLinks.some((s) => s.url.includes('your-handle')), label: 'LinkedIn & GitHub URLs set to real profiles', href: '/admin/social' },
    { ok: c.projects.some((p) => p.liveUrl || p.repoUrl), label: 'At least one project has a public link', href: '/admin/projects' },
    { ok: Boolean(c.profile.resumeUrl), label: 'Resume PDF available', href: '/admin/resume' },
    { ok: !c.settings.showPhone, label: 'Phone number kept private', href: '/admin/settings' },
  ]

  return (
    <>
      <PageHeader
        code="00 / Overview"
        title={`Good to see you, ${c.profile.name.split(' ')[0]}.`}
        description="A snapshot of what the public journal currently publishes. Everything here runs on mock data until the database is connected."
        actions={
          <Link href="/" className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2 text-sm hover:border-foreground/40">
            View site <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />

      <section aria-label="Content counts" className="grid grid-cols-2 border-l border-t border-border md:grid-cols-3 lg:grid-cols-6">
        {counts.map((item) => (
          <Link key={item.label} href={item.href} className="group flex flex-col gap-3 border-b border-r border-border p-5 transition-colors hover:bg-surface">
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{item.label}</span>
            <span className="text-3xl font-semibold tabular-nums group-hover:text-primary">{item.value}</span>
          </Link>
        ))}
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <section aria-labelledby="health-title" className="flex flex-col gap-4 rounded-sm border border-border bg-surface p-6 lg:col-span-3">
          <h2 id="health-title" className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Content health</h2>
          <ul className="flex flex-col">
            {checks.map((check) => (
              <li key={check.label} className="flex items-center gap-3 border-b border-border py-3 last:border-b-0">
                {check.ok ? (
                  <CircleCheck className="size-4 shrink-0 text-primary" aria-label="Done" />
                ) : (
                  <CircleAlert className="size-4 shrink-0 text-destructive" aria-label="Needs attention" />
                )}
                <span className="flex-1 text-sm">{check.label}</span>
                {!check.ok && (
                  <Link href={check.href} className="font-mono text-xs text-primary underline-offset-4 hover:underline">
                    Fix
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="status-title" className="flex flex-col gap-4 rounded-sm border border-border p-6 lg:col-span-2">
          <h2 id="status-title" className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Public status</h2>
          <dl className="flex flex-col">
            {[
              ['Availability', c.profile.availableForOpportunities && c.settings.showAvailability ? 'Open to opportunities' : 'Hidden'],
              ['Contact form', c.settings.showContactForm ? 'Enabled' : 'Disabled'],
              ['Featured projects', String(c.projects.filter((p) => p.featured).length)],
              ['Latest role', c.experiences[0]?.company ?? '—'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-4 border-b border-border py-3 last:border-b-0">
                <dt className="text-sm text-muted-foreground">{k}</dt>
                <dd className="text-right text-sm font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  )
}
