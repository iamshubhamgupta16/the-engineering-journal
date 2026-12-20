import type { Certification, Education as EducationType } from '@/lib/types'
import { Reveal, SectionHeader } from './primitives'

export function Education({ education, certifications }: { education: EducationType[]; certifications: Certification[] }) {
  return (
    <section aria-labelledby="education-title" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeader chapter="05" label="Education & research" title={<span id="education-title">Engineering, with a head for business.</span>} />

        <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 flex flex-col lg:col-span-8">
            {education.map((edu, i) => (
              <Reveal key={edu.id} delay={i * 0.05}>
                <div className="grid grid-cols-12 gap-x-6 gap-y-2 border-t border-border py-8">
                  <span className="col-span-12 font-mono text-3xl font-semibold text-primary md:col-span-2">{edu.year}</span>
                  <div className="col-span-12 flex flex-col gap-1 md:col-span-10">
                    <h3 className="text-2xl font-semibold tracking-tight">{`${edu.degree} — ${edu.field}`}</h3>
                    <p className="text-muted-foreground">{`${edu.institution}, ${edu.location}`}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="col-span-12 lg:col-span-4">
            <div className="flex flex-col gap-6 rounded-sm border border-border bg-background p-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Certifications &amp; research</p>
              <ul className="flex flex-col gap-6">
                {certifications.map((cert) => (
                  <li key={cert.id} className="flex flex-col gap-1">
                    <span className="font-mono text-xs uppercase tracking-wider text-primary">{cert.type}</span>
                    <span className="text-lg font-semibold">{cert.title}</span>
                    <span className="text-sm text-muted-foreground">{cert.issuer}</span>
                    {cert.url && (
                      <a href={cert.url} target="_blank" rel="noreferrer" className="text-sm text-primary underline underline-offset-4">
                        View publication
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
