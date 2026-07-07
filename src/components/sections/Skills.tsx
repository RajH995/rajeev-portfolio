import { skills, education } from "@/data/resume";
import { Reveal, SectionShell } from "@/components/primitives";

export function Skills() {
  return (
    <SectionShell id="skills" index="05" eyebrow="Toolkit & training" title="Skills">
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
        {/* Skills */}
        <div className="space-y-8">
          {Object.entries(skills).map(([group, items], i) => (
            <Reveal key={group} delay={i * 80}>
              <div className="grid gap-4 border-t border-border pt-5 sm:grid-cols-[140px_1fr]">
                <div className="label-mono text-primary">{group}</div>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span
                      key={s}
                      className="border border-border bg-card px-3 py-1.5 font-mono text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Education card */}
        <Reveal delay={120}>
          <div className="corner-ticks relative h-full border border-border bg-secondary p-7 text-secondary-foreground">
            <div className="label-mono opacity-70">// education</div>
            <h3 className="font-display mt-4 text-2xl font-semibold leading-tight">
              {education.school}
            </h3>
            <p className="mt-2 text-sm opacity-90">{education.program}</p>
            <div className="mt-5 flex items-center justify-between border-y border-white/15 py-3 font-mono text-sm">
              <span className="opacity-70">{education.status}</span>
              <span>{education.grad}</span>
            </div>
            <div className="label-mono mt-5 opacity-70">Relevant coursework</div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {education.coursework.map((c) => (
                <span
                  key={c}
                  className="border border-white/20 px-2 py-1 font-mono text-xs"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
