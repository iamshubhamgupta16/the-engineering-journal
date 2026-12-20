import 'server-only'
import { experiences, projects, skillGroups } from '@/lib/data/career'
import {
  certifications,
  clients,
  education,
  focusAreas,
  profile,
  siteSettings,
  socialLinks,
} from '@/lib/data/profile'

// Data-access layer: every page reads through these functions.
// When PostgreSQL + Prisma land, swap each body for a prisma query — callers stay unchanged.

const byOrder = <T extends { order: number }>(items: T[]) => [...items].sort((a, b) => a.order - b.order)

export async function getPortfolioContent() {
  return {
    profile,
    clients,
    focusAreas,
    experiences: byOrder(experiences),
    skillGroups: byOrder(skillGroups),
    projects: byOrder(projects),
    education: byOrder(education),
    certifications,
    socialLinks: socialLinks.filter((link) => link.visible),
    settings: siteSettings,
  }
}

export type PortfolioContent = Awaited<ReturnType<typeof getPortfolioContent>>
