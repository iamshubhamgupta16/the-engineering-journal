import { ArrowUpRight, Download, Mail } from 'lucide-react'
import type { Profile, SocialLink } from '@/lib/types'
import { Github, Linkedin } from './brand-icons'
import { ContactForm } from './contact-form'
import { Reveal } from './primitives'

const ICONS: Record<string, (p: { className?: string }) => React.ReactElement> = { LinkedIn: Linkedin, GitHub: Github }

export function Contact({
  profile,
  socialLinks,
  showForm,
}: {
  profile: Profile
  socialLinks: SocialLink[]
  showForm: boolean
}) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <Reveal className="flex flex-col gap-8">
        <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="text-primary">§ 06</span>
          <span className="h-px flex-1 bg-rule" aria-hidden="true" />
          <span>Contact</span>
        </div>
        <h2 id="contact-title" className="max-w-5xl text-balance text-5xl font-semibold leading-[0.95] tracking-tight md:text-8xl">
          Have an interesting problem to solve<span className="text-primary">?</span>
        </h2>
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          I&apos;m always interested in discussing interesting engineering challenges, building scalable products and
          exploring new opportunities.
        </p>
      </Reveal>

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-12">
        <Reveal delay={0.1} className="col-span-12 flex flex-col lg:col-span-5">
          <a
            href={`mailto:${profile.email}`}
            className="group flex items-center justify-between gap-4 border-t border-border py-6"
          >
            <span className="flex items-center gap-4">
              <Mail className="size-5 text-primary" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Email</span>
                <span className="break-all text-lg font-medium">{profile.email}</span>
              </span>
            </span>
            <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden="true" />
          </a>
          {socialLinks.map((link) => {
            const Icon = ICONS[link.platform]
            return (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 border-t border-border py-6"
              >
                <span className="flex items-center gap-4">
                  {Icon ? <Icon className="size-5 text-primary" /> : <ArrowUpRight className="size-5 text-primary" />}
                  <span className="flex flex-col">
                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{link.platform}</span>
                    <span className="text-lg font-medium">{link.label}</span>
                  </span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden="true" />
              </a>
            )
          })}
          <a
            href={profile.resumeUrl}
            download
            className="group flex items-center justify-between gap-4 border-y border-border py-6"
          >
            <span className="flex items-center gap-4">
              <Download className="size-5 text-primary" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Resume</span>
                <span className="text-lg font-medium">Download PDF</span>
              </span>
            </span>
            <ArrowUpRight className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          </a>
        </Reveal>

        {showForm && (
          <Reveal delay={0.15} className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div className="rounded-sm border border-border bg-surface p-6 md:p-8">
              <ContactForm email={profile.email} />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
