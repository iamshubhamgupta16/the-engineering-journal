import type { Experience as ExperienceType } from '@/lib/types'
import { Reveal, SectionHeader, Tag } from './primitives'

export function Experience({ experiences }: { experiences: ExperienceType[] }) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeader
          chapter="02"
          label="Experience"
          title={<span id="experience-title">A career log, most recent entry first.</span>}
        />

        <ol className="relative mt-16 flex flex-col">
          <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-px bg-border md:left-[calc(25%+7px)]" />
          {experiences.map((exp, i) => (
            <li key={exp.id} className="relative">
              <Reveal delay={i * 0.05} className="grid grid-cols-12 gap-x-6 gap-y-4 pb-14 pl-8 md:pl-0">
                <div className="col-span-12 flex flex-col gap-1 font-mono text-xs uppercase tracking-wider text-muted-foreground md:col-span-3 md:pr-8 md:text-right">
                  <span className="text-foreground">{`${exp.startDate} — ${exp.endDate}`}</span>
                  <span>{`Entry ${String(experiences.length - i).padStart(2, '0')}`}</span>
                </div>

                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1 size-[15px] rounded-full border-2 md:left-[25%] ${
                    i === 0 ? 'border-primary bg-primary' : 'border-muted-foreground bg-surface'
                  }`}
                />

                <div className="col-span-12 flex flex-col gap-5 md:col-span-9 md:pl-12">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{exp.company}</h3>
                    <p className="text-base text-primary">{exp.role}</p>
                  </div>
                  <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">{exp.summary}</p>
                  {exp.highlights.length > 0 && (
                    <ul className="flex max-w-2xl flex-col gap-2">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex gap-3 leading-relaxed text-foreground/90">
                          <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-primary" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  {exp.stack.length > 0 && (
                    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                      {exp.stack.map((s) => (
                        <li key={s}>
                          <Tag>{s}</Tag>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
