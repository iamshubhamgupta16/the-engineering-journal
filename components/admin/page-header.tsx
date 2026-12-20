export function PageHeader({ code, title, description, actions }: { code: string; title: string; description: string; actions?: React.ReactNode }) {
  return (
    <header className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{code}</p>
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {actions}
    </header>
  )
}
