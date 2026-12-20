'use client'

import { Badge } from '@/components/ui/badge'
import { certifications, education, socialLinks } from '@/lib/data/profile'
import { experiences, projects, skillGroups } from '@/lib/data/career'
import type { Certification, Education, Experience, Project, SkillGroup, SocialLink } from '@/lib/types'
import { ResourceManager } from './resource-manager'

function Primary({ title, sub }: { title: string; sub?: string | null }) {
  return (
    <div className="flex flex-col">
      <span className="font-medium">{title}</span>
      {sub && <span className="text-xs text-muted-foreground">{sub}</span>}
    </div>
  )
}

function Mono({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-xs text-muted-foreground">{children}</span>
}

function Chips({ items, max = 3 }: { items: string[]; max?: number }) {
  return (
    <div className="flex flex-wrap gap-1">
      {items.slice(0, max).map((s) => (
        <Badge key={s} variant="secondary" className="font-mono text-[10px]">
          {s}
        </Badge>
      ))}
      {items.length > max && <Mono>{`+${items.length - max}`}</Mono>}
    </div>
  )
}

export function ExperienceManager() {
  return (
    <ResourceManager<Experience>
      singular="Role"
      initialRows={experiences}
      searchKeys={['company', 'role']}
      rowLabel={(r) => `${r.role} at ${r.company}`}
      emptyRow={{ company: '', role: '', startDate: '', endDate: 'Present', summary: '', highlights: [], stack: [], order: experiences.length + 1 }}
      columns={[
        { key: 'company', header: 'Company', render: (r) => <Primary title={r.company} sub={r.role} /> },
        { key: 'period', header: 'Period', render: (r) => <Mono>{`${r.startDate} — ${r.endDate}`}</Mono>, className: 'hidden md:table-cell' },
        { key: 'stack', header: 'Stack', render: (r) => <Chips items={r.stack} />, className: 'hidden lg:table-cell' },
      ]}
      fields={[
        { name: 'company', label: 'Company', type: 'text', required: true, span: 'half' },
        { name: 'role', label: 'Role', type: 'text', required: true, span: 'half' },
        { name: 'startDate', label: 'Start', type: 'text', required: true, placeholder: 'Aug 2024', span: 'half' },
        { name: 'endDate', label: 'End', type: 'text', required: true, placeholder: 'Present', span: 'half' },
        { name: 'summary', label: 'Summary', type: 'textarea', required: true },
        { name: 'highlights', label: 'Responsibilities', type: 'list' },
        { name: 'stack', label: 'Technologies', type: 'list' },
      ]}
    />
  )
}

export function SkillsManager() {
  return (
    <ResourceManager<SkillGroup>
      singular="Skill group"
      initialRows={skillGroups}
      searchKeys={['category', 'description']}
      rowLabel={(r) => r.category}
      emptyRow={{ category: '', code: '', description: '', skills: [], order: skillGroups.length + 1 }}
      columns={[
        { key: 'code', header: 'Code', render: (r) => <Mono>{`[${r.code}]`}</Mono>, className: 'w-20' },
        { key: 'category', header: 'Category', render: (r) => <Primary title={r.category} sub={r.description} /> },
        { key: 'skills', header: 'Skills', render: (r) => <Chips items={r.skills} max={4} />, className: 'hidden md:table-cell' },
      ]}
      fields={[
        { name: 'category', label: 'Category', type: 'text', required: true, span: 'half' },
        { name: 'code', label: 'Short code', type: 'text', required: true, placeholder: 'FE', span: 'half' },
        { name: 'description', label: 'Description', type: 'text' },
        { name: 'skills', label: 'Skills', type: 'list', required: true },
      ]}
    />
  )
}

export function ProjectsManager() {
  return (
    <ResourceManager<Project>
      singular="Project"
      initialRows={projects}
      searchKeys={['name', 'subtitle', 'kind']}
      rowLabel={(r) => r.name}
      emptyRow={{ slug: '', name: '', subtitle: '', kind: 'Personal', description: '', highlights: [], stack: [], liveUrl: null, repoUrl: null, featured: false, order: projects.length + 1 }}
      columns={[
        { key: 'name', header: 'Project', render: (r) => <Primary title={r.name} sub={r.subtitle} /> },
        { key: 'kind', header: 'Type', render: (r) => <Badge variant={r.kind === 'Professional' ? 'default' : 'secondary'}>{r.kind}</Badge>, className: 'hidden sm:table-cell' },
        { key: 'featured', header: 'Featured', render: (r) => <Mono>{r.featured ? 'Yes' : '—'}</Mono>, className: 'hidden md:table-cell' },
        { key: 'links', header: 'Links', render: (r) => <Mono>{[r.liveUrl && 'Live', r.repoUrl && 'Repo'].filter(Boolean).join(' · ') || 'None'}</Mono>, className: 'hidden lg:table-cell' },
      ]}
      fields={[
        { name: 'name', label: 'Name', type: 'text', required: true, span: 'half' },
        { name: 'slug', label: 'Slug', type: 'text', required: true, span: 'half' },
        { name: 'subtitle', label: 'Subtitle', type: 'text', required: true },
        { name: 'kind', label: 'Type', type: 'select', options: ['Professional', 'Personal'], span: 'half' },
        { name: 'featured', label: 'Featured', type: 'switch', help: 'Show as a large case study.', span: 'half' },
        { name: 'description', label: 'Description', type: 'textarea', required: true },
        { name: 'highlights', label: 'Highlights', type: 'list' },
        { name: 'stack', label: 'Technologies', type: 'list' },
        { name: 'liveUrl', label: 'Live demo URL', type: 'url', span: 'half' },
        { name: 'repoUrl', label: 'GitHub URL', type: 'url', span: 'half' },
      ]}
    />
  )
}

export function EducationManager() {
  return (
    <ResourceManager<Education>
      singular="Degree"
      initialRows={education}
      searchKeys={['degree', 'field', 'institution']}
      rowLabel={(r) => `${r.degree} ${r.field}`}
      emptyRow={{ degree: '', field: '', institution: '', location: '', year: '', order: education.length + 1 }}
      columns={[
        { key: 'degree', header: 'Degree', render: (r) => <Primary title={`${r.degree} — ${r.field}`} sub={r.institution} /> },
        { key: 'location', header: 'Location', render: (r) => <Mono>{r.location}</Mono>, className: 'hidden md:table-cell' },
        { key: 'year', header: 'Year', render: (r) => <Mono>{r.year}</Mono> },
      ]}
      fields={[
        { name: 'degree', label: 'Degree', type: 'text', required: true, span: 'half' },
        { name: 'field', label: 'Field', type: 'text', required: true, span: 'half' },
        { name: 'institution', label: 'Institution', type: 'text', required: true },
        { name: 'location', label: 'Location', type: 'text', span: 'half' },
        { name: 'year', label: 'Year', type: 'text', required: true, span: 'half' },
      ]}
    />
  )
}

export function CertificationsManager() {
  return (
    <ResourceManager<Certification>
      singular="Credential"
      initialRows={certifications}
      searchKeys={['title', 'issuer']}
      rowLabel={(r) => r.title}
      emptyRow={{ title: '', issuer: '', type: 'Certification', year: null, url: null }}
      columns={[
        { key: 'title', header: 'Title', render: (r) => <Primary title={r.title} sub={r.issuer} /> },
        { key: 'type', header: 'Type', render: (r) => <Badge variant="secondary">{r.type}</Badge> },
        { key: 'year', header: 'Year', render: (r) => <Mono>{r.year ?? '—'}</Mono>, className: 'hidden sm:table-cell' },
      ]}
      fields={[
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'issuer', label: 'Issuer', type: 'text', required: true, span: 'half' },
        { name: 'type', label: 'Type', type: 'select', options: ['Research', 'Certification'], span: 'half' },
        { name: 'year', label: 'Year', type: 'text', span: 'half' },
        { name: 'url', label: 'Credential URL', type: 'url', span: 'half' },
      ]}
    />
  )
}

export function SocialManager() {
  return (
    <ResourceManager<SocialLink>
      singular="Link"
      initialRows={socialLinks}
      searchKeys={['platform', 'label']}
      rowLabel={(r) => r.platform}
      emptyRow={{ platform: '', label: '', url: '', visible: true }}
      columns={[
        { key: 'platform', header: 'Platform', render: (r) => <Primary title={r.platform} sub={r.label} /> },
        { key: 'url', header: 'URL', render: (r) => <Mono>{r.url}</Mono>, className: 'hidden md:table-cell' },
        { key: 'visible', header: 'Visible', render: (r) => <Badge variant={r.visible ? 'default' : 'secondary'}>{r.visible ? 'Shown' : 'Hidden'}</Badge> },
      ]}
      fields={[
        { name: 'platform', label: 'Platform', type: 'text', required: true, span: 'half' },
        { name: 'label', label: 'Display label', type: 'text', required: true, span: 'half' },
        { name: 'url', label: 'URL', type: 'url', required: true },
        { name: 'visible', label: 'Show on public site', type: 'switch' },
      ]}
    />
  )
}
