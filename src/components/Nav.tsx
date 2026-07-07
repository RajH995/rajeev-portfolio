import { useEffect, useState } from "react";
import { sections, profile } from "@/data/resume";
import { cn } from "@/lib/utils";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center bg-foreground font-mono text-xs font-semibold text-background">
            RH
          </span>
          <span className="font-display text-sm font-medium tracking-tight text-foreground">
            {profile.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={cn(
                "label-mono transition-colors hover:text-foreground",
                active === s.id ? "text-primary" : "text-muted-foreground"
              )}
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="hidden bg-foreground px-4 py-2 label-mono text-background transition-colors hover:bg-primary sm:inline-block"
          >
            Get in touch
          </a>
          <button
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span
              className={cn(
                "h-0.5 w-5 bg-foreground transition-transform",
                open && "translate-y-2 rotate-45"
              )}
            />
            <span className={cn("h-0.5 w-5 bg-foreground transition-opacity", open && "opacity-0")} />
            <span
              className={cn(
                "h-0.5 w-5 bg-foreground transition-transform",
                open && "-translate-y-2 -rotate-45"
              )}
            />
          </button>
        </div>
      </div>

      {open && (
        <nav className="grid grid-cols-2 gap-px border-t border-border bg-border md:hidden">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 bg-background px-5 py-4 label-mono text-muted-foreground"
            >
              <span className="text-primary">/{s.index}</span>
              {s.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
