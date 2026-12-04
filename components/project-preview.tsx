"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BrowserPreview } from "./browser-preview";

const SCREENSHOT_SOURCES = [
  "https://image.thum.io/get/width/1600/crop/1000/https://borgmannfrank-immobilien.de/",
  "https://api.microlink.io/?url=https%3A%2F%2Fborgmannfrank-immobilien.de%2F&screenshot=true&meta=false&embed=screenshot.url",
];

export function ProjectPreview() {
  const [sourceIndex, setSourceIndex] = useState(0);
  const failed = sourceIndex >= SCREENSHOT_SOURCES.length;

  if (failed) {
    return <BrowserPreview />;
  }

  return (
    <figure className="min-w-0">
      <div className="overflow-hidden rounded-xl border border-line bg-[#0d0f12] shadow-2xl shadow-black/50">
        {/* browser chrome */}
        <div className="flex items-center gap-2 border-b border-line/80 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3d42]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3d42]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3d42]" />
          <div className="ml-3 flex-1 truncate rounded-md border border-line/70 bg-ink/60 px-3 py-1 font-mono text-[10px] text-muted">
            borgmannfrank-immobilien.de
          </div>
        </div>

        <div className="relative bg-ink">
          <img
            key={sourceIndex}
            src={SCREENSHOT_SOURCES[sourceIndex]}
            alt="Screenshot of the live Borgmann | Frank Immobilien homepage, showing the navigation, hero heading and property listings."
            className="block h-auto w-full"
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setSourceIndex((i) => i + 1)}
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/60 to-transparent" />

          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-ink/85 px-2.5 py-1 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-text/80">
              Live screenshot
            </span>
          </div>
        </div>
      </div>

      <figcaption className="mt-3 flex items-center justify-between gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          Client website
        </span>
        <a
          href="https://borgmannfrank-immobilien.de/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-text"
        >
          Open live site
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}