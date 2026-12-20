import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/types'
import { cn } from '@/lib/utils'
import { Github } from './brand-icons'
import { ProjectMockup } from './project-mockup'
import { Reveal, SectionHeader, Tag } from './primitives'

function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.repoUrl) {
    return (
      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
        {project.kind === 'Professional' ? 'Client work · private codebase' : 'Links available on request'}
      </p>
    )
  }
  return (
    <div className="flex flex-wrap gap-3">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/85"
        >
          Live Demo <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2 text-sm font-medium hover:border-foreground/40"
        >
          <Github className="size-4" /> GitHub
        </a>
      )}
    </div>
  )
}

function FeaturedProject({ project, index, reverse }: { project: Project; index: number; reverse: boolean }) {
  return (
    <article className="grid grid-cols-12 items-center gap-x-6 gap-y-8 border-t border-border py-14 md:py-20">
      <Reveal className={cn('col-span-12 lg:col-span-7', reverse && 'lg:order-2')}>
        <ProjectMockup slug={project.slug} />
      </Reveal>
      <Reveal delay={0.1} className="col-span-12 flex flex-col gap-6 lg:col-span-5">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
          <span className="text-primary">{`Case ${String(index + 1).padStart(2, '0')}`}</span>
          <span aria-hidden="true">·</span>
          <span>{project.kind}</span>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-4xl font-semibold tracking-tight md:text-5xl">{project.name}</h3>
          <p className="text-lg text-primary">{project.subtitle}</p>
        </div>
        <p className="text-pretty leading-relaxed text-muted-foreground">{project.description}</p>
        <ul className="flex flex-col border-t border-border">
          {project.highlights.map((h) => (
            <li key={h} className="border-b border-border py-2.5 text-sm">
              {h}
            </li>
          ))}
        </ul>
        {project.stack.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {project.stack.map((s) => (
              <li key={s}>
                <Tag>{s}</Tag>
              </li>
            ))}
          </ul>
        )}
        <ProjectLinks project={project} />
      </Reveal>
    </article>
  )
}

function CompactProject({ project, delay }: { project: Project; delay: number }) {
  return (
    <Reveal delay={delay}>
      <article className="flex h-full flex-col gap-5 border-t border-border pt-6">
        <ProjectMockup slug={project.slug} className="p-4 md:p-5" />
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted-foreground">
          <span>{project.kind}</span>
          {project.stack.length > 0 && <span>{project.stack.join(' · ')}</span>}
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="text-2xl font-semibold tracking-tight">{project.name}</h3>
          <p className="text-primary">{project.subtitle}</p>
        </div>
        <p className="flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <ul className="flex flex-wrap gap-2">
          {project.highlights.map((h) => (
            <li key={h}>
              <Tag>{h}</Tag>
            </li>
          ))}
        </ul>
        <ProjectLinks project={project} />
      </article>
    </Reveal>
  )
}

export function Projects({ projects }: { projects: Project[] }) {
  const featured = projects.filter((p) => p.featured)
  const more = projects.filter((p) => !p.featured)

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeader chapter="03" label="Selected work" title={<span id="projects-title">Systems built for real operations.</span>} />

      <div className="mt-16">
        {featured.map((project, i) => (
          <FeaturedProject key={project.id} project={project} index={i} reverse={i % 2 === 1} />
        ))}
      </div>

      {more.length > 0 && (
        <div className="mt-10 flex flex-col gap-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Also in the archive</p>
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
            {more.map((project, i) => (
              <CompactProject key={project.id} project={project} delay={i * 0.08} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
