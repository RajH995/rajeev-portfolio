import { profile, sections } from "@/data/resume";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <a href="#top" className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {profile.name}<span className="text-primary">.</span>
          </a>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            {profile.location} · Building at the intersection of aerospace, research, and business.
          </p>
        </div>

        <nav className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-4 md:flex md:flex-col md:items-end">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="label-mono text-muted-foreground transition-colors hover:text-primary"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-5 font-mono text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span>Designed & built with React + Tailwind.</span>
        </div>
      </div>
    </footer>
  );
}
