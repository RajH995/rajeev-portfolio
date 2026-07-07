import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type ElementType,
} from "react";
import { cn } from "@/lib/utils";

/** Fades + rises children into view once, as they scroll in. */
export function Reveal({
  children,
  className,
  delay = 0,
  as,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Comp: ElementType = as ?? "div";

  return (
    <Comp
      ref={ref}
      className={cn("reveal", visible && "in-view", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </Comp>
  );
}

/** Uppercase mono eyebrow label with a leading tick. */
export function MonoLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("label-mono inline-flex items-center gap-2 text-primary", className)}>
      <span className="h-px w-6 bg-primary" aria-hidden />
      {children}
    </span>
  );
}

/** Consistent framing for each page section: index number + title + rule. */
export function SectionShell({
  id,
  index,
  eyebrow,
  title,
  children,
  className,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-20 md:py-28", className)}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-12 flex items-end justify-between border-b border-border pb-5">
          <div>
            <MonoLabel>{eyebrow}</MonoLabel>
            <h2 className="font-display mt-3 text-3xl font-semibold leading-none tracking-tight text-foreground md:text-5xl">
              {title}
            </h2>
          </div>
          <span className="font-mono text-sm text-muted-foreground md:text-base">/{index}</span>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
