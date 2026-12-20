import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Portrait({
  photoUrl,
  name,
  caption,
  className,
}: {
  photoUrl: string | null
  name: string
  caption: string
  className?: string
}) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')

  return (
    <figure className={cn('flex flex-col gap-3', className)}>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-border bg-surface">
        {photoUrl ? (
          <Image src={photoUrl} alt={`Portrait of ${name}`} fill sizes="(min-width: 768px) 30vw, 80vw" className="object-cover grayscale-[20%]" />
        ) : (
          <div className="bg-grid flex h-full w-full items-center justify-center" role="img" aria-label={`${name} monogram`}>
            <span className="font-mono text-7xl font-bold tracking-tighter text-foreground/90 md:text-8xl">{initials}</span>
          </div>
        )}
        {['left-2 top-2 border-l border-t', 'right-2 top-2 border-r border-t', 'left-2 bottom-2 border-l border-b', 'right-2 bottom-2 border-r border-b'].map((pos) => (
          <span key={pos} aria-hidden="true" className={cn('absolute size-4 border-primary', pos)} />
        ))}
      </div>
      <figcaption className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{caption}</figcaption>
    </figure>
  )
}
