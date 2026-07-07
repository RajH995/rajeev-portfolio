const items = [
  "Aerospace Engineering",
  "FAA Flight Software",
  "NASA GeneLab",
  "Neuroscience Research",
  "Founder",
  "FBLA President",
  "CAD & Hardware",
  "Python · R · Java",
];

export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-border bg-foreground py-4 text-background">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {items.map((t) => (
              <span key={t} className="flex items-center gap-6 pl-6 label-mono">
                {t}
                <span className="text-primary">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
