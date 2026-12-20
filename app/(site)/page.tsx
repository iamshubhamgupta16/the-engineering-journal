import { getPortfolioContent } from '@/lib/content'
import { About } from '@/components/site/about'
import { Contact } from '@/components/site/contact'
import { CursorEffects } from '@/components/site/cursor-effects'
import { Education } from '@/components/site/education'
import { Experience } from '@/components/site/experience'
import { Hero } from '@/components/site/hero'
import { Overview } from '@/components/site/overview'
import { Projects } from '@/components/site/projects'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteNav } from '@/components/site/site-nav'
import { Skills } from '@/components/site/skills'

export default async function HomePage() {
  const content = await getPortfolioContent()
  const { profile, settings, socialLinks } = content

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    description: profile.summary,
    sameAs: socialLinks.map((s) => s.url),
    alumniOf: content.education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institution })),
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteNav resumeUrl={profile.resumeUrl} />
      <main id="main">
        <Hero profile={profile} socialLinks={socialLinks} showAvailability={settings.showAvailability} />
        <Overview years={profile.yearsOfExperience} focusAreas={content.focusAreas} clients={content.clients} />
        <About profile={profile} />
        <Experience experiences={content.experiences} />
        <Projects projects={content.projects} />
        <Skills groups={content.skillGroups} />
        <Education education={content.education} certifications={content.certifications} />
        <Contact profile={profile} socialLinks={socialLinks} showForm={settings.showContactForm} />
      </main>
      <SiteFooter name={profile.name} />
      <div aria-hidden="true" className="h-24 lg:hidden" />
      <CursorEffects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
    </>
  )
}
