import {
  Activity,
  ArrowUpRight,
  Blocks,
  Database,
  FileCode2,
  Layers3,
  PenTool,
  Terminal,
} from "lucide-react";

const nodes = [
  {
    label: "React",
    icon: Blocks,
    className: "left-[50%] top-[15%]",
  },
  {
    label: "Data",
    icon: Database,
    className: "left-[67%] top-[36%]",
  },
  {
    label: "Write",
    icon: PenTool,
    className: "left-[28%] top-[37%]",
  },
  {
    label: "Ship",
    icon: ArrowUpRight,
    className: "left-[47%] top-[56%]",
  },
];

export function DimensionalHero() {
  return (
    <div className="dimensional-stage pointer-events-none relative h-[430px] w-full max-w-[590px] overflow-visible">
      <div className="dimensional-board absolute left-[52%] top-[54%] h-[390px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border/45 bg-card/18 shadow-soft">
        <div className="hero-plane absolute inset-0 rounded-lg" />
        <div className="absolute left-1/2 top-[44%] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/18" />
        <div className="absolute left-1/2 top-[44%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-muted-foreground/12" />

        <div className="dimensional-card pointer-events-auto absolute left-[9%] top-[50%] h-36 w-52 rounded-lg border border-border/70 bg-background/82 p-4 backdrop-blur">
          <div className="mb-5 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="h-2 w-11 rounded-full bg-muted" />
          </div>
          <div className="space-y-3">
            <span className="block h-2 w-24 rounded-full bg-foreground/18" />
            <span className="block h-2 w-36 rounded-full bg-muted" />
            <span className="block h-2 w-28 rounded-full bg-muted" />
          </div>
        </div>

        <div className="dimensional-card pointer-events-auto absolute left-[53%] top-[60%] h-36 w-48 rounded-lg border border-border/70 bg-background/86 p-4 backdrop-blur">
          <div className="mb-4 flex items-center justify-between">
            <Terminal className="h-4 w-4 text-primary" aria-hidden />
            <span className="font-mono text-[10px] text-muted-foreground">studio</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <span className="h-8 rounded-md bg-primary/12" />
            <span className="h-8 rounded-md bg-foreground/8" />
            <span className="h-8 rounded-md bg-foreground/8" />
            <span className="h-8 rounded-md bg-primary/12" />
          </div>
        </div>

        <div className="dimensional-card pointer-events-auto absolute left-[30%] top-[7%] flex h-16 w-48 items-center gap-3 rounded-lg border border-border/70 bg-background/88 px-4 backdrop-blur">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
            <FileCode2 className="h-4 w-4" aria-hidden />
          </span>
          <div>
            <p className="text-xs font-semibold">portfolio.cms</p>
            <p className="text-[11px] text-muted-foreground">content first</p>
          </div>
        </div>

        {nodes.map((node) => {
          const Icon = node.icon;

          return (
            <div
              key={node.label}
              className={`dimensional-token pointer-events-auto absolute ${node.className} flex h-14 w-14 items-center justify-center rounded-full border border-border/70 bg-background/90 text-foreground backdrop-blur`}
            >
              <Icon className="h-5 w-5 text-primary" aria-hidden />
              <span className="sr-only">{node.label}</span>
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-8 right-0 hidden rounded-lg border border-border/70 bg-card/82 p-4 shadow-soft backdrop-blur md:block">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Activity className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="text-sm font-semibold">clean system</p>
            <p className="text-xs text-muted-foreground">CMS + portfolio</p>
          </div>
        </div>
      </div>

      <div className="absolute left-6 top-12 hidden rounded-lg border border-border/70 bg-card/82 p-3 shadow-soft backdrop-blur md:block">
        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
          <Layers3 className="h-4 w-4 text-primary" aria-hidden />
          <span>Next / Prisma / Content</span>
        </div>
      </div>
    </div>
  );
}
