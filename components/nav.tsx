import { ArrowUpRight, Mail } from "lucide-react";
import { Logo } from "./logo";

export function Nav() {
  return (
    <header className="border-b border-line/80">
      <div className="container-page flex h-16 items-center justify-between">
        <a
          href="#main"
          aria-label="Papson Builds — back to top"
          className="rounded-sm"
        >
          <Logo />
        </a>

        <nav
          className="hidden items-center gap-8 text-[13px] text-muted md:flex"
          aria-label="Primary"
        >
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
          href="mailto:papsondevfix@gmail.com"
          aria-label="Email Papson Builds"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-xs text-muted transition-colors hover:border-brass/40 hover:text-brass"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Email</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}