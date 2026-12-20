import type { Profile } from '@/lib/types'
import { Portrait } from './portrait'
import { Reveal, SectionHeader } from './primitives'

const COMPETENCIES = [
  { term: 'Enterprise applications', detail: 'Fuel compliance, ordering, POS and warehouse platforms for large brands.' },
  { term: 'Frontend architecture', detail: 'React.js, Next.js and Vue.js systems built to scale with teams.' },
  { term: 'Backend APIs', detail: 'Node.js, Express.js, REST and GraphQL services.' },
  { term: 'Cloud integration', detail: 'AWS, Azure DevOps and Firebase in the delivery path.' },
  { term: 'Mobile applications', detail: 'Cross-platform apps, including SQLite-backed offline workflows.' },
  { term: 'AI-assisted development', detail: 'OpenAI Codex and Claude woven into everyday engineering.' },
]

export function About({ profile }: { profile: Profile }) {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeader chapter="01" label="About" title={<span id="about-title">From writing interfaces to owning the whole stack.</span>} />

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-12">
        <Reveal className="col-span-12 md:col-span-4">
          <Portrait
            photoUrl={profile.photoUrl}
            name={profile.name}
            caption={`Fig. 2 — Based in ${profile.location}`}
            className="max-w-xs"
          />
        </Reveal>

        <Reveal delay={0.1} className="col-span-12 flex flex-col gap-6 text-lg leading-relaxed text-muted-foreground md:col-span-8 lg:col-span-7">
          <p className="text-pretty text-2xl leading-snug text-foreground">
            I&apos;m {profile.name}, a {profile.title.toLowerCase()} with roughly {profile.yearsOfExperience} years of
            experience designing, developing and delivering scalable full-stack web and cross-platform mobile
            applications.
          </p>
          <p className="text-pretty">
            My career began at Mind Inventory as a junior engineer, moved through warehouse and marketplace tooling at
            FirstCry.com and MERN-stack ordering platforms at Food Market Hub, and today centres on full-stack ownership
            of TitanCloud — an enterprise fuel management and compliance platform — at TruPellie Software.
          </p>
          <p className="text-pretty">
            Along the way I&apos;ve worked on products used by brands such as 7-Eleven, Circle K, BP, KFC, Pizza Hut,
            Amazon and Flipkart, and complemented engineering with an MBA in Business Analytics.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="col-span-12 md:col-span-8 md:col-start-5 lg:col-span-8 lg:col-start-5">
          <dl className="grid grid-cols-1 border-t border-border sm:grid-cols-2">
            {COMPETENCIES.map((item) => (
              <div key={item.term} className="flex flex-col gap-2 border-b border-border py-6 sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                <dt className="font-mono text-xs uppercase tracking-wider text-primary">{item.term}</dt>
                <dd className="text-base leading-relaxed text-muted-foreground">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
