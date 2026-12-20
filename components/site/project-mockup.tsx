import { cn } from '@/lib/utils'

// Abstract CSS illustrations of each product's shape — deliberately not screenshots.

function Bar({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('block h-2 rounded-full bg-muted-foreground/25', className)} />
}

function Chrome({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-sm border border-border bg-background">
      <div className="flex items-center gap-2 border-b border-border px-3 py-2">
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="ml-3 truncate font-mono text-[10px] text-muted-foreground">{label}</span>
      </div>
      <div className="flex-1 p-4">{children}</div>
    </div>
  )
}

function FuelDashboard() {
  const tanks = [72, 45, 88, 30]
  return (
    <Chrome label="titancloud / sites / compliance">
      <div className="grid h-full grid-cols-4 gap-3">
        {tanks.map((level, i) => (
          <div key={i} className="flex flex-col gap-2">
            <div className="relative flex-1 overflow-hidden rounded-sm border border-border">
              <span className="absolute inset-x-0 bottom-0 bg-primary/70" style={{ height: `${level}%` }} />
            </div>
            <span className="font-mono text-[10px] text-muted-foreground">{`T-0${i + 1} · ${level}%`}</span>
          </div>
        ))}
        <div className="col-span-4 flex flex-col gap-2 border-t border-border pt-3">
          <Bar className="w-2/3" />
          <Bar className="w-1/2" />
        </div>
      </div>
    </Chrome>
  )
}

function OrderingPos() {
  return (
    <Chrome label="fmh / orders / supplier">
      <div className="grid h-full grid-cols-3 gap-3">
        <div className="col-span-2 flex flex-col gap-2">
          {[0, 1, 2, 3, 4].map((r) => (
            <div key={r} className="flex items-center justify-between gap-3 border-b border-border pb-2">
              <Bar className={r % 2 ? 'w-1/2' : 'w-2/3'} />
              <span className="font-mono text-[10px] text-muted-foreground">{`#${1042 + r}`}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-between rounded-sm border border-border p-3">
          <div className="flex flex-col gap-2">
            <Bar className="w-full" />
            <Bar className="w-3/4" />
          </div>
          <span className="block rounded-sm bg-primary py-2 text-center font-mono text-[10px] text-primary-foreground">PLACE ORDER</span>
        </div>
      </div>
    </Chrome>
  )
}

function WarehouseTable() {
  return (
    <Chrome label="warehouse / inventory">
      <div className="flex h-full flex-col gap-2">
        <div className="grid grid-cols-4 gap-3 border-b border-border pb-2 font-mono text-[10px] text-muted-foreground">
          <span>SKU</span>
          <span>BIN</span>
          <span>QTY</span>
          <span>CHANNEL</span>
        </div>
        {[0, 1, 2, 3, 4].map((r) => (
          <div key={r} className="grid grid-cols-4 items-center gap-3">
            <Bar className="w-4/5" />
            <Bar className="w-1/2" />
            <Bar className="w-1/3" />
            <span className={cn('h-2 w-2/3 rounded-full', r % 2 ? 'bg-primary/60' : 'bg-muted-foreground/40')} />
          </div>
        ))}
      </div>
    </Chrome>
  )
}

function AdminPanel() {
  return (
    <Chrome label="admin / outlets">
      <div className="grid h-full grid-cols-4 gap-3">
        <div className="flex flex-col gap-2 border-r border-border pr-3">
          {[0, 1, 2, 3].map((r) => (
            <Bar key={r} className={r === 0 ? 'bg-primary/70' : 'w-3/4'} />
          ))}
        </div>
        <div className="col-span-3 grid grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((c) => (
            <div key={c} className="flex flex-col gap-2 rounded-sm border border-border p-2">
              <Bar className="w-1/2" />
              <Bar className="w-5/6" />
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  )
}

function ChatApp() {
  return (
    <Chrome label="askora / sessions">
      <div className="flex h-full flex-col justify-end gap-2">
        <span className="h-6 w-1/2 rounded-sm bg-muted-foreground/20" />
        <span className="h-6 w-2/5 self-end rounded-sm bg-primary/60" />
        <span className="h-6 w-3/5 rounded-sm bg-muted-foreground/20" />
        <div className="mt-2 flex items-center gap-2 border-t border-border pt-2">
          <Bar className="flex-1" />
          <span className="font-mono text-[10px] text-primary">CALL</span>
        </div>
      </div>
    </Chrome>
  )
}

function Calculator() {
  return (
    <Chrome label="karatly / 22k">
      <div className="flex h-full flex-col gap-3">
        <div className="flex items-baseline justify-between border-b border-border pb-2">
          <span className="font-mono text-[10px] text-muted-foreground">INCL. GST</span>
          <span className="font-mono text-lg text-foreground">₹ ——</span>
        </div>
        <div className="grid flex-1 grid-cols-4 gap-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className={cn('rounded-sm border border-border', i === 7 && 'border-primary bg-primary/60')} />
          ))}
        </div>
      </div>
    </Chrome>
  )
}

const VARIANTS: Record<string, () => React.ReactElement> = {
  titancloud: FuelDashboard,
  'food-market-hub': OrderingPos,
  'firstcry-warehouse': WarehouseTable,
  'kfc-indonesia': AdminPanel,
  askora: ChatApp,
  karatly: Calculator,
}

export function ProjectMockup({ slug, className }: { slug: string; className?: string }) {
  const Variant = VARIANTS[slug] ?? AdminPanel
  return (
    <div aria-hidden="true" className={cn('bg-grid relative flex aspect-[16/10] w-full items-center justify-center rounded-sm border border-border bg-surface p-5 md:p-8', className)}>
      <Variant />
    </div>
  )
}
