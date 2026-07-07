import { projects } from "@/data/resume";
import { Reveal, SectionShell } from "@/components/primitives";

export function Projects() {
  return (
    <SectionShell id="projects" index="04" eyebrow="Things I've built" title="Projects">
      <div className="border-t border-border">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 80}>
            <a
              href="#contact"
              className="group grid items-baseline gap-4 border-b border-border py-8 transition-colors hover:bg-card md:grid-cols-[auto_1fr_auto] md:gap-8 md:px-4"
            >
              <span className="font-mono text-sm text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold text-foreground transition-colors group-hover:text-primary md:text-3xl">
                  {p.name}
                </h3>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                  {p.blurb}
                </p>
                <div className="mt-3 label-mono text-muted-foreground">{p.stack}</div>
              </div>
              {p.metric && (
                <div className="justify-self-start border border-primary/40 bg-primary/5 px-3 py-1.5 font-mono text-sm font-medium text-primary md:justify-self-end">
                  {p.metric}
                </div>
              )}
            </a>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
