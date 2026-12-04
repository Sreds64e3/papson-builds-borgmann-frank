import { ArrowDown, Clock3, Cloud, Server } from "lucide-react";

function DiagramNode({
  title,
  subtitle,
  meta,
  accent = false,
}: {
  title: string;
  subtitle: string;
  meta?: string[];
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 sm:p-5 ${
        accent
          ? "border-brass/40 bg-brass/[0.06]"
          : "border-line bg-surface"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="font-medium text-text">{title}</div>
          <div className="mt-0.5 text-sm text-muted">{subtitle}</div>
        </div>
        {accent && (
          <span className="shrink-0 rounded border border-brass/30 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-brass">
            custom service
          </span>
        )}
      </div>

      {meta && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {meta.map((m) => (
            <span
              key={m}
              className="rounded border border-line/80 bg-ink/50 px-2 py-0.5 font-mono text-[10px] text-muted"
            >
              {m}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function Connector({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 py-1 pl-5 sm:pl-6">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-ink">
        <ArrowDown className="h-3.5 w-3.5 text-brass" />
      </div>
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        {label}
      </span>
    </div>
  );
}

function InfraCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-ink">
          <Icon className="h-4 w-4 text-brass" />
        </span>
        <div className="text-sm font-medium">{title}</div>
      </div>
      <p className="mt-2.5 text-xs leading-relaxed text-muted">
        {description}
      </p>
    </div>
  );
}

export function ArchitectureDiagram() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      {/* Main data flow */}
      <div>
        <DiagramNode
          title="EverReal"
          subtitle="Property management platform"
          meta={["OAuth", "GraphQL API"]}
        />
        <Connector label="OAuth authentication · GraphQL query" />
        <DiagramNode
          title="Custom Node.js Backend"
          subtitle="Axios / data processing / CMS mapping"
          meta={["Vercel serverless function", "JavaScript"]}
          accent
        />
        <Connector label="Framer API" />
        <DiagramNode
          title="Framer CMS"
          subtitle="Structured property records"
          meta={["Collections", "CMS items"]}
        />
        <Connector label="CMS-driven components" />
        <DiagramNode
          title="Borgmann | Frank Website"
          subtitle="Public property listings"
          meta={["Desktop", "Tablet", "Mobile"]}
        />
      </div>

      {/* Infrastructure */}
      <aside className="flex flex-col gap-3">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted/60">
          Hosting &amp; scheduling
        </div>
        <InfraCard
          icon={Cloud}
          title="Vercel"
          description="Serverless hosting for the Node.js synchronisation service."
        />
        <InfraCard
          icon={Clock3}
          title="cron-job.org"
          description="Scheduled execution of the synchronisation endpoint."
        />
        <div className="mt-1 flex items-start gap-2 rounded-lg border border-dashed border-line/80 p-3">
          <Server className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted" />
          <p className="text-[11px] leading-relaxed text-muted">
            The backend runs independently of the Framer website. It is a
            deployed service, not an in-editor plugin.
          </p>
        </div>
      </aside>
    </div>
  );
}