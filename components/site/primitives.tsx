'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeader({
  chapter,
  label,
  title,
  className,
}: {
  chapter: string
  label: string
  title: React.ReactNode
  className?: string
}) {
  return (
    <Reveal className={cn('flex flex-col gap-6', className)}>
      <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <span className="text-primary">{`§ ${chapter}`}</span>
        <span className="h-px flex-1 bg-rule" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
        {title}
      </h2>
    </Reveal>
  )
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-border px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
      {children}
    </span>
  )
}
