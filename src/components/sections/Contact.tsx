import { profile } from "@/data/resume";
import { Reveal, MonoLabel } from "@/components/primitives";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <MonoLabel>Let's build something</MonoLabel>
          <h2 className="font-display mt-5 max-w-3xl text-4xl font-semibold leading-[0.95] tracking-tight text-foreground md:text-7xl">
            Have a problem worth
            <br />
            <span className="text-primary">solving?</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            I'm always up for research, engineering, or a venture that needs someone
            who can move between the whiteboard, the code, and the pitch. Reach out.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-3">
            <a
              href={`mailto:${profile.email}`}
              className="group flex flex-col gap-2 bg-background p-6 transition-colors hover:bg-card"
            >
              <span className="label-mono text-muted-foreground">Email</span>
              <span className="break-all font-mono text-sm text-foreground group-hover:text-primary">
                {profile.email}
              </span>
            </a>
            <a
              href={`tel:${profile.phone.replace(/[^0-9]/g, "")}`}
              className="group flex flex-col gap-2 bg-background p-6 transition-colors hover:bg-card"
            >
              <span className="label-mono text-muted-foreground">Phone</span>
              <span className="font-mono text-sm text-foreground group-hover:text-primary">
                {profile.phone}
              </span>
            </a>
            <div className="flex flex-col gap-2 bg-background p-6">
              <span className="label-mono text-muted-foreground">Based in</span>
              <span className="font-mono text-sm text-foreground">{profile.location}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
