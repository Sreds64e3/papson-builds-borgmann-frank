import {
  ArrowUpRight,
  Check,
  Mail,
  MoveDown,
  Terminal,
} from "lucide-react";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Nav } from "@/components/nav";
import { ProjectPreview } from "@/components/project-preview";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";

const projectFacts = [
  {
    label: "Client industry",
    value: "Real estate — sales, lettings and property management",
  },
  {
    label: "Project type",
    value: "Client website, CMS architecture, API integration",
  },
  { label: "Role", value: "Website Developer" },
  {
    label: "Technology",
    value: "Framer, Node.js, JavaScript, GraphQL, OAuth, Vercel",
  },
  { label: "Status", value: "Live" },
];

const websiteFeatures = [
  {
    title: "Frontend build",
    body:
      "Developed the website in Framer with a clear page hierarchy, responsive layouts for desktop, tablet and mobile, and a consistent visual system.",
  },
  {
    title: "Property presentation",
    body:
      "Built listing components and page structures that present property information clearly, with reusable layouts for sales and lettings.",
  },
  {
    title: "CMS architecture",
    body:
      "Organised property and team content into structured Framer CMS collections, with CMS-connected components that render records on the public site.",
  },
];

const syncSteps = [
  "Authenticate with EverReal using OAuth.",
  "Query the EverReal GraphQL API.",
  "Retrieve relevant property information.",
  "Process and map the response data.",
  "Authenticate with the Framer API.",
  "Update the corresponding Framer CMS records.",
  "Make the updated information available on the public website.",
];

const productionItems = [
  "Corrected mobile property listing data, including the Fürstenau property.",
  "Fixed property price presentation.",
  "Resolved the “Preis auf Anfrage” issue.",
  "Fixed the undefined EUR rental-price display.",
  "Improved responsive layouts and interface consistency.",
  "Corrected footer and contact links.",
  "Improved content formatting and alignment.",
  "Verified changes on desktop and mobile.",
  "Maintained the backend synchronisation service.",
];

const techGroups = [
  {
    title: "Frontend & CMS",
    items: ["Framer", "Framer CMS", "Responsive layouts", "CMS collections"],
  },
  {
    title: "Backend & API integration",
    items: [
      "Node.js",
      "JavaScript",
      "Axios",
      "GraphQL",
      "OAuth",
      "EverReal API",
      "Framer API",
    ],
  },
  {
    title: "Automation & infrastructure",
    items: [
      "Vercel",
      "Serverless functions",
      "cron-job.org",
      "Scheduled synchronisation",
    ],
  },
];

export default function Home() {
  return (
    <main id="main">
      <Nav />

      {/* ————————————————————————————————
          HERO
      ———————————————————————————————— */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="pointer-events-none absolute inset-0 grid-texture opacity-40"
          aria-hidden="true"
        />
        <div className="container-page relative pb-14 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="min-w-0">
              <Reveal>
                <SectionLabel>
                  Selected project / Technical case study
                </SectionLabel>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="mt-7 text-balance font-serif text-[2.75rem] leading-[0.98] tracking-tightest text-text sm:text-6xl lg:text-7xl">
                  Borgmann
                  <span className="text-brass"> | </span>
                  Frank
                  <span className="block text-[0.42em] font-sans font-normal uppercase tracking-[0.24em] text-muted">
                    Immobilien
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={140}>
                <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-text/90 sm:text-xl">
                  Real Estate Website Development, API Integration &amp;
                  Backend Automation.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-muted sm:text-base">
                  I built the Borgmann | Frank website in Framer — its
                  frontend, responsive layouts, property presentation and CMS
                  structure — and developed the backend service that connects
                  the client’s EverReal property management platform to the
                  website. This case study covers the public site, the CMS
                  architecture and the production integration that keeps
                  property data current.
                </p>
              </Reveal>

              <Reveal delay={260}>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a
                    href="https://borgmannfrank-immobilien.de/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brass px-5 text-sm font-medium text-ink transition-colors hover:bg-[#d4b88d]"
                  >
                    Visit live website
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#engineering"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line px-5 text-sm text-muted transition-colors hover:border-brass/40 hover:text-text"
                  >
                    Read the engineering
                    <MoveDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>

              <Reveal delay={320}>
                <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-line pt-5 sm:gap-4">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[11px]">
                      Role
                    </dt>
                    <dd className="mt-1 text-sm text-text">Website Developer</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[11px]">
                      Status
                    </dt>
                    <dd className="mt-1 text-sm text-text">Live</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[11px]">
                      Location
                    </dt>
                    <dd className="mt-1 text-sm text-text">Germany</dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <Reveal delay={180} className="min-w-0 lg:pl-4">
              <ProjectPreview />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ————————————————————————————————
          PROJECT OVERVIEW
      ———————————————————————————————— */}
      <section id="work" className="section-pad border-b border-line">
        <div className="container-page">
          <Reveal>
            <SectionLabel>Project overview</SectionLabel>
          </Reveal>

          <div className="mt-8 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <h2 className="text-balance font-serif text-3xl leading-tight tracking-tight text-text sm:text-4xl">
                A live real-estate website with a CMS and a backend
                integration.
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <dl className="divide-y divide-line border-y border-line">
                {projectFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-6"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      {fact.label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-text">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ————————————————————————————————
          WEBSITE DEVELOPMENT
      ———————————————————————————————— */}
      <section className="section-pad border-b border-line">
        <div className="container-page">
          <Reveal>
            <SectionLabel>Website development</SectionLabel>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <h2 className="text-balance font-serif text-3xl leading-tight tracking-tight text-text sm:text-4xl">
                The public website, built end to end.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                The website is the public-facing surface of the business. I
                developed it in Framer, structured its pages and listings, and
                built the CMS architecture that lets property and team content
                be managed as records rather than as static pages.
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                The frontend work covers layout, responsive behaviour,
                navigation and the components that render CMS content across
                the site.
              </p>
            </Reveal>

            <div className="grid gap-3">
              {websiteFeatures.map((feature, i) => (
                <Reveal key={feature.title} delay={i * 60}>
                  <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-sm font-medium text-text">
                        {feature.title}
                      </h3>
                      <span
                        className="font-mono text-[10px] text-brass"
                        aria-hidden="true"
                      >
                        0{i + 1}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {feature.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ————————————————————————————————
          CORE ENGINEERING ACHIEVEMENT
      ———————————————————————————————— */}
      <section id="engineering" className="section-pad border-b border-line">
        <div className="container-page">
          <Reveal>
            <SectionLabel>Core engineering achievement</SectionLabel>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <h2 className="text-balance font-serif text-3xl leading-tight tracking-tight text-text sm:text-4xl">
                Connecting EverReal to Framer CMS.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                EverReal is the client’s property management platform. The
                website is the public marketing surface. The two systems serve
                different purposes, and property data should not be copied by
                hand.
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                I built a custom Node.js synchronisation service that reads
                property data from EverReal and writes it into the Framer CMS
                on a schedule.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <div className="overflow-hidden rounded-xl border border-line bg-surface">
                <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    <Terminal
                      className="h-3.5 w-3.5 text-brass"
                      aria-hidden="true"
                    />
                    Synchronisation workflow
                  </div>
                  <span className="rounded border border-brass/30 bg-brass/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-brass">
                    custom backend
                  </span>
                </div>
                <ol className="divide-y divide-line/80">
                  {syncSteps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-4 px-5 py-3.5 text-sm text-muted"
                    >
                      <span
                        className="mt-0.5 w-5 shrink-0 font-mono text-[10px] text-brass"
                        aria-hidden="true"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="border-t border-line bg-ink/40 px-5 py-3">
                  <p className="font-mono text-[10px] leading-relaxed text-muted">
                    The service runs outside Framer. It is a deployed backend
                    application, not an in-editor plugin.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ————————————————————————————————
          TECHNICAL ARCHITECTURE
      ———————————————————————————————— */}
      <section className="section-pad border-b border-line">
        <div className="container-page">
          <Reveal>
            <SectionLabel>Technical architecture</SectionLabel>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <h2 className="text-balance font-serif text-3xl leading-tight tracking-tight text-text sm:text-4xl">
                The data flow, from management platform to public listing.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                Property records move from EverReal through a custom backend
                into the Framer CMS. The website renders those records as
                public listings. Vercel hosts the backend and cron-job.org
                triggers the synchronisation on a schedule.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <ArchitectureDiagram />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ————————————————————————————————
          ADVANCED PROBLEM-SOLVING
      ———————————————————————————————— */}
      <section className="section-pad border-b border-line">
        <div className="container-page">
          <Reveal>
            <SectionLabel>Advanced technical problem-solving</SectionLabel>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <h2 className="text-balance font-serif text-3xl leading-tight tracking-tight text-text sm:text-4xl">
                The price that should not be a number.
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  EverReal’s Reporting GraphQL API returned a numeric{" "}
                  <code className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-text">
                    displayAmount
                  </code>{" "}
                  even when a property was configured to display “Preis auf
                  Anfrage”. Taken at face value, that number would have
                  published a price on the website when the client intended to
                  show a request-only label.
                </p>
                <p>
                  The documented response did not include the full
                  price-visibility state. I investigated EverReal’s public
                  backend and identified a separate endpoint exposing the{" "}
                  <code className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-text">
                    priceUponRequest
                  </code>{" "}
                  flag.
                </p>
                <p>
                  I extended the synchronisation workflow to retrieve that
                  flag, carry it through the backend mapping, store it in the
                  relevant CMS data and render the correct label on the
                  frontend. The website now distinguishes between a numeric
                  price and a request-only price. This is implemented and
                  live.
                </p>
                <p>
                  I also fixed a separate issue where rental prices could
                  render as an undefined EUR value.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="space-y-3">
                <div className="rounded-xl border border-line bg-surface p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    API response (simplified)
                  </div>
                  <pre className="mt-3 overflow-x-auto rounded-lg border border-line/70 bg-ink/70 p-4 font-mono text-[11px] leading-relaxed text-muted">
{`{
  "displayAmount": 0,
  "currency": "EUR"
}`}
                  </pre>
                </div>

                <div className="flex justify-center">
                  <MoveDown
                    className="h-4 w-4 text-brass"
                    aria-hidden="true"
                  />
                </div>

                <div className="rounded-xl border border-brass/30 bg-brass/[0.05] p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass">
                    Website output
                  </div>
                  <div className="mt-3 rounded-lg border border-brass/20 bg-ink/60 p-4">
                    <div className="font-serif text-2xl text-text">
                      Preis auf Anfrage
                    </div>
                    <div className="mt-1 text-xs text-muted">
                      Price visibility controlled by the property record.
                    </div>
                  </div>
                </div>

                <p className="pt-1 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  Simplified illustration
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ————————————————————————————————
          DEPLOYMENT & AUTOMATION
      ———————————————————————————————— */}
      <section className="section-pad border-b border-line">
        <div className="container-page">
          <Reveal>
            <SectionLabel>Deployment &amp; automation</SectionLabel>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <h2 className="text-balance font-serif text-3xl leading-tight tracking-tight text-text sm:text-4xl">
                A scheduled service, hosted separately from the website.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                The synchronisation service runs on Vercel as a serverless
                function. cron-job.org triggers the endpoint on a schedule.
                When the hosting was interrupted, I restored the service and
                verified that property data was synchronising again.
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                Keeping the backend separate from Framer means the integration
                can be monitored, redeployed and debugged independently of the
                public website.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <div className="overflow-hidden rounded-xl border border-line bg-surface">
                <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Runtime
                  </div>
                  <span
                    className="h-2 w-2 rounded-full bg-emerald-400/80"
                    aria-hidden="true"
                  />
                </div>
                <div className="divide-y divide-line/80">
                  <div className="flex items-center justify-between px-5 py-4">
                    <span className="text-sm text-muted">Hosting</span>
                    <span className="font-mono text-xs text-text">Vercel</span>
                  </div>
                  <div className="flex items-center justify-between px-5 py-4">
                    <span className="text-sm text-muted">Execution</span>
                    <span className="font-mono text-xs text-text">
                      cron-job.org
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-5 py-4">
                    <span className="text-sm text-muted">Service</span>
                    <span className="font-mono text-xs text-text">
                      Node.js synchronisation
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-5 py-4">
                    <span className="text-sm text-muted">Status</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400/90">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-emerald-400/80"
                        aria-hidden="true"
                      />
                      Operational
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ————————————————————————————————
          PRODUCTION IMPROVEMENTS
      ———————————————————————————————— */}
      <section className="section-pad border-b border-line">
        <div className="container-page">
          <Reveal>
            <SectionLabel>
              Production improvements &amp; technical maintenance
            </SectionLabel>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <h2 className="text-balance font-serif text-3xl leading-tight tracking-tight text-text sm:text-4xl">
                Ongoing production responsibility.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                Beyond the initial build, I handled production fixes and
                maintenance across the website and the synchronisation
                service. These are supporting tasks, listed here as evidence
                of ongoing responsibility rather than as the main scope.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <ul className="grid gap-2 sm:grid-cols-2">
                {productionItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg border border-line/80 bg-surface px-3.5 py-3"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass"
                      aria-hidden="true"
                    />
                    <span className="text-[13px] leading-relaxed text-muted">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ————————————————————————————————
          TECHNOLOGY STACK
      ———————————————————————————————— */}
      <section id="stack" className="section-pad border-b border-line">
        <div className="container-page">
          <Reveal>
            <SectionLabel>Technology stack</SectionLabel>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {techGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 70}>
                <div className="h-full rounded-xl border border-line bg-surface p-5 sm:p-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass">
                    {String(i + 1).padStart(2, "0")} / {group.title}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-line bg-ink/50 px-2.5 py-1 text-[11px] text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ————————————————————————————————
          CLOSING CTA
      ———————————————————————————————— */}
      <section id="contact" className="section-pad">
        <div className="container-page">
          <Reveal>
            <div className="rounded-2xl border border-line bg-surface p-8 sm:p-12 lg:p-16">
              <SectionLabel>Contact</SectionLabel>

              <h2 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-[1.05] tracking-tight text-text sm:text-5xl">
                Have a project that needs a developer? Let’s discuss it.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                I’m available for website development, website improvements,
                CMS development, API integrations and backend automation.
              </p>

              <div className="mt-8">
                <a
                  href="mailto:oyinlolaafolabi10@gmail.com"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-[#d4b88d]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  oyinlolaafolabi10@gmail.com
                </a>
              </div>
            </div>
          </Reveal>

          <footer className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
            <div className="font-mono uppercase tracking-[0.16em]">
              Papson Builds — Website Developer
            </div>
            <a
              href="https://borgmannfrank-immobilien.de/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-text"
            >
              Client website
            </a>
          </footer>
        </div>
      </section>
    </main>
  );
}