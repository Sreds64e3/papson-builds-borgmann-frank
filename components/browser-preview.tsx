export function BrowserPreview() {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-xl border border-line bg-[#0d0f12] shadow-2xl shadow-black/50">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 border-b border-line/80 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3d42]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3d42]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3d42]" />
          <div className="ml-3 flex-1 truncate rounded-md border border-line/70 bg-ink/60 px-3 py-1 font-mono text-[10px] text-muted/70">
            borgmannfrank-immobilien.de
          </div>
        </div>

        {/* Mini site */}
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="font-serif text-sm tracking-tight text-text">
              Borgmann | Frank
            </div>
            <div className="hidden gap-4 text-[10px] uppercase tracking-wider text-muted sm:flex">
              <span>Immobilien</span>
              <span>Über uns</span>
              <span>Kontakt</span>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col justify-center">
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-brass">
                Immobilien in Ankum
              </div>
              <h3 className="mt-2 font-serif text-2xl leading-[1.05] tracking-tight text-text sm:text-3xl">
                Raum für
                <br />
                gute Entscheidungen.
              </h3>
              <p className="mt-3 max-w-xs text-[11px] leading-relaxed text-muted">
                Verkauf, Vermietung und Verwaltung mit norddeutscher Sorgfalt.
              </p>
              <div className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-brass/30 bg-brass/10 px-3 py-1.5 text-[10px] text-brass">
                Objekte ansehen <span aria-hidden="true">→</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-lg border border-line/70 bg-raised"
                >
                  <div
                    className={`h-16 w-full ${
                      i % 2 === 0
                        ? "bg-gradient-to-br from-[#2a2f36] to-[#16191d]"
                        : "bg-gradient-to-br from-[#31363e] to-[#1a1d21]"
                    }`}
                  >
                    <div
                      className="h-full w-full opacity-40"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(135deg, transparent 0 8px, rgba(199,169,123,0.06) 8px 9px)",
                      }}
                    />
                  </div>
                  <div className="space-y-1.5 p-2">
                    <div className="h-1.5 w-3/4 rounded-full bg-line" />
                    <div className="h-1.5 w-1/2 rounded-full bg-line/70" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-line/60 pt-3">
            <div className="font-mono text-[9px] text-muted/60">
              CMS-driven property listings
            </div>
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-brass/60" />
              <span className="h-1.5 w-1.5 rounded-full bg-line" />
              <span className="h-1.5 w-1.5 rounded-full bg-line" />
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted/50">
        Illustrative interface preview — not a screenshot
      </p>
    </div>
  );
}