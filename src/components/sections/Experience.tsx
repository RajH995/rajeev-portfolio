import { experience } from "@/data/resume";
import { Reveal, SectionShell } from "@/components/primitives";

export function Experience() {
  return (
    <SectionShell id="experience" index="02" eyebrow="Where I've worked" title="Experience">
      <div className="space-y-4">
        {experience.map((job, i) => (
          <Reveal key={job.org} delay={i * 80}>
            <article className="group grid gap-6 border border-border bg-card p-6 transition-colors hover:border-primary md:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)] md:p-8">
              <div>
                <div className="label-mono text-primary">{job.period}</div>
                <h3 className="font-display mt-3 text-2xl font-semibold leading-tight text-foreground">
                  {job.org}
                </h3>
                {job.sub && (
                  <div className="mt-1 text-sm text-muted-foreground">{job.sub}</div>
                )}
                <div className="mt-4 text-sm font-medium text-foreground">{job.role}</div>
                <div className="mt-4 inline-block border border-border px-2.5 py-1 label-mono text-muted-foreground">
                  {job.tag}
                </div>
              </div>

              <ul className="space-y-4 md:border-l md:border-border md:pl-8">
                {job.points.map((p, j) => (
                  <li key={j} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 flex-none bg-primary" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
