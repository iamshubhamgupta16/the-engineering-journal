export function SiteFooter({ name }: { name: string }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 font-mono text-xs uppercase tracking-wider text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
        <p>{`© 2026 ${name} — The Engineering Journal`}</p>
        <a href="#home" className="hover:text-foreground">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
