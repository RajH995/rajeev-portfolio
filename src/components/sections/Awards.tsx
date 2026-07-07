import { awards } from "@/data/resume";
import { Reveal, SectionShell } from "@/components/primitives";

export function Awards() {
  return (
    <SectionShell id="awards" index="06" eyebrow="Recognition" title="Honors & Awards">
      <div className="grid gap-x-10 gap-y-0 md:grid-cols-2">
        {awards.map((award, i) => (
          <Reveal key={i} delay={(i % 2) * 60}>
            <div className="flex items-baseline gap-4 border-b border-border py-4">
              <span className="font-mono text-xs text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[15px] leading-relaxed text-foreground">{award}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
