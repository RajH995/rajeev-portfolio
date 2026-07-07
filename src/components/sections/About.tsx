import { Reveal, SectionShell } from "@/components/primitives";

const focus = [
  {
    k: "Flight & systems",
    v: "Real-time avionics, multi-rate timing, and CAD for hardware that has to actually fly and get certified.",
  },
  {
    k: "Research",
    v: "Space biology at NASA GeneLab and neuroscience/nanotech — turning messy data in Python and R into published work.",
  },
  {
    k: "Ventures & teams",
    v: "Founding PRISM, leading FBLA chapters, and running a profitable bot business — shipping things people use.",
  },
];

export function About() {
  return (
    <SectionShell id="about" index="01" eyebrow="Who I am" title="About">
      <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:gap-20">
        <Reveal>
          <p className="font-display text-2xl leading-snug text-foreground md:text-3xl">
            I like the problems that don't fit in one department — where the answer
            needs an engineer, a scientist, and someone who can sell it.
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Over the last year I've modeled communication between flight computers on
            hybrid airships, analyzed how plants adapt to spaceflight, and grown a
            student org from an idea into hundreds of kids reached. The thread is the
            same: understand the system deeply, then build something real on top of it.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            This fall I start UC Berkeley's MET program, studying Aerospace Engineering
            and Business Administration together — because that intersection is exactly
            where I want to work.
          </p>
        </Reveal>

        <div className="space-y-px border border-border bg-border">
          {focus.map((f, i) => (
            <Reveal key={f.k} delay={i * 90}>
              <div className="grid gap-2 bg-card p-6 sm:grid-cols-[160px_1fr] sm:gap-6">
                <div className="label-mono text-primary">{f.k}</div>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{f.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
