import type { SkillGroup } from '@/lib/types'
import { Reveal, SectionHeader } from './primitives'

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeader chapter="04" label="Skills" title={<span id="skills-title">The toolkit, organised by layer.</span>} />

      <div className="mt-16 flex flex-col border-t border-border">
        {groups.map((group, i) => (
          <Reveal key={group.id} delay={i * 0.05}>
            <div className="group grid grid-cols-12 gap-x-6 gap-y-4 border-b border-border py-8 transition-colors hover:bg-surface md:py-10">
              <div className="col-span-12 flex items-baseline gap-4 md:col-span-4">
                <span className="w-12 font-mono text-xs text-primary">{`[${group.code}]`}</span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl font-semibold tracking-tight">{group.category}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                </div>
              </div>
              <ul className="col-span-12 flex flex-wrap items-center gap-x-2 gap-y-3 pl-16 md:col-span-8 md:pl-0">
                {group.skills.map((skill, idx) => (
                  <li key={skill} className="flex items-center gap-2 font-mono text-sm md:text-base">
                    <span className="text-foreground transition-colors group-hover:text-foreground">{skill}</span>
                    {idx < group.skills.length - 1 && (
                      <span aria-hidden="true" className="text-muted-foreground/50">
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
