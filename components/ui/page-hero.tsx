import type { ReactNode } from "react";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  className,
  compact = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
  /** Shorter hero for task pages such as booking. */
  compact?: boolean;
}) {
  return (
    <section className={cn("relative overflow-hidden border-b border-line", className)}>
      <div className="halo-gold pointer-events-none absolute -top-48 left-1/2 h-[44rem] w-[44rem] -translate-x-1/2" />
      <div
        className={cn(
          "mx-auto max-w-[88rem] px-5 text-center lg:px-8",
          compact ? "pb-8 pt-9 lg:pb-10 lg:pt-12" : "pb-12 pt-14 lg:pb-16 lg:pt-24",
        )}
      >
        {eyebrow && (
          <Reveal>
            <p className="eyebrow">{eyebrow}</p>
          </Reveal>
        )}
        <Reveal delay={0.05}>
          <h1
            className={cn(
              "font-display mt-4 leading-[1.0]",
              compact ? "text-4xl sm:text-5xl md:text-6xl" : "text-5xl sm:text-6xl md:text-7xl",
            )}
          >
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-stone">
              {subtitle}
            </p>
          </Reveal>
        )}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
