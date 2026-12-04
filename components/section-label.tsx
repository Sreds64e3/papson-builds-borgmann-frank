export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-6 bg-brass/70" aria-hidden="true" />
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brass">
        {children}
      </span>
    </div>
  );
}