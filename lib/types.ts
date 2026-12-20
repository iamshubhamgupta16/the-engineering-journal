// Shapes mirror the planned Prisma models so mock data can be swapped for DB queries 1:1.

export type Profile = {
  name: string
  title: string
  headline: string
  tagline: string
  summary: string
  yearsOfExperience: number
  location: string
  email: string
  photoUrl: string | null
  resumeUrl: string
  availableForOpportunities: boolean
  availabilityNote: string
}

export type Experience = {
  id: string
  company: string
  role: string
  startDate: string
  endDate: string
  location?: string
  summary: string
  highlights: string[]
  stack: string[]
  order: number
}

export type SkillGroup = {
  id: string
  category: string
  code: string
  description: string
  skills: string[]
  order: number
}

export type ProjectKind = 'Professional' | 'Personal'

export type Project = {
  id: string
  slug: string
  name: string
  subtitle: string
  kind: ProjectKind
  description: string
  highlights: string[]
  stack: string[]
  liveUrl: string | null
  repoUrl: string | null
  featured: boolean
  order: number
}

export type Education = {
  id: string
  degree: string
  field: string
  institution: string
  location: string
  year: string
  order: number
}

export type Certification = {
  id: string
  title: string
  issuer: string
  type: 'Research' | 'Certification'
  year: string | null
  url: string | null
}

export type SocialLink = {
  id: string
  platform: string
  label: string
  url: string
  visible: boolean
}

export type SiteSettings = {
  siteTitle: string
  metaDescription: string
  showAvailability: boolean
  showContactForm: boolean
  showPhone: boolean
  accentColor: string
}
