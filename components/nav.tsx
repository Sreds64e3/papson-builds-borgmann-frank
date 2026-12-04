import { ArrowUpRight, Mail } from "lucide-react";

export function Nav() {
  return (
    <header className="border-b border-line/80">
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-brass/40 bg-brass/10 font-mono text-[10px] text-brass">
            PB
          </span>
          <span className="text-sm font-semibold tracking-tight">
            Papson Builds
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-xs text-muted md:flex" aria-label="Primary">
          <a href="#work" className="transition-colors hover:text-text">
            Case study
          </a>
          <a href="#engineering" className="transition-colors hover:text-text">
            Engineering
          </a>
          <a href="#stack" className="transition-colors hover:text-text">
            Stack
          </a>
          <a href="#contact" className="transition-colors hover:text-text">
            Contact
          </a>
        </nav>

        <a
          href="mailto:oyinlolaafolabi10@gmail.com"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-xs text-muted transition-colors hover:border-brass/40 hover:text-brass"
        >
          <Mail className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Email</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </header>
  );
}