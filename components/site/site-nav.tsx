'use client'

import { useEffect, useState } from 'react'
import { Briefcase, Download, FolderKanban, House, Mail, UserRound, Wrench, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS: { id: string; label: string; icon: LucideIcon }[] = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'about', label: 'About', icon: UserRound },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'contact', label: 'Contact', icon: Mail },
]

const PILL_ITEM_SIZE = 48

export function SiteNav({ resumeUrl }: { resumeUrl: string }) {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) setActive(visible[0].target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))

    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === active),
  )

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
          scrolled ? 'border-border bg-background/85 backdrop-blur-md' : 'border-transparent',
        )}
      >
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-sm bg-primary font-mono text-xs font-bold text-primary-foreground">
              SG
            </span>
            <span className="text-sm font-semibold tracking-tight">Shubham Gupta</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={cn(
                    'relative flex items-center gap-2 px-3 py-2 font-mono text-xs uppercase tracking-wider transition-colors',
                    active === item.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'size-1.5 rounded-full bg-primary transition-opacity',
                      active === item.id ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 sm:px-4"
          >
            <Download className="size-4" aria-hidden="true" />
            Resume
          </a>
        </nav>
      </header>

      <nav
        aria-label="Section navigation"
        className="pill-nav-enter fixed inset-x-0 z-50 flex justify-center px-4 lg:hidden"
        style={{ bottom: 'calc(env(safe-area-inset-bottom) + 1rem)' }}
      >
        <ul className="relative flex items-center rounded-full border border-border bg-card/90 p-1.5 shadow-2xl shadow-background/80 backdrop-blur-xl">
          <span
            aria-hidden="true"
            className="absolute left-1.5 top-1.5 rounded-full bg-primary transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            style={{
              width: PILL_ITEM_SIZE,
              height: PILL_ITEM_SIZE,
              transform: `translateX(${activeIndex * PILL_ITEM_SIZE}px)`,
            }}
          />
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = active === item.id
            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  aria-label={item.label}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'flex items-center justify-center rounded-full transition-colors duration-300 active:scale-90',
                    isActive ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                  style={{ width: PILL_ITEM_SIZE, height: PILL_ITEM_SIZE }}
                >
                  <Icon className="size-5" strokeWidth={isActive ? 2.25 : 1.75} aria-hidden="true" />
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
