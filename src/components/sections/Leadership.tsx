import { leadership } from "@/data/resume";
import { Reveal, SectionShell } from "@/components/primitives";

export function Leadership() {
  return (
    <SectionShell
      id="leadership"
      index="03"
      eyebrow="Building teams & ventures"
      title="Leadership"
    >
      <div className="grid gap-4 md:grid-cols-3">
        {leadership.map((item, i) => (
          <Reveal key={item.org} delay={i * 90} as="article">
            <div className="flex h-full flex-col border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1">
              <div className="label-mono text-muted-foreground">{item.period}</div>
              <h3 className="font-display mt-3 text-xl font-semibold leading-tight text-foreground">
                {item.org}
              </h3>
              <div className="mt-2 text-sm font-medium text-primary">{item.role}</div>
              {item.badge && (
                <div className="mt-3 inline-block self-start bg-secondary px-2.5 py-1 label-mono text-secondary-foreground">
                  {item.badge}
                </div>
              )}
              <ul className="mt-5 space-y-3 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
                {item.points.map((p, j) => (
                  <li key={j} className="flex gap-2.5">
                    <span className="mt-1.5 h-1 w-1 flex-none bg-primary" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
