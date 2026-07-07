import { profile, stats } from "@/data/resume";
import { MonoLabel } from "@/components/primitives";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      {/* Blueprint grid backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid bg-grid-fade opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-10 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* Status line */}
        <div className="flex items-center gap-2 label-mono text-muted-foreground">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          {profile.status}
        </div>

        {/* Name */}
        <h1 className="font-display mt-6 text-[15vw] font-semibold leading-[0.86] tracking-tight text-foreground sm:text-7xl md:text-8xl lg:text-9xl">
          {profile.first}
          <br />
          <span className="text-primary">{profile.last}.</span>
        </h1>

        {/* Split: tagline + coordinate card */}
        <div className="mt-10 grid gap-10 border-t border-border pt-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div>
            <p className="font-display text-xl leading-snug text-foreground sm:text-2xl md:text-3xl">
              {profile.tagline}
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 bg-primary px-5 py-3 label-mono text-primary-foreground transition-colors hover:bg-foreground"
              >
                Email me
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border border-foreground px-5 py-3 label-mono text-foreground transition-colors hover:bg-foreground hover:text-background"
              >
                See the work
              </a>
            </div>
          </div>

          {/* Coordinate / spec card */}
          <div className="corner-ticks relative self-start border border-border bg-card p-5">
            <div className="label-mono mb-4 text-muted-foreground">// coordinates</div>
            <dl className="space-y-3 font-mono text-sm">
              <div className="flex items-center justify-between gap-4 border-b border-dashed border-border pb-3">
                <dt className="text-muted-foreground">LOC</dt>
                <dd className="text-foreground">{profile.location}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-dashed border-border pb-3">
                <dt className="text-muted-foreground">EDU</dt>
                <dd className="text-right text-foreground">UC Berkeley · MET</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-dashed border-border pb-3">
                <dt className="text-muted-foreground">FOCUS</dt>
                <dd className="text-right text-foreground">Aero × Business</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">TEL</dt>
                <dd className="text-foreground">{profile.phone}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Stat strip */}
        <div className="mt-16 grid grid-cols-2 border-y border-border md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-6 ${i !== 0 ? "md:border-l md:border-border" : ""} ${
                i % 2 !== 0 ? "border-l border-border md:border-l" : ""
              } ${i < 2 ? "border-b border-border md:border-b-0" : ""} md:pl-6`}
            >
              <div className="font-display text-3xl font-semibold text-foreground md:text-4xl">
                {s.value}
              </div>
              <div className="label-mono mt-1 text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="flex justify-center py-10">
          <MonoLabel className="text-muted-foreground">scroll to explore</MonoLabel>
        </div>
      </div>
    </section>
  );
}
