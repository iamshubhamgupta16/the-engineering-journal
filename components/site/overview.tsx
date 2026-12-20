import { Reveal } from './primitives'

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten']

export function Overview({
  years,
  focusAreas,
  clients,
}: {
  years: number
  focusAreas: string[]
  clients: string[]
}) {
  const yearsWord = NUMBER_WORDS[years] ?? String(years)

  return (
    <section aria-labelledby="overview-title" className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-x-6 gap-y-12 px-5 py-20 md:px-8 md:py-28">
        <Reveal className="col-span-12 lg:col-span-8">
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Editor&apos;s note</p>
          <h2 id="overview-title" className="text-pretty text-3xl font-medium leading-[1.2] tracking-tight md:text-5xl">
            <span className="text-primary">{`${yearsWord} years`}</span> shipping full-stack software for
            enterprises — from fuel compliance and food-service ordering to warehouse operations — across{' '}
            <span className="underline decoration-primary decoration-2 underline-offset-[0.2em]">web and mobile</span>,
            now accelerated by AI-assisted development.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="col-span-12 lg:col-span-4">
          <dl className="flex flex-col border-t border-border">
            {focusAreas.map((area, i) => (
              <div key={area} className="flex items-baseline justify-between gap-4 border-b border-border py-4">
                <dt className="font-mono text-xs text-muted-foreground">{`${String(i + 1).padStart(2, '0')}`}</dt>
                <dd className="flex-1 text-right text-base font-medium">{area}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.15} className="col-span-12">
          <div className="flex flex-col gap-4 border-t border-border pt-8 md:flex-row md:items-center md:gap-10">
            <p className="shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Brands &amp; clients worked with
            </p>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {clients.map((client) => (
                <li key={client} className="text-xl font-semibold tracking-tight text-foreground/80 md:text-2xl">
                  {client}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
