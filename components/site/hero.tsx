'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Download } from 'lucide-react'
import type { Profile, SocialLink } from '@/lib/types'
import { Github, Linkedin } from './brand-icons'
import { Portrait } from './portrait'

const ease = [0.22, 1, 0.36, 1] as const

function Letters({ text, baseDelay, reduce }: { text: string; baseDelay: number; reduce: boolean }) {
  return (
    <span className="inline-flex overflow-hidden pb-[0.04em]">
      {text.split('').map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          className="inline-block"
          initial={reduce ? false : { y: '105%', rotate: 8 }}
          animate={{ y: '0%', rotate: 0 }}
          transition={{ duration: 0.8, delay: baseDelay + i * 0.045, ease }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}

export function Hero({
  profile,
  socialLinks,
  showAvailability,
}: {
  profile: Profile
  socialLinks: SocialLink[]
  showAvailability: boolean
}) {
  const reduce = useReducedMotion()
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 40 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease },
        }

  const [first, ...rest] = profile.name.toUpperCase().split(' ')
  const linkedin = socialLinks.find((s) => s.platform === 'LinkedIn')
  const github = socialLinks.find((s) => s.platform === 'GitHub')

  return (
    <section id="home" className="relative overflow-hidden pt-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          {...rise(0)}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
        >
          <span>The Engineering Journal</span>
          <span className="hidden md:inline">{`Vol. 0${profile.yearsOfExperience} — ${profile.yearsOfExperience} years in production`}</span>
          <span>{`${profile.location} · Edition 2026`}</span>
        </motion.div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-10 pb-16 pt-10 md:pb-24 md:pt-14">
          <h1 className="col-span-12 flex flex-col font-semibold leading-[0.82] tracking-[-0.05em]">
            <span className="sr-only">{`${profile.name}, ${profile.title}`}</span>
            <span aria-hidden="true" className="block text-[18vw] md:text-[15vw] xl:text-[12.5rem]">
              <Letters text={first} baseDelay={0.1} reduce={!!reduce} />
            </span>
            <span
              aria-hidden="true"
              className="flex items-end gap-3 self-end text-[18vw] md:gap-8 md:text-[15vw] xl:text-[12.5rem]"
            >
              <motion.span
                className="mb-[0.18em] h-[0.08em] w-[0.6em] origin-left bg-primary md:w-[1.2em]"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.55, ease }}
              />
              <span className="name-outline md:name-solid">
                <Letters text={rest.join(' ')} baseDelay={0.3} reduce={!!reduce} />
              </span>
              <motion.span
                className="text-primary"
                initial={reduce ? false : { opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 14, delay: 0.85 }}
              >
                .
              </motion.span>
            </span>
          </h1>

          <motion.div {...rise(0.35)} className="col-span-12 flex flex-col gap-8 md:col-span-7 lg:col-span-6">
            {showAvailability && profile.availableForOpportunities && (
              <p className="inline-flex w-fit items-center gap-3 rounded-full border border-border px-3 py-1.5 font-mono text-xs uppercase tracking-wider">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-primary" />
                </span>
                {profile.availabilityNote}
              </p>
            )}

            <div className="flex flex-col gap-3">
              <p className="font-mono text-sm uppercase tracking-wider text-primary">{profile.title}</p>
              <p className="text-balance text-3xl font-medium leading-tight tracking-tight md:text-4xl">{profile.headline}</p>
            </div>

            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{profile.summary}</p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
              >
                View My Work
                <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-foreground/40"
              >
                <Download className="size-4" aria-hidden="true" />
                Download Resume
              </a>
              <div className="flex items-center gap-1 sm:ml-2">
                {linkedin && (
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex size-11 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Linkedin className="size-5" aria-hidden="true" />
                    <span className="sr-only">LinkedIn</span>
                  </a>
                )}
                {github && (
                  <a
                    href={github.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex size-11 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Github className="size-5" aria-hidden="true" />
                    <span className="sr-only">GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div {...rise(0.45)} className="col-span-12 flex flex-col gap-6 md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9">
            <Portrait
              photoUrl={profile.photoUrl}
              name={profile.name}
              caption={`Fig. 1 — ${profile.name}, ${profile.tagline}`}
              className="w-full max-w-sm md:ml-auto"
            />
            <pre
              aria-label="Current stack"
              className="w-full max-w-sm overflow-x-auto rounded-sm border border-border bg-surface p-4 font-mono text-xs leading-relaxed text-muted-foreground md:ml-auto"
            >
              <code>
                <span className="text-primary">{'$ '}</span>
                {'whoami --stack\n'}
                <span className="text-foreground">{'react · next · node · graphql\npostgres · mongo · aws · ai'}</span>
              </code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
